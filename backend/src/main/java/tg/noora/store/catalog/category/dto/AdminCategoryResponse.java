package tg.noora.store.catalog.category.dto;

import tg.noora.store.catalog.category.Category;
import tg.noora.store.common.storage.FileStorageService;

public record AdminCategoryResponse(
        Long id, String name, String slug, Long parentId, String parentName,
        String imageUrl, int displayOrder, long productCount) {

    public static AdminCategoryResponse from(Category category, long productCount) {
        Category parent = category.getParent();
        return new AdminCategoryResponse(
                category.getId(), category.getName(), category.getSlug(),
                parent == null ? null : parent.getId(), parent == null ? null : parent.getName(),
                FileStorageService.publicUrl(category.getImagePath()), category.getDisplayOrder(), productCount);
    }
}
