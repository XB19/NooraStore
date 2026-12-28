package tg.noora.store.catalog.favorite;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import tg.noora.store.catalog.product.Product;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    @Query("""
            select p from Favorite f join f.product p join fetch p.category
            where f.user.id = :userId and p.active
            order by f.createdAt desc, f.id desc
            """)
    List<Product> findActiveProducts(Long userId);

    boolean existsByUserIdAndProductId(Long userId, Long productId);

    @Modifying
    @Query("delete from Favorite f where f.user.id = :userId and f.product.id = :productId")
    void deleteByUserAndProduct(Long userId, Long productId);
}
