package tg.noora.store.order.dto;

import jakarta.validation.constraints.NotNull;
import tg.noora.store.order.OrderStatus;

public record UpdateStatusRequest(@NotNull(message = "Ce champ est obligatoire.") OrderStatus status) {
}
