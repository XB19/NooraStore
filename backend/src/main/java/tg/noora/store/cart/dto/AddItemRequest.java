package tg.noora.store.cart.dto;

import jakarta.validation.constraints.NotNull;

public record AddItemRequest(@NotNull(message = "Ce champ est obligatoire.") Long productId) {
}
