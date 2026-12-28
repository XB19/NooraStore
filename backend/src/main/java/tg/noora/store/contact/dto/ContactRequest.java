package tg.noora.store.contact.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ContactRequest(
        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 150, message = "150 caractères maximum.")
        String name,

        @Email(message = "Adresse email invalide.")
        @Size(max = 254, message = "254 caractères maximum.")
        String email,

        @Size(max = 30, message = "30 caractères maximum.")
        String phone,

        @Size(max = 150, message = "150 caractères maximum.")
        String subject,

        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 5000, message = "5 000 caractères maximum.")
        String message) {
}
