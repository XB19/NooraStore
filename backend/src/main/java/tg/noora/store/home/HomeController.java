package tg.noora.store.home;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tg.noora.store.catalog.category.CategoryService;
import tg.noora.store.catalog.category.dto.CategoryResponse;
import tg.noora.store.catalog.product.ProductService;
import tg.noora.store.catalog.product.dto.ProductCardResponse;

@RestController
@RequestMapping("/api/home")
@RequiredArgsConstructor
public class HomeController {

    public record HomeResponse(List<CategoryResponse> categories, List<ProductCardResponse> featuredProducts) {
    }

    private final CategoryService categories;
    private final ProductService products;

    @GetMapping
    public HomeResponse home() {
        return new HomeResponse(categories.findTree(), products.findFeatured());
    }
}
