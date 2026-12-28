package tg.noora.store.order.dto;

import java.time.Instant;
import java.util.List;
import tg.noora.store.order.Order;
import tg.noora.store.order.OrderItem;
import tg.noora.store.order.OrderStatus;
import tg.noora.store.order.PaymentMethod;

public record OrderResponse(
        Long id, String username, String fullName, String phone, String address,
        PaymentMethod paymentMethod, String paymentMethodLabel, OrderStatus status, String statusLabel,
        List<Item> items, long total, Instant createdAt) {

    public record Item(Long id, String productName, int unitPrice, int quantity, long subtotal) {

        static Item from(OrderItem item) {
            return new Item(
                    item.getId(), item.getProductName(), item.getUnitPrice(), item.getQuantity(), item.subtotal());
        }
    }

    public static OrderResponse from(Order order) {
        return new OrderResponse(
                order.getId(), order.getUser().getUsername(), order.getFullName(), order.getPhone(), order.getAddress(),
                order.getPaymentMethod(), order.getPaymentMethod().getLabel(),
                order.getStatus(), order.getStatus().getLabel(),
                order.getItems().stream().map(Item::from).toList(), order.total(), order.getCreatedAt());
    }
}
