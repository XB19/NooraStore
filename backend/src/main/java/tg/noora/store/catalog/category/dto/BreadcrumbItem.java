package tg.noora.store.catalog.category.dto;

import java.util.List;
import tg.noora.store.catalog.category.Category;

public record BreadcrumbItem(String label, String slug) {

    public static List<BreadcrumbItem> of(Category category) {
        return category.path().stream().map(node -> new BreadcrumbItem(node.getName(), node.getSlug())).toList();
    }
}
