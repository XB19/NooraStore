package tg.noora.store.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("noora")
public record NooraProperties(Storage storage, Admin admin, boolean seedDemoData) {

    public record Storage(String location) {
    }

    /** Compte administrateur créé au premier démarrage. */
    public record Admin(String username, String email, String password) {
    }
}
