package tg.noora.store.contact.dto;

import jakarta.validation.constraints.NotNull;

public record UpdateReadRequest(@NotNull(message = "Ce champ est obligatoire.") Boolean read) {
}
