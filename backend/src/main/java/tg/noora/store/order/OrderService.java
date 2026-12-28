package tg.noora.store.order;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Limit;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.cart.CartItem;
import tg.noora.store.cart.CartItemRepository;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.order.dto.CheckoutRequest;
import tg.noora.store.order.dto.OrderResponse;
import tg.noora.store.user.User;
import tg.noora.store.user.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orders;
    private final CartItemRepository cartItems;
    private final UserRepository users;

    // ---------- client ----------

    /** Transforme le panier en commande. Le verrou évite une double commande sur double clic. */
    public OrderResponse checkout(Long userId, CheckoutRequest request) {
        User user = users.findByIdForUpdate(userId).orElseThrow();
        List<CartItem> cart = cartItems.findByUserIdAndProductActiveTrueOrderById(userId);
        if (cart.isEmpty()) {
            throw ApiException.badRequest("Votre panier est vide.");
        }
        Order order = new Order();
        order.setUser(user);
        order.setFullName(request.fullName().strip());
        order.setPhone(request.phone().strip());
        order.setAddress(request.address().strip());
        order.setPaymentMethod(request.paymentMethod());
        cart.forEach(item -> order.addItem(item.getProduct(), item.getQuantity()));
        orders.save(order);
        cartItems.deleteAll(cart);
        return OrderResponse.from(order);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findForUser(Long userId) {
        return toResponses(orders.findByUserIdOrderByCreatedAtDescIdDesc(userId));
    }

    @Transactional(readOnly = true)
    public OrderResponse findForUser(Long userId, Long orderId) {
        return orders.findByIdAndUserId(orderId, userId).map(OrderResponse::from).orElseThrow(OrderService::notFound);
    }

    // ---------- administration ----------

    /** @param status {@code null} pour toutes les commandes */
    @Transactional(readOnly = true)
    public List<OrderResponse> findAll(OrderStatus status) {
        return toResponses(status == null
                ? orders.findAllByOrderByCreatedAtDescIdDesc(Limit.unlimited())
                : orders.findByStatusOrderByCreatedAtDescIdDesc(status));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findRecent(int count) {
        return toResponses(orders.findAllByOrderByCreatedAtDescIdDesc(Limit.of(count)));
    }

    @Transactional(readOnly = true)
    public OrderResponse findById(Long id) {
        return OrderResponse.from(get(id));
    }

    public OrderResponse updateStatus(Long id, OrderStatus status) {
        Order order = get(id);
        order.setStatus(status);
        return OrderResponse.from(order);
    }

    // ---------- interne ----------

    private Order get(Long id) {
        return orders.findById(id).orElseThrow(OrderService::notFound);
    }

    private static List<OrderResponse> toResponses(List<Order> list) {
        return list.stream().map(OrderResponse::from).toList();
    }

    private static ApiException notFound() {
        return ApiException.notFound("Cette commande n'existe pas.");
    }
}
