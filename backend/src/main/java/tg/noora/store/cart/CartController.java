package tg.noora.store.cart;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import tg.noora.store.auth.AuthUser;
import tg.noora.store.cart.dto.AddItemRequest;
import tg.noora.store.cart.dto.CartResponse;
import tg.noora.store.cart.dto.UpdateQuantityRequest;

/** Chaque modification renvoie le panier à jour. */
@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService service;

    @GetMapping
    public CartResponse detail(@AuthenticationPrincipal AuthUser user) {
        return service.find(user.getId());
    }

    @PostMapping("/items")
    @ResponseStatus(HttpStatus.CREATED)
    public CartResponse add(@AuthenticationPrincipal AuthUser user, @Valid @RequestBody AddItemRequest request) {
        return service.add(user.getId(), request.productId());
    }

    @PatchMapping("/items/{itemId}")
    public CartResponse updateQuantity(@AuthenticationPrincipal AuthUser user, @PathVariable Long itemId,
                                       @Valid @RequestBody UpdateQuantityRequest request) {
        return service.updateQuantity(user.getId(), itemId, request.quantity());
    }

    @DeleteMapping("/items/{itemId}")
    public CartResponse remove(@AuthenticationPrincipal AuthUser user, @PathVariable Long itemId) {
        return service.remove(user.getId(), itemId);
    }
}
