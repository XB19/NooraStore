package tg.noora.store.cart.dto;

import java.util.List;
import tg.noora.store.cart.CartItem;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.common.storage.FileStorageService;

public record CartResponse(List<Item> items, int itemCount, long total) {

    public record Item(
            Long id, String slug, String name, String categoryName, String imageUrl,
            int unitPrice, int quantity, long subtotal) {

        static Item from(CartItem item) {
            Product product = item.getProduct();
            return new Item(
                    item.getId(), product.getSlug(), product.getName(), product.getCategory().getName(),
                    FileStorageService.publicUrl(product.mainImagePath()),
                    product.getPrice(), item.getQuantity(), item.subtotal());
        }
    }

    public static CartResponse from(List<CartItem> items) {
        return new CartResponse(
                items.stream().map(Item::from).toList(),
                items.stream().mapToInt(CartItem::getQuantity).sum(),
                items.stream().mapToLong(CartItem::subtotal).sum());
    }
}
