package tg.noora.store.catalog.category.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record CategoryRequest(
        @NotBlank(message = "Ce champ est obligatoire.")
        @Size(max = 100, message = "100 caractères maximum.")
        String name,

        @Size(max = 100, message = "100 caractères maximum.")
        String slug,

        Long parentId,

        @NotNull(message = "Ce champ est obligatoire.")
        @PositiveOrZero(message = "Doit être positif ou nul.")
        Integer displayOrder) {
}
