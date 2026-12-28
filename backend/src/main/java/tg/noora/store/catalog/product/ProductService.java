package tg.noora.store.catalog.product;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Limit;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import tg.noora.store.catalog.category.Category;
import tg.noora.store.catalog.category.CategoryRepository;
import tg.noora.store.catalog.product.dto.AdminProductResponse;
import tg.noora.store.catalog.product.dto.ProductCardResponse;
import tg.noora.store.catalog.product.dto.ProductImageResponse;
import tg.noora.store.catalog.product.dto.ProductPageResponse;
import tg.noora.store.catalog.product.dto.ProductRequest;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.common.storage.FileStorageService;
import tg.noora.store.common.util.Texts;
import tg.noora.store.order.OrderItemRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductService {

    private static final String IMAGE_FOLDER = "products";
    private static final Limit HOME_LIMIT = Limit.of(6);
    private static final Limit RELATED_LIMIT = Limit.of(4);

    private final ProductRepository products;
    private final CategoryRepository categories;
    private final OrderItemRepository orderItems;
    private final FileStorageService storage;

    // ---------- boutique ----------

    @Transactional(readOnly = true)
    public List<ProductCardResponse> search(String query) {
        return toCards(products.searchActive(Texts.containsPattern(query)));
    }

    /** Produits mis en avant, ou à défaut les plus récents. */
    @Transactional(readOnly = true)
    public List<ProductCardResponse> findFeatured() {
        List<Product> featured = products.findByActiveTrueAndFeaturedTrueOrderByCreatedAtDescIdDesc(HOME_LIMIT);
        return toCards(featured.isEmpty()
                ? products.findByActiveTrueOrderByCreatedAtDescIdDesc(HOME_LIMIT)
                : featured);
    }

    @Transactional(readOnly = true)
    public ProductPageResponse findPage(String slug) {
        Product product = products.findBySlugAndActiveTrue(slug).orElseThrow(ProductService::notFound);
        List<Product> related = products.findByActiveTrueAndCategoryIdAndIdNotOrderByCreatedAtDescIdDesc(
                product.getCategory().getId(), product.getId(), RELATED_LIMIT);
        return ProductPageResponse.from(product, related);
    }

    // ---------- administration ----------

    @Transactional(readOnly = true)
    public List<AdminProductResponse> searchForAdmin(String categorySlug, String query) {
        return products.searchForAdmin(categorySlug, Texts.containsPattern(query)).stream()
                .map(AdminProductResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public AdminProductResponse findById(Long id) {
        return AdminProductResponse.from(get(id));
    }

    public AdminProductResponse create(ProductRequest request) {
        Product product = new Product();
        apply(product, request);
        return AdminProductResponse.from(products.save(product));
    }

    public AdminProductResponse update(Long id, ProductRequest request) {
        Product product = get(id);
        apply(product, request);
        return AdminProductResponse.from(product);
    }

    public void delete(Long id) {
        Product product = get(id);
        if (orderItems.existsByProductId(id)) {
            throw ApiException.conflict(("Impossible de supprimer « %s » : il fait partie de commandes déjà passées. "
                    + "Désactivez-le plutôt (décochez « actif ») pour le retirer du site.")
                    .formatted(product.getName()));
        }
        product.getImages().forEach(image -> storage.deleteAfterCommit(image.getImagePath()));
        products.delete(product);
    }

    public ProductImageResponse addImage(Long productId, MultipartFile file, String altText, int displayOrder) {
        Product product = get(productId);
        ProductImage image = product.addImage(
                storage.store(file, IMAGE_FOLDER), Texts.blankToNull(altText), displayOrder);
        products.flush(); // attribue l'identifiant de l'image
        return ProductImageResponse.from(image);
    }

    public void deleteImage(Long productId, Long imageId) {
        Product product = get(productId);
        ProductImage image = product.getImages().stream()
                .filter(candidate -> candidate.getId().equals(imageId))
                .findFirst()
                .orElseThrow(() -> ApiException.notFound("Cette image n'existe pas."));
        product.getImages().remove(image);
        storage.deleteAfterCommit(image.getImagePath());
    }

    // ---------- interne ----------

    private Product get(Long id) {
        return products.findById(id).orElseThrow(ProductService::notFound);
    }

    private void apply(Product product, ProductRequest request) {
        String slug = Texts.slugOrDefault(request.slug(), request.name());
        if (slug.isEmpty()) {
            throw ApiException.invalidField("slug", "Slug invalide.");
        }
        products.findBySlug(slug)
                .filter(existing -> !existing.getId().equals(product.getId()))
                .ifPresent(existing -> {
                    throw ApiException.invalidField("slug", "Ce slug est déjà utilisé.");
                });
        Category category = categories.findById(request.categoryId())
                .orElseThrow(() -> ApiException.invalidField("categoryId", "Catégorie introuvable."));
        product.setName(request.name().strip());
        product.setSlug(slug);
        product.setCategory(category);
        product.setDescription(Texts.blankToNull(request.description()));
        product.setPrice(request.price());
        product.setOldPrice(request.oldPrice());
        product.setLengthM(request.lengthM());
        product.setBadge(Texts.blankToNull(request.badge()));
        product.setActive(request.active());
        product.setFeatured(request.featured());
    }

    private static List<ProductCardResponse> toCards(List<Product> list) {
        return list.stream().map(ProductCardResponse::from).toList();
    }

    private static ApiException notFound() {
        return ApiException.notFound("Ce produit n'existe pas.");
    }
}
