package tg.noora.store.catalog.category;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tg.noora.store.catalog.category.dto.CategoryPageResponse;
import tg.noora.store.catalog.category.dto.CategoryResponse;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService service;

    @GetMapping
    public List<CategoryResponse> list() {
        return service.findTree();
    }

    @GetMapping("/{slug}")
    public CategoryPageResponse detail(@PathVariable String slug) {
        return service.findPage(slug);
    }
}
