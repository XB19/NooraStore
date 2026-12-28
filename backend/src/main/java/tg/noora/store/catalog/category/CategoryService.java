package tg.noora.store.catalog.category;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import tg.noora.store.catalog.category.dto.AdminCategoryResponse;
import tg.noora.store.catalog.category.dto.BreadcrumbItem;
import tg.noora.store.catalog.category.dto.CategoryPageResponse;
import tg.noora.store.catalog.category.dto.CategoryRequest;
import tg.noora.store.catalog.category.dto.CategoryResponse;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.catalog.product.ProductRepository.CategoryCount;
import tg.noora.store.catalog.product.dto.ProductCardResponse;
import tg.noora.store.common.exception.ApiException;
import tg.noora.store.common.storage.FileStorageService;
import tg.noora.store.common.util.Texts;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {

    private static final String IMAGE_FOLDER = "categories";

    private final CategoryRepository categories;
    private final ProductRepository products;
    private final FileStorageService storage;

    // ---------- boutique ----------

    @Transactional(readOnly = true)
    public List<CategoryResponse> findTree() {
        Map<Long, Long> counts = activeProductCounts();
        return categories.findByParentIsNullOrderByDisplayOrderAscNameAsc().stream()
                .map(category -> toResponse(category, counts))
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoryPageResponse findPage(String slug) {
        Category category = categories.findBySlug(slug).orElseThrow(CategoryService::notFound);
        List<ProductCardResponse> cards = products.findActiveByCategoryIds(subtreeIds(category)).stream()
                .map(ProductCardResponse::from)
                .toList();
        return new CategoryPageResponse(category.getName(), BreadcrumbItem.of(category), cards);
    }

    // ---------- administration ----------

    @Transactional(readOnly = true)
    public List<AdminCategoryResponse> findAll() {
        Map<Long, Long> counts = activeProductCounts();
        return categories.findAllByOrderByDisplayOrderAscNameAsc().stream()
                .map(category -> AdminCategoryResponse.from(category, countProducts(category, counts)))
                .toList();
    }

    @Transactional(readOnly = true)
    public AdminCategoryResponse findById(Long id) {
        return toAdminResponse(get(id));
    }

    public AdminCategoryResponse create(CategoryRequest request) {
        Category category = new Category();
        apply(category, request);
        return toAdminResponse(categories.save(category));
    }

    public AdminCategoryResponse update(Long id, CategoryRequest request) {
        Category category = get(id);
        apply(category, request);
        return toAdminResponse(category);
    }

    public AdminCategoryResponse updateImage(Long id, MultipartFile file) {
        Category category = get(id);
        String previous = category.getImagePath();
        category.setImagePath(storage.store(file, IMAGE_FOLDER));
        storage.deleteAfterCommit(previous);
        return toAdminResponse(category);
    }

    /** Supprime aussi les sous-catégories, à condition qu'aucun produit n'y soit rattaché. */
    public void delete(Long id) {
        Category category = get(id);
        if (products.existsByCategoryIdIn(subtreeIds(category))) {
            throw ApiException.conflict(("Impossible de supprimer « %s » : des produits y sont encore rattachés. "
                    + "Déplacez-les vers une autre catégorie d'abord.").formatted(category.getName()));
        }
        category.subtree().map(Category::getImagePath).forEach(storage::deleteAfterCommit);
        categories.delete(category);
    }

    // ---------- interne ----------

    private Category get(Long id) {
        return categories.findById(id).orElseThrow(CategoryService::notFound);
    }

    private void apply(Category category, CategoryRequest request) {
        String slug = Texts.slugOrDefault(request.slug(), request.name());
        if (slug.isEmpty()) {
            throw ApiException.invalidField("slug", "Slug invalide.");
        }
        categories.findBySlug(slug)
                .filter(existing -> !existing.getId().equals(category.getId()))
                .ifPresent(existing -> {
                    throw ApiException.invalidField("slug", "Ce slug est déjà utilisé.");
                });
        category.setParent(resolveParent(category, request.parentId()));
        category.setName(request.name().strip());
        category.setSlug(slug);
        category.setDisplayOrder(request.displayOrder());
    }

    private Category resolveParent(Category category, Long parentId) {
        if (parentId == null) {
            return null;
        }
        Category parent = categories.findById(parentId)
                .orElseThrow(() -> ApiException.invalidField("parentId", "Catégorie parente introuvable."));
        if (category.getId() != null && parent.path().stream().anyMatch(n -> n.getId().equals(category.getId()))) {
            throw ApiException.invalidField("parentId", "Une catégorie ne peut pas être sa propre parente.");
        }
        return parent;
    }

    private Map<Long, Long> activeProductCounts() {
        return products.countActiveByCategory().stream()
                .collect(Collectors.toMap(CategoryCount::categoryId, CategoryCount::total));
    }

    private static long countProducts(Category category, Map<Long, Long> counts) {
        return category.subtree().mapToLong(node -> counts.getOrDefault(node.getId(), 0L)).sum();
    }

    private static List<Long> subtreeIds(Category category) {
        return category.subtree().map(Category::getId).toList();
    }

    private CategoryResponse toResponse(Category category, Map<Long, Long> counts) {
        return new CategoryResponse(
                category.getId(), category.getName(), category.getSlug(),
                FileStorageService.publicUrl(category.getImagePath()), countProducts(category, counts),
                category.getChildren().stream().map(child -> toResponse(child, counts)).toList());
    }

    private AdminCategoryResponse toAdminResponse(Category category) {
        return AdminCategoryResponse.from(category, countProducts(category, activeProductCounts()));
    }

    private static ApiException notFound() {
        return ApiException.notFound("Cette catégorie n'existe pas.");
    }
}
