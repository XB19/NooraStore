package tg.noora.store.dashboard;

import java.util.List;
import tg.noora.store.contact.dto.MessageResponse;
import tg.noora.store.order.dto.OrderResponse;

public record DashboardResponse(
        long totalOrders, long pendingOrders, long revenue, long activeProducts, long unreadMessages,
        List<OrderResponse> recentOrders, List<MessageResponse> recentMessages) {
}
