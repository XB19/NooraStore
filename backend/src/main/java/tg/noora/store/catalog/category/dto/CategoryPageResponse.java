package tg.noora.store.catalog.category.dto;

import java.util.List;
import tg.noora.store.catalog.product.dto.ProductCardResponse;

public record CategoryPageResponse(String name, List<BreadcrumbItem> breadcrumb, List<ProductCardResponse> products) {
}
