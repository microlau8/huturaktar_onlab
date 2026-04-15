package hutu.raktar.backend.controller;

import hutu.raktar.backend.model.FridgeItem;
import hutu.raktar.backend.repository.FridgeItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fridge-items")
@RequiredArgsConstructor
public class FridgeController {

    private final FridgeItemRepository fridgeItemRepository;

    @GetMapping
    public List<FridgeItem> getFridgeItems() {
        return fridgeItemRepository.findAll();
    }

    @PostMapping
    public FridgeItem addFridgeItem(@RequestBody FridgeItem item) {
        return fridgeItemRepository.save(item);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFridgeItem(@PathVariable Long id) {
        fridgeItemRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}