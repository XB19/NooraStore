package tg.noora.store.catalog.category;

import jakarta.persistence.CascadeType;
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
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.stream.Stream;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "categories")
@Getter
@Setter
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String slug;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    private Category parent;

    @OneToMany(mappedBy = "parent", cascade = CascadeType.REMOVE)
    @OrderBy("displayOrder, name")
    private List<Category> children = new ArrayList<>();

    private String imagePath;

    private int displayOrder;

    /** Chemin depuis la racine jusqu'à cette catégorie incluse. */
    public List<Category> path() {
        LinkedList<Category> path = new LinkedList<>();
        for (Category node = this; node != null; node = node.parent) {
            path.addFirst(node);
        }
        return path;
    }

    /** Cette catégorie et toutes ses descendantes. */
    public Stream<Category> subtree() {
        return Stream.concat(Stream.of(this), children.stream().flatMap(Category::subtree));
    }
}
