package tg.noora.store.seed;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import tg.noora.store.config.NooraProperties;
import tg.noora.store.user.Role;
import tg.noora.store.user.User;
import tg.noora.store.user.UserRepository;

/** Crée le compte administrateur configuré s'il n'existe pas ; ne modifie jamais un compte existant. */
@Slf4j
@Component
@RequiredArgsConstructor
public class AdminAccountSeeder implements ApplicationRunner {

    private final NooraProperties properties;
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(ApplicationArguments args) {
        NooraProperties.Admin admin = properties.admin();
        if (admin.username().isBlank() || admin.password().isBlank()
                || users.existsByUsernameIgnoreCase(admin.username())) {
            return;
        }
        User user = new User();
        user.setUsername(admin.username());
        user.setEmail(admin.email());
        user.setPasswordHash(passwordEncoder.encode(admin.password()));
        user.setRole(Role.ADMIN);
        users.save(user);
        log.info("Compte administrateur « {} » créé.", admin.username());
    }
}
