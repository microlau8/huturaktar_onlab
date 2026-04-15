package hutu.raktar.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class FridgeItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(nullable = false)
    private Double quantity;
}
