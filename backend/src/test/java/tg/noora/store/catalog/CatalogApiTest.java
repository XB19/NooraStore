package tg.noora.store.catalog;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.PUT;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.math.BigDecimal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import tg.noora.store.ApiTest;
import tg.noora.store.catalog.category.Category;
import tg.noora.store.catalog.product.Product;

class CatalogApiTest extends ApiTest {

    private Product wax;
    private Product chemise;

    @BeforeEach
    void createCatalog() {
        Category tissus = createCategory("tissus", null);
        Category vetements = createCategory("vetements", null);
        Category homme = createCategory("homme", vetements);
        wax = createProduct("wax-coton", tissus, 28000);
        wax.setName("Wax 100% coton");
        wax.setLengthM(new BigDecimal("5.50"));
        products.save(wax);
        chemise = createProduct("chemise", homme, 15000);
        Product hidden = createProduct("retiree", homme, 1000);
        hidden.setActive(false);
        products.save(hidden);
    }

    @Test
    void parentCategoryIncludesProductsOfItsChildren() throws Exception {
        mvc.perform(get("/api/categories/vetements"))
                .andExpect(jsonPath("$.products", hasSize(1)))
                .andExpect(jsonPath("$.products[0].slug").value("chemise"));
        mvc.perform(get("/api/categories"))
                .andExpect(jsonPath("$[1].productCount").value(1))
                .andExpect(jsonPath("$[1].children[0].slug").value("homme"));
        mvc.perform(get("/api/categories/homme"))
                .andExpect(jsonPath("$.breadcrumb[0].slug").value("vetements"))
                .andExpect(jsonPath("$.breadcrumb[1].slug").value("homme"));
        mvc.perform(get("/api/categories/inconnue")).andExpect(status().isNotFound());
    }

    @Test
    void searchIgnoresCaseAndTreatsWildcardsLiterally() throws Exception {
        mvc.perform(get("/api/products")).andExpect(jsonPath("$", hasSize(2)));
        mvc.perform(get("/api/products").param("q", "CHEM")).andExpect(jsonPath("$", hasSize(1)));
        mvc.perform(get("/api/products").param("q", "%")).andExpect(jsonPath("$", hasSize(1)));
        mvc.perform(get("/api/products").param("q", "_")).andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void productPageComputesPricePerMeterAndHidesInactiveProducts() throws Exception {
        mvc.perform(get("/api/products/{slug}", wax.getSlug()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.product.pricePerMeter").value(5091));
        mvc.perform(get("/api/products/retiree")).andExpect(status().isNotFound());
    }

    @Test
    void homeFallsBackToLatestProducts() throws Exception {
        mvc.perform(get("/api/home")).andExpect(jsonPath("$.featuredProducts", hasSize(2)));
        wax.setFeatured(true);
        products.save(wax);
        mvc.perform(get("/api/home")).andExpect(jsonPath("$.featuredProducts", hasSize(1)));
    }

    @Test
    void favoritesCanBeAddedTwiceThenRemoved() throws Exception {
        String url = "/api/favorites/" + chemise.getId();
        mvc.perform(as(customer, PUT, url)).andExpect(status().isNoContent());
        mvc.perform(as(customer, PUT, url)).andExpect(status().isNoContent());
        mvc.perform(as(customer, GET, "/api/favorites")).andExpect(jsonPath("$", hasSize(1)));
        mvc.perform(as(admin, GET, "/api/favorites")).andExpect(jsonPath("$", hasSize(0)));
        mvc.perform(as(customer, DELETE, url)).andExpect(status().isNoContent());
        mvc.perform(as(customer, GET, "/api/favorites")).andExpect(jsonPath("$", hasSize(0)));
    }
}
