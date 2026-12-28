package tg.noora.store.order;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.PATCH;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.ResultActions;
import tg.noora.store.ApiTest;
import tg.noora.store.catalog.product.Product;

class CheckoutApiTest extends ApiTest {

    private static final String CHECKOUT = """
            {"fullName": "Awa K.", "phone": "+228 90 00 00 00", "address": "Lomé", "paymentMethod": "FLOOZ"}
            """;

    private Product wax;

    @BeforeEach
    void createWax() {
        wax = createProduct("wax", createCategory("tissus", null), 10000);
    }

    @Test
    void cartMergesQuantitiesAndComputesTotals() throws Exception {
        addWaxToCart().andExpect(jsonPath("$.itemCount").value(1));
        addWaxToCart()
                .andExpect(jsonPath("$.items", hasSize(1)))
                .andExpect(jsonPath("$.itemCount").value(2))
                .andExpect(jsonPath("$.total").value(20000));

        String item = "/api/cart/items/1";
        mvc.perform(as(customer, PATCH, item, "{\"quantity\": 5}")).andExpect(jsonPath("$.total").value(50000));
        mvc.perform(as(customer, PATCH, item, "{\"quantity\": 0}")).andExpect(status().isBadRequest());
        mvc.perform(as(admin, PATCH, item, "{\"quantity\": 9}")).andExpect(status().isNotFound());
        mvc.perform(as(customer, DELETE, item)).andExpect(jsonPath("$.items", hasSize(0)));
    }

    @Test
    void checkoutFreezesPricesAndEmptiesCart() throws Exception {
        addWaxToCart();
        checkout()
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("EN_ATTENTE"))
                .andExpect(jsonPath("$.total").value(10000));
        checkout().andExpect(status().isBadRequest()).andExpect(jsonPath("$.message").value("Votre panier est vide."));

        wax.setPrice(99999);
        products.save(wax);
        mvc.perform(as(customer, GET, "/api/orders")).andExpect(jsonPath("$[0].total").value(10000));
        mvc.perform(as(customer, GET, "/api/orders/1")).andExpect(status().isOk());
        mvc.perform(as(admin, GET, "/api/orders/1")).andExpect(status().isNotFound());
    }

    @Test
    void checkoutIgnoresProductsWithdrawnFromSale() throws Exception {
        addWaxToCart();
        wax.setActive(false);
        products.save(wax);
        checkout().andExpect(status().isBadRequest());
    }

    @Test
    void simultaneousCheckoutsCreateASingleOrder() throws Exception {
        addWaxToCart();
        Callable<Integer> attempt = () -> checkout().andReturn().getResponse().getStatus();
        ExecutorService pool = Executors.newFixedThreadPool(4);
        try {
            List<Integer> statuses = pool.invokeAll(List.of(attempt, attempt, attempt, attempt)).stream()
                    .map(future -> {
                        try {
                            return future.get();
                        } catch (Exception e) {
                            throw new IllegalStateException(e);
                        }
                    }).toList();
            assertThat(statuses).containsExactlyInAnyOrder(201, 400, 400, 400);
        } finally {
            pool.shutdownNow();
        }
        assertThat(jdbc.queryForObject("select count(*) from orders", Long.class)).isEqualTo(1);
    }

    @Test
    void adminUpdatesStatusAndRevenueExcludesCancelledOrders() throws Exception {
        addWaxToCart();
        checkout();
        mvc.perform(as(admin, GET, "/api/admin/dashboard"))
                .andExpect(jsonPath("$.revenue").value(10000))
                .andExpect(jsonPath("$.pendingOrders").value(1));

        mvc.perform(as(admin, PATCH, "/api/admin/orders/1", "{\"status\": \"ANNULEE\"}"))
                .andExpect(jsonPath("$.statusLabel").value("Annulée"));
        mvc.perform(as(admin, PATCH, "/api/admin/orders/1", "{\"status\": \"PERDUE\"}"))
                .andExpect(status().isBadRequest());
        mvc.perform(as(admin, GET, "/api/admin/orders?status=ANNULEE")).andExpect(jsonPath("$", hasSize(1)));
        mvc.perform(as(admin, GET, "/api/admin/orders?status=LIVREE")).andExpect(jsonPath("$", hasSize(0)));
        mvc.perform(as(admin, GET, "/api/admin/dashboard")).andExpect(jsonPath("$.revenue").value(0));
    }

    @Test
    void orderedProductCannotBeDeleted() throws Exception {
        addWaxToCart();
        checkout();
        mvc.perform(as(admin, DELETE, "/api/admin/products/" + wax.getId())).andExpect(status().isConflict());
    }

    private ResultActions addWaxToCart() throws Exception {
        return mvc.perform(as(customer, POST, "/api/cart/items", "{\"productId\": %d}".formatted(wax.getId())))
                .andExpect(status().isCreated());
    }

    private ResultActions checkout() throws Exception {
        return mvc.perform(as(customer, POST, "/api/orders", CHECKOUT));
    }
}
