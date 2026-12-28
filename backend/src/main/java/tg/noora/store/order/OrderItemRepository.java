package tg.noora.store.order;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    boolean existsByProductId(Long productId);

    @Query("""
            select coalesce(sum(cast(i.unitPrice as Long) * i.quantity), 0L) from OrderItem i
            where i.order.status <> tg.noora.store.order.OrderStatus.ANNULEE
            """)
    long sumRevenue();
}
