package tg.noora.store.order;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

    @EntityGraph(attributePaths = "user")
    List<Order> findByUserIdOrderByCreatedAtDescIdDesc(Long userId);

    @EntityGraph(attributePaths = "user")
    Optional<Order> findByIdAndUserId(Long id, Long userId);

    @EntityGraph(attributePaths = "user")
    List<Order> findAllByOrderByCreatedAtDescIdDesc(Limit limit);

    @EntityGraph(attributePaths = "user")
    List<Order> findByStatusOrderByCreatedAtDescIdDesc(OrderStatus status);

    long countByStatus(OrderStatus status);
}
