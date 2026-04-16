package hutu.raktar.backend.controller;

import hutu.raktar.backend.model.FridgeItem;
import hutu.raktar.backend.repository.FridgeItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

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
    public FridgeItem addOrUpdateFridgeItem(@RequestBody FridgeItem incomingItem) {
        Long productId = incomingItem.getProduct().getId();
        Optional<FridgeItem> existingItemOpt = fridgeItemRepository.findByProductId(productId);

        if (existingItemOpt.isPresent()) {
            FridgeItem existingItem = existingItemOpt.get();
            Double newQuantity = existingItem.getQuantity() + incomingItem.getQuantity();
            existingItem.setQuantity(newQuantity);

            return fridgeItemRepository.save(existingItem);
        } else {
            return fridgeItemRepository.save(incomingItem);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFridgeItem(@PathVariable Long id) {
        fridgeItemRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}