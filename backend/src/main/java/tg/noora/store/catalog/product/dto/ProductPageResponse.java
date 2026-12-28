package tg.noora.store.catalog.product.dto;

import java.math.BigDecimal;
import java.util.List;
import tg.noora.store.catalog.category.dto.BreadcrumbItem;
import tg.noora.store.catalog.product.Product;

public record ProductPageResponse(
        ProductDetail product, List<BreadcrumbItem> breadcrumb, List<ProductCardResponse> related) {

    public record ProductDetail(
            Long id, String slug, String name, String categoryName, String description,
            int price, Integer oldPrice, Integer pricePerMeter, BigDecimal lengthM, String badge,
            List<ProductImageResponse> images) {
    }

    public static ProductPageResponse from(Product product, List<Product> related) {
        ProductDetail detail = new ProductDetail(
                product.getId(), product.getSlug(), product.getName(), product.getCategory().getName(),
                product.getDescription(), product.getPrice(), product.getOldPrice(), product.pricePerMeter(),
                product.getLengthM(), product.getBadge(),
                product.getImages().stream().map(ProductImageResponse::from).toList());
        return new ProductPageResponse(
                detail, BreadcrumbItem.of(product.getCategory()),
                related.stream().map(ProductCardResponse::from).toList());
    }
}
