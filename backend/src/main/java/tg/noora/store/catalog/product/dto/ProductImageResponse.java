package tg.noora.store.catalog.product.dto;

import tg.noora.store.catalog.product.ProductImage;
import tg.noora.store.common.storage.FileStorageService;

public record ProductImageResponse(Long id, String url, String altText, int displayOrder) {

    public static ProductImageResponse from(ProductImage image) {
        return new ProductImageResponse(
                image.getId(), FileStorageService.publicUrl(image.getImagePath()),
                image.getAltText(), image.getDisplayOrder());
    }
}
