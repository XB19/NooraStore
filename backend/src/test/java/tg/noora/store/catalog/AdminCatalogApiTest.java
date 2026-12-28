package tg.noora.store.catalog;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.startsWith;
import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.http.HttpMethod.PUT;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.request.MockMultipartHttpServletRequestBuilder;
import tg.noora.store.ApiTest;
import tg.noora.store.auth.AuthUser;
import tg.noora.store.catalog.category.Category;
import tg.noora.store.catalog.product.Product;

class AdminCatalogApiTest extends ApiTest {

    private static final String PRODUCT = """
            {"name": "%s", "slug": "", "categoryId": %d, "price": %d, "active": true, "featured": false}
            """;

    private Category tissus;

    @BeforeEach
    void createCategory() {
        tissus = createCategory("tissus", null);
    }

    @Test
    void createsProductWithGeneratedUniqueSlug() throws Exception {
        String body = PRODUCT.formatted("Pagne été brodé", tissus.getId(), 9000);
        mvc.perform(as(admin, POST, "/api/admin/products", body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.slug").value("pagne-ete-brode"));
        mvc.perform(as(admin, POST, "/api/admin/products", body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.slug").exists());
    }

    @Test
    void validatesProduct() throws Exception {
        mvc.perform(as(admin, POST, "/api/admin/products", PRODUCT.formatted("", tissus.getId(), -5)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.price").exists());
        mvc.perform(as(admin, POST, "/api/admin/products", PRODUCT.formatted("Wax", 999, 5)))
                .andExpect(jsonPath("$.fieldErrors.categoryId").exists());
        mvc.perform(as(admin, POST, "/api/admin/products", "{pas du json")).andExpect(status().isBadRequest());
    }

    @Test
    void updatesAndFiltersProducts() throws Exception {
        Product product = createProduct("wax", tissus, 100);
        mvc.perform(as(admin, PUT, "/api/admin/products/" + product.getId(),
                        PRODUCT.formatted("Wax premium", tissus.getId(), 200)))
                .andExpect(jsonPath("$.price").value(200));
        mvc.perform(as(admin, GET, "/api/admin/products?category=tissus&q=premium"))
                .andExpect(jsonPath("$", hasSize(1)));
        mvc.perform(as(admin, GET, "/api/admin/products?category=autre")).andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void uploadsServesAndDeletesImage() throws Exception {
        Product product = createProduct("wax", tissus, 100);
        String imagesUrl = "/api/admin/products/" + product.getId() + "/images";
        byte[] jpeg = new ClassPathResource("seed/images/wax-premium.jpg").getContentAsByteArray();

        String response = mvc.perform(upload(imagesUrl, "../../photo.html", jpeg))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.url", startsWith("/media/products/")))
                .andReturn().getResponse().getContentAsString();
        String url = JsonPath.read(response, "$.url");
        assertThat(url).endsWith(".jpg");
        mvc.perform(get(url)).andExpect(status().isOk());

        int imageId = JsonPath.read(response, "$.id");
        mvc.perform(as(admin, DELETE, imagesUrl + "/" + imageId)).andExpect(status().isNoContent());
        mvc.perform(get(url)).andExpect(status().isNotFound());
    }

    @Test
    void rejectsFilesThatAreNotImages() throws Exception {
        Product product = createProduct("wax", tissus, 100);
        mvc.perform(upload("/api/admin/products/" + product.getId() + "/images", "photo.jpg",
                        "<script>alert(1)</script>".getBytes()))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.image").exists());
    }

    @Test
    void categoryWithProductsCannotBeDeleted() throws Exception {
        Category child = createCategory("wax", tissus);
        Product product = createProduct("pagne", child, 100);
        String url = "/api/admin/categories/" + tissus.getId();
        mvc.perform(as(admin, DELETE, url)).andExpect(status().isConflict());

        mvc.perform(as(admin, DELETE, "/api/admin/products/" + product.getId())).andExpect(status().isNoContent());
        mvc.perform(as(admin, DELETE, url)).andExpect(status().isNoContent());
        assertThat(categories.count()).isZero();
    }

    @Test
    void categoryCannotBecomeItsOwnDescendant() throws Exception {
        Category child = createCategory("wax", tissus);
        mvc.perform(as(admin, PUT, "/api/admin/categories/" + tissus.getId(), """
                        {"name": "Tissus", "slug": "tissus", "parentId": %d, "displayOrder": 0}
                        """.formatted(child.getId())))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.parentId").exists());
    }

    private MockMultipartHttpServletRequestBuilder upload(String url, String filename, byte[] content) {
        MockMultipartHttpServletRequestBuilder request =
                multipart(url).file(new MockMultipartFile("image", filename, "image/jpeg", content));
        request.with(csrf()).with(user(new AuthUser(admin)));
        return request;
    }
}
