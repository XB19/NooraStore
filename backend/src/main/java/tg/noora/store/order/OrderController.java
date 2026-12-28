package tg.noora.store.order;

import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import tg.noora.store.auth.AuthUser;
import tg.noora.store.order.dto.CheckoutRequest;
import tg.noora.store.order.dto.OrderResponse;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse checkout(@AuthenticationPrincipal AuthUser user, @Valid @RequestBody CheckoutRequest request) {
        return service.checkout(user.getId(), request);
    }

    @GetMapping
    public List<OrderResponse> list(@AuthenticationPrincipal AuthUser user) {
        return service.findForUser(user.getId());
    }

    @GetMapping("/{id}")
    public OrderResponse detail(@AuthenticationPrincipal AuthUser user, @PathVariable Long id) {
        return service.findForUser(user.getId(), id);
    }
}
