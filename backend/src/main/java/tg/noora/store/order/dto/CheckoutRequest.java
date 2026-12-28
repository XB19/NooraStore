package tg.noora.store.order.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import tg.noora.store.order.PaymentMethod;

public record CheckoutRequest(
        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 150, message = "150 caractères maximum.")
        String fullName,

        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 30, message = "30 caractères maximum.")
        String phone,

        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 255, message = "255 caractères maximum.")
        String address,

        @NotNull(message = "Choisissez un mode de paiement.")
        PaymentMethod paymentMethod) {
}
