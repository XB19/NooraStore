package tg.noora.store.auth.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Ce champ est obligatoire.") String username,
        @NotBlank(message = "Ce champ est obligatoire.") String password) {
}
