package tg.noora.store.contact;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.http.HttpMethod.DELETE;
import static org.springframework.http.HttpMethod.GET;
import static org.springframework.http.HttpMethod.PATCH;
import static org.springframework.http.HttpMethod.POST;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import tg.noora.store.ApiTest;

class ContactApiTest extends ApiTest {

    @Test
    void visitorMessageIsReadThenDeletedByAdmin() throws Exception {
        mvc.perform(json(POST, "/api/contact", """
                        {"name": "Kofi", "email": "", "phone": "", "subject": "", "message": "Bonjour"}"""))
                .andExpect(status().isNoContent());
        mvc.perform(as(admin, GET, "/api/admin/messages/unread-count")).andExpect(jsonPath("$.count").value(1));
        mvc.perform(as(admin, PATCH, "/api/admin/messages/1", "{\"read\": true}"))
                .andExpect(jsonPath("$.read").value(true));
        mvc.perform(as(admin, GET, "/api/admin/messages/unread-count")).andExpect(jsonPath("$.count").value(0));
        mvc.perform(as(admin, DELETE, "/api/admin/messages/1")).andExpect(status().isNoContent());
        mvc.perform(as(admin, GET, "/api/admin/messages")).andExpect(jsonPath("$", hasSize(0)));
    }

    @Test
    void messageIsValidated() throws Exception {
        mvc.perform(json(POST, "/api/contact", """
                        {"name": "", "email": "pas-un-email", "message": ""}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.name").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.message").exists());
    }
}
