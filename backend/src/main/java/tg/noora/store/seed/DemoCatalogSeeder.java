package tg.noora.store.seed;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import tg.noora.store.catalog.category.Category;
import tg.noora.store.catalog.category.CategoryRepository;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.catalog.product.ProductRepository;
import tg.noora.store.common.storage.FileStorageService;
import tools.jackson.databind.json.JsonMapper;

/** Charge seed/catalog.json dans une base vide. */
@Slf4j
@Component
@ConditionalOnProperty("noora.seed-demo-data")
@RequiredArgsConstructor
public class DemoCatalogSeeder implements ApplicationRunner {

    record Catalog(List<CategorySeed> categories, List<ProductSeed> products) {
    }

    record CategorySeed(String slug, String name, String parent, String image) {
    }

    record ProductSeed(String slug, String name, String category, int price, Integer oldPrice, BigDecimal lengthM,
                       String badge, boolean featured, String description, List<String> images) {
    }

    private final CategoryRepository categories;
    private final ProductRepository products;
    private final FileStorageService storage;
    private final JsonMapper jsonMapper;

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws IOException {
        if (categories.count() > 0) {
            return;
        }
        Catalog catalog = jsonMapper.readValue(read("seed/catalog.json"), Catalog.class);
        Map<String, Category> bySlug = new HashMap<>();
        for (CategorySeed seed : catalog.categories()) {
            Category category = new Category();
            category.setSlug(seed.slug());
            category.setName(seed.name());
            category.setParent(seed.parent() == null ? null : bySlug.get(seed.parent()));
            category.setImagePath(storeImage(seed.image(), "categories"));
            bySlug.put(seed.slug(), categories.save(category));
        }
        for (ProductSeed seed : catalog.products()) {
            products.save(toProduct(seed, bySlug.get(seed.category())));
        }
        log.info("Catalogue de démonstration chargé : {} produits.", catalog.products().size());
    }

    private Product toProduct(ProductSeed seed, Category category) throws IOException {
        Product product = new Product();
        product.setSlug(seed.slug());
        product.setName(seed.name());
        product.setCategory(category);
        product.setPrice(seed.price());
        product.setOldPrice(seed.oldPrice());
        product.setLengthM(seed.lengthM());
        product.setBadge(seed.badge());
        product.setFeatured(seed.featured());
        product.setDescription(seed.description());
        for (int i = 0; i < seed.images().size(); i++) {
            product.addImage(storeImage(seed.images().get(i), "products"), seed.name(), i);
        }
        return product;
    }

    private String storeImage(String name, String folder) throws IOException {
        return storage.store(read("seed/images/" + name + ".jpg"), folder);
    }

    private static byte[] read(String path) throws IOException {
        return new ClassPathResource(path).getContentAsByteArray();
    }
}
