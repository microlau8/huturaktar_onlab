package hutu.raktar.backend.model;


import jakarta.persistence.*;
import lombok.Data;

@Table(name = "TERMEK")
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Column(name = "NEV")
    private String name;

    @Column(name = "MERTEKEGYSEG")
    private UnitOfMeasure unitOfMeasure;

    @Column(name = "MENNYISEG")
    private int quantity;
}
