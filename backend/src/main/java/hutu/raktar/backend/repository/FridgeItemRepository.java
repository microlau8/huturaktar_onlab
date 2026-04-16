package hutu.raktar.backend.repository;

import hutu.raktar.backend.model.FridgeItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FridgeItemRepository extends JpaRepository<FridgeItem, Long> {
    Optional<FridgeItem> findByProductId(Long productId);
}