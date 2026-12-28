package tg.noora.store.auth;

import java.nio.charset.StandardCharsets;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.auth.dto.RegisterRequest;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.common.util.Texts;
import tg.noora.store.user.User;
import tg.noora.store.user.UserRepository;
import tg.noora.store.user.dto.UserResponse;

@Service
@RequiredArgsConstructor
public class AuthService {

    /** Limite de l'algorithme BCrypt. */
    private static final int MAX_PASSWORD_BYTES = 72;

    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void register(RegisterRequest request) {
        if (!request.password().equals(request.passwordConfirmation())) {
            throw ApiException.invalidField("passwordConfirmation", "Les deux mots de passe ne correspondent pas.");
        }
        if (request.password().getBytes(StandardCharsets.UTF_8).length > MAX_PASSWORD_BYTES) {
            throw ApiException.invalidField("password", "Mot de passe trop long.");
        }
        if (users.existsByUsernameIgnoreCase(request.username())) {
            throw ApiException.invalidField("username", "Ce nom d'utilisateur est déjà pris.");
        }
        User user = new User();
        user.setUsername(request.username());
        user.setEmail(request.email());
        user.setPhone(Texts.blankToNull(request.phone()));
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        users.save(user);
    }

    @Transactional(readOnly = true)
    public UserResponse findUser(Long id) {
        return users.findById(id).map(UserResponse::from).orElse(null);
    }
}
