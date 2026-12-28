package tg.noora.store.catalog.product.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.common.storage.FileStorageService;

public record AdminProductResponse(
        Long id, String name, String slug, Long categoryId, String categoryName, String description,
        int price, Integer oldPrice, BigDecimal lengthM, Integer pricePerMeter, String badge,
        boolean active, boolean featured, String imageUrl, List<ProductImageResponse> images, Instant createdAt) {

    public static AdminProductResponse from(Product product) {
        return new AdminProductResponse(
                product.getId(), product.getName(), product.getSlug(),
                product.getCategory().getId(), product.getCategory().getName(), product.getDescription(),
                product.getPrice(), product.getOldPrice(), product.getLengthM(), product.pricePerMeter(),
                product.getBadge(), product.isActive(), product.isFeatured(),
                FileStorageService.publicUrl(product.mainImagePath()),
                product.getImages().stream().map(ProductImageResponse::from).toList(), product.getCreatedAt());
    }
}
