package tg.noora.store.auth;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockHttpSession;
import tg.noora.store.ApiTest;

class AuthApiTest extends ApiTest {

    private static final String REGISTER = """
            {"username": "%s", "email": "awa@example.com", "phone": "", "password": "%s", "passwordConfirmation": "%s"}
            """;

    @Test
    void registerOpensASession() throws Exception {
        MockHttpSession session = (MockHttpSession) mvc
                .perform(json(POST, "/api/auth/register", REGISTER.formatted("awa", "pagne-wax-6", "pagne-wax-6")))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("CUSTOMER"))
                .andExpect(jsonPath("$.passwordHash").doesNotExist())
                .andReturn().getRequest().getSession(false);

        mvc.perform(get("/api/auth/me").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("awa"));
    }

    @Test
    void registerRejectsInvalidData() throws Exception {
        mvc.perform(json(POST, "/api/auth/register", REGISTER.formatted("CLIENT", "pagne-wax-6", "pagne-wax-6")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.username").exists());
        mvc.perform(json(POST, "/api/auth/register", REGISTER.formatted("awa", "pagne-wax-6", "autre")))
                .andExpect(jsonPath("$.fieldErrors.passwordConfirmation").exists());
        mvc.perform(json(POST, "/api/auth/register", REGISTER.formatted("awa", "12345678", "12345678")))
                .andExpect(jsonPath("$.fieldErrors.password").exists());
        String tooLongForBcrypt = "é".repeat(40);
        mvc.perform(json(POST, "/api/auth/register",
                        REGISTER.formatted("awa", tooLongForBcrypt, tooLongForBcrypt)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.password").exists());
    }

    @Test
    void loginThenLogout() throws Exception {
        MockHttpSession session = (MockHttpSession) mvc
                .perform(json(POST, "/api/auth/login", """
                        {"username": "client", "password": "%s"}""".formatted(PASSWORD)))
                .andExpect(status().isOk())
                .andReturn().getRequest().getSession(false);

        mvc.perform(json(POST, "/api/auth/logout", "").session(session)).andExpect(status().isNoContent());
        assertThat(session.isInvalid()).isTrue();
    }

    @ParameterizedTest
    @ValueSource(strings = {"client", "inconnu"})
    void loginRejectsBadCredentials(String username) throws Exception {
        mvc.perform(json(POST, "/api/auth/login", """
                        {"username": "%s", "password": "faux"}""".formatted(username)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Identifiants incorrects. Réessayez."));
    }

    @Test
    void meIsEmptyForVisitors() throws Exception {
        mvc.perform(get("/api/auth/me")).andExpect(status().isNoContent());
    }

    @Test
    void writesRequireTheCsrfToken() throws Exception {
        mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isForbidden());
    }

    @ParameterizedTest
    @ValueSource(strings = {"dashboard", "products", "categories", "orders", "messages"})
    void adminApiIsReservedToAdmins(String resource) throws Exception {
        String url = "/api/admin/" + resource;
        mvc.perform(get(url)).andExpect(status().isUnauthorized());
        mvc.perform(as(customer, GET, url)).andExpect(status().isForbidden());
        mvc.perform(as(admin, GET, url)).andExpect(status().isOk());
    }

    @ParameterizedTest
    @ValueSource(strings = {"/api/cart", "/api/orders", "/api/favorites"})
    void personalResourcesRequireLogin(String url) throws Exception {
        mvc.perform(get(url)).andExpect(status().isUnauthorized());
    }
}
