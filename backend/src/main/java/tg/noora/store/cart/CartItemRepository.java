package tg.noora.store.cart;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    /** Un produit désactivé entre-temps disparaît du panier. */
    @EntityGraph(attributePaths = {"product", "product.category"})
    List<CartItem> findByUserIdAndProductActiveTrueOrderById(Long userId);

    Optional<CartItem> findByUserIdAndProductId(Long userId, Long productId);

    Optional<CartItem> findByIdAndUserId(Long id, Long userId);
}
