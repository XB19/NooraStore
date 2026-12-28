package tg.noora.store.catalog.product.dto;

import tg.noora.store.catalog.product.Product;
import tg.noora.store.common.storage.FileStorageService;

/** Version résumée d'un produit, pour les listes. */
public record ProductCardResponse(
        Long id, String slug, String name, String categoryName,
        int price, Integer oldPrice, Integer pricePerMeter, String badge, String imageUrl) {

    public static ProductCardResponse from(Product product) {
        return new ProductCardResponse(
                product.getId(), product.getSlug(), product.getName(), product.getCategory().getName(),
                product.getPrice(), product.getOldPrice(), product.pricePerMeter(), product.getBadge(),
                FileStorageService.publicUrl(product.mainImagePath()));
    }
}
