package tg.noora.store.catalog.product.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record ProductRequest(
        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 150, message = "150 caractères maximum.")
        String name,

        @Size(max = 160, message = "160 caractères maximum.")
        String slug,

        @NotNull(message = "Ce champ est obligatoire.")
        Long categoryId,

        String description,

        @NotNull(message = "Ce champ est obligatoire.")
        @PositiveOrZero(message = "Doit être positif ou nul.")
        @Max(value = MAX_PRICE, message = "Prix trop élevé.")
        Integer price,

        @PositiveOrZero(message = "Doit être positif ou nul.")
        @Max(value = MAX_PRICE, message = "Prix trop élevé.")
        Integer oldPrice,

        @DecimalMin(value = "0.1", message = "0,1 m minimum.")
        @Digits(integer = 3, fraction = 2, message = "999,99 m maximum, 2 décimales.")
        BigDecimal lengthM,

        @Size(max = 30, message = "30 caractères maximum.")
        String badge,

        boolean active,

        boolean featured) {

    private static final int MAX_PRICE = 100_000_000;
}
