package tg.noora.store.auth.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 150, message = "150 caractères maximum.")
        @Pattern(regexp = "[\\p{L}\\p{N}@.+_-]*", message = "Lettres, chiffres et @ . + - _ uniquement.")
        String username,

        @NotBlank(message = "Ce champ est obligatoire.")
        @Email(message = "Adresse email invalide.")
        @Size(max = 254, message = "254 caractères maximum.")
        String email,

        @Size(max = 30, message = "30 caractères maximum.")
        String phone,

        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(min = 8, message = "8 caractères minimum.")
        @Pattern(regexp = "(?s).*\\D.*", message = "Le mot de passe ne peut pas être entièrement numérique.")
        String password,

        @NotBlank(message = "Ce champ est obligatoire.")
        String passwordConfirmation) {
}
