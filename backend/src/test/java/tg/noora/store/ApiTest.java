package tg.noora.store;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;

import org.junit.jupiter.api.BeforeEach;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import tg.noora.store.auth.AuthUser;
import tg.noora.store.catalog.category.Category;
import tg.noora.store.catalog.category.CategoryRepository;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.user.Role;
import tg.noora.store.user.User;
import tg.noora.store.user.UserRepository;

/** Base des tests d'API : application complète, sur une base PostgreSQL dédiée vidée avant chaque test. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public abstract class ApiTest {

    protected static final String PASSWORD = "motdepasse-test";

    @Autowired
    protected MockMvc mvc;
    @Autowired
    protected JdbcTemplate jdbc;
    @Autowired
    protected UserRepository users;
    @Autowired
    protected CategoryRepository categories;
    @Autowired
    protected ProductRepository products;
    @Autowired
    private PasswordEncoder passwordEncoder;

    private static String passwordHash;

    protected User customer;
    protected User admin;

    @BeforeEach
    void resetDatabase() {
        String database = jdbc.queryForObject("select current_database()", String.class);
        if (database == null || !database.endsWith("_test")) {
            throw new IllegalStateException("Refus de vider une base qui n'est pas dédiée aux tests : " + database);
        }
        jdbc.execute("truncate users, categories, products, contact_messages restart identity cascade");
        if (passwordHash == null) {
            passwordHash = passwordEncoder.encode(PASSWORD);
        }
        customer = createUser("client", Role.CUSTOMER);
        admin = createUser("patronne", Role.ADMIN);
    }

    protected User createUser(String username, Role role) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(username + "@example.com");
        user.setPasswordHash(passwordHash);
        user.setRole(role);
        return users.save(user);
    }

    protected Category createCategory(String slug, Category parent) {
        Category category = new Category();
        category.setName(slug);
        category.setSlug(slug);
        category.setParent(parent);
        return categories.save(category);
    }

    protected Product createProduct(String slug, Category category, int price) {
        Product product = new Product();
        product.setName(slug);
        product.setSlug(slug);
        product.setCategory(category);
        product.setPrice(price);
        return products.save(product);
    }

    /** Requête JSON avec jeton CSRF, anonyme. */
    protected static MockHttpServletRequestBuilder json(HttpMethod method, String url, String body) {
        return MockMvcRequestBuilders.request(method, url)
                .with(csrf()).contentType(MediaType.APPLICATION_JSON).content(body);
    }

    protected static MockHttpServletRequestBuilder as(User account, HttpMethod method, String url) {
        return as(account, method, url, "");
    }

    protected static MockHttpServletRequestBuilder as(User account, HttpMethod method, String url, String body) {
        return json(method, url, body).with(user(new AuthUser(account)));
    }
}
