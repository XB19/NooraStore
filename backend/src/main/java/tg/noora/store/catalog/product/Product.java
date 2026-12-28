package tg.noora.store.catalog.product;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import tg.noora.store.catalog.category.Category;

/** Les prix sont en francs CFA, sans décimales. */
@Entity
@Table(name = "products")
@Getter
@Setter
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String slug;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    private String description;

    private int price;

    private Integer oldPrice;

    /** Renseignée pour les tissus : sert à calculer le prix au mètre. */
    @Column(name = "length_m")
    private BigDecimal lengthM;

    private String badge;

    private boolean active = true;

    private boolean featured;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder, id")
    private List<ProductImage> images = new ArrayList<>();

    @CreationTimestamp
    @Column(updatable = false)
    private Instant createdAt;

    public String mainImagePath() {
        return images.isEmpty() ? null : images.get(0).getImagePath();
    }

    public Integer pricePerMeter() {
        return lengthM == null ? null
                : BigDecimal.valueOf(price).divide(lengthM, 0, RoundingMode.HALF_UP).intValueExact();
    }

    public ProductImage addImage(String imagePath, String altText, int displayOrder) {
        ProductImage image = new ProductImage();
        image.setProduct(this);
        image.setImagePath(imagePath);
        image.setAltText(altText);
        image.setDisplayOrder(displayOrder);
        images.add(image);
        return image;
    }
}
