package tg.noora.store.catalog.favorite;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.catalog.product.dto.ProductCardResponse;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.user.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class FavoriteService {

    private final FavoriteRepository favorites;
    private final ProductRepository products;
    private final UserRepository users;

    @Transactional(readOnly = true)
    public List<ProductCardResponse> findAll(Long userId) {
        return favorites.findActiveProducts(userId).stream().map(ProductCardResponse::from).toList();
    }

    public void add(Long userId, Long productId) {
        if (favorites.existsByUserIdAndProductId(userId, productId)) {
            return;
        }
        Product product = products.findById(productId)
                .filter(Product::isActive)
                .orElseThrow(() -> ApiException.notFound("Ce produit n'existe pas."));
        Favorite favorite = new Favorite();
        favorite.setUser(users.getReferenceById(userId));
        favorite.setProduct(product);
        favorites.save(favorite);
    }

    public void remove(Long userId, Long productId) {
        favorites.deleteByUserAndProduct(userId, productId);
    }
}
