package tg.noora.store.catalog.category.dto;

import java.util.List;

public record CategoryResponse(
        Long id, String name, String slug, String imageUrl, long productCount, List<CategoryResponse> children) {
}
