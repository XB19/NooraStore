package tg.noora.store.cart;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.cart.dto.CartResponse;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.user.User;
import tg.noora.store.user.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class CartService {

    private final CartItemRepository items;
    private final ProductRepository products;
    private final UserRepository users;

    @Transactional(readOnly = true)
    public CartResponse find(Long userId) {
        return CartResponse.from(items.findByUserIdAndProductActiveTrueOrderById(userId));
    }

    /** Ajoute un exemplaire du produit, ou augmente la quantité s'il est déjà dans le panier. */
    public CartResponse add(Long userId, Long productId) {
        User user = users.findByIdForUpdate(userId).orElseThrow();
        Product product = products.findById(productId)
                .filter(Product::isActive)
                .orElseThrow(() -> ApiException.notFound("Ce produit n'existe pas."));
        CartItem item = items.findByUserIdAndProductId(userId, productId).orElseGet(() -> {
            CartItem created = new CartItem();
            created.setUser(user);
            created.setProduct(product);
            return created;
        });
        item.setQuantity(Math.min(item.getQuantity() + 1, CartItem.MAX_QUANTITY));
        items.save(item);
        return find(userId);
    }

    public CartResponse updateQuantity(Long userId, Long itemId, int quantity) {
        get(userId, itemId).setQuantity(quantity);
        return find(userId);
    }

    public CartResponse remove(Long userId, Long itemId) {
        items.delete(get(userId, itemId));
        return find(userId);
    }

    private CartItem get(Long userId, Long itemId) {
        return items.findByIdAndUserId(itemId, userId)
                .orElseThrow(() -> ApiException.notFound("Cet article n'est plus dans votre panier."));
    }
}
