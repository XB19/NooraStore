package tg.noora.store.catalog.product;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ProductRepository extends JpaRepository<Product, Long> {

    record CategoryCount(Long categoryId, Long total) {
    }

    Optional<Product> findBySlug(String slug);

    @EntityGraph(attributePaths = "category")
    Optional<Product> findBySlugAndActiveTrue(String slug);

    /** @param pattern motif produit par {@code Texts.containsPattern} */
    @Query("""
            select p from Product p join fetch p.category
            where p.active and (lower(p.name) like :pattern escape '!' or lower(p.description) like :pattern escape '!'
                or :pattern = '%%')
            order by p.createdAt desc, p.id desc
            """)
    List<Product> searchActive(String pattern);

    @Query("""
            select p from Product p join fetch p.category
            where p.active and p.category.id in :categoryIds
            order by p.createdAt desc, p.id desc
            """)
    List<Product> findActiveByCategoryIds(Collection<Long> categoryIds);

    @EntityGraph(attributePaths = "category")
    List<Product> findByActiveTrueAndFeaturedTrueOrderByCreatedAtDescIdDesc(Limit limit);

    @EntityGraph(attributePaths = "category")
    List<Product> findByActiveTrueOrderByCreatedAtDescIdDesc(Limit limit);

    @EntityGraph(attributePaths = "category")
    List<Product> findByActiveTrueAndCategoryIdAndIdNotOrderByCreatedAtDescIdDesc(
            Long categoryId, Long excludedId, Limit limit);

    /** @param categorySlug vide pour ne pas filtrer */
    @Query("""
            select p from Product p join fetch p.category c
            where (:categorySlug = '' or c.slug = :categorySlug) and lower(p.name) like :pattern escape '!'
            order by p.createdAt desc, p.id desc
            """)
    List<Product> searchForAdmin(String categorySlug, String pattern);

    @Query("""
            select new tg.noora.store.catalog.product.ProductRepository$CategoryCount(p.category.id, count(p))
            from Product p where p.active group by p.category.id
            """)
    List<CategoryCount> countActiveByCategory();

    boolean existsByCategoryIdIn(Collection<Long> categoryIds);

    long countByActiveTrue();
}
