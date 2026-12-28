package tg.noora.store.dashboard;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.contact.ContactService;
import tg.noora.store.order.OrderItemRepository;
import tg.noora.store.order.OrderRepository;
import tg.noora.store.order.OrderService;
import tg.noora.store.order.OrderStatus;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private static final int RECENT_COUNT = 5;

    private final OrderRepository orders;
    private final OrderItemRepository orderItems;
    private final ProductRepository products;
    private final OrderService orderService;
    private final ContactService contactService;

    @Transactional(readOnly = true)
    public DashboardResponse summary() {
        return new DashboardResponse(
                orders.count(),
                orders.countByStatus(OrderStatus.EN_ATTENTE),
                orderItems.sumRevenue(),
                products.countByActiveTrue(),
                contactService.countUnread(),
                orderService.findRecent(RECENT_COUNT),
                contactService.findRecent(RECENT_COUNT));
    }
}
