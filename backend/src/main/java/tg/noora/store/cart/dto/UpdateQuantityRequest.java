package tg.noora.store.cart.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import tg.noora.store.cart.CartItem;

public record UpdateQuantityRequest(
        @NotNull(message = "Ce champ est obligatoire.")
        @Min(value = 1, message = "1 article minimum.")
        @Max(value = CartItem.MAX_QUANTITY, message = "99 articles maximum.")
        Integer quantity) {
}
