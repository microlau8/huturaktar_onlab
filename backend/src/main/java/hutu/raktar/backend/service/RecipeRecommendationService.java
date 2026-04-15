package hutu.raktar.backend.service;

import hutu.raktar.backend.model.FridgeItem;
import hutu.raktar.backend.model.Recipe;
import hutu.raktar.backend.model.RecipeIngredient;
import hutu.raktar.backend.repository.FridgeItemRepository;
import hutu.raktar.backend.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecipeRecommendationService {

    private final FridgeItemRepository fridgeItemRepository;
    private final RecipeRepository recipeRepository;

    public List<Recipe> getRecommendRecipes() {
        List<FridgeItem> fridgeItems = fridgeItemRepository.findAll();
        List<Recipe> allRecipes = recipeRepository.findAll();

        return allRecipes.stream()
                .filter(recipe -> canMakeRecipe(recipe, fridgeItems))
                .collect(Collectors.toList());
    }

    private boolean canMakeRecipe(Recipe recipe, List<FridgeItem> fridgeItems) {
        if (recipe.getIngredients().isEmpty()) return false;

        for (RecipeIngredient ingredient : recipe.getIngredients()) {
            boolean hasEnough = fridgeItems.stream()
                    .anyMatch(item ->
                            item.getProduct().getId().equals(ingredient.getProduct().getId()) &&
                                    item.getQuantity() >= ingredient.getQuantity()
                    );

            if (!hasEnough) {
                return false;
            }
        }
        return true;
    }
}
