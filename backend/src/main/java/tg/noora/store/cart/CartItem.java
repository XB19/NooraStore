package tg.noora.store.cart;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import tg.noora.store.catalog.product.Product;
import tg.noora.store.user.User;

/** Ligne du panier d'un utilisateur ; le panier est l'ensemble de ses lignes. */
@Entity
@Table(name = "cart_items")
@Getter
@Setter
public class CartItem {

    public static final int MAX_QUANTITY = 99;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id")
    private Product product;

    private int quantity;

    public long subtotal() {
        return (long) product.getPrice() * quantity;
    }
}
