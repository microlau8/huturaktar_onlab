package hutu.raktar.backend.config;

import hutu.raktar.backend.model.Product;
import hutu.raktar.backend.model.Recipe;
import hutu.raktar.backend.model.RecipeIngredient;
import hutu.raktar.backend.repository.ProductRepository;
import hutu.raktar.backend.repository.RecipeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final RecipeRepository recipeRepository;

    @Override
    public void run(String... args) {
        if (productRepository.count() == 0) {
            seedData();
        }
    }

    private void seedData() {
        Product tej = createProduct("Tej", "liter");
        Product tojas = createProduct("Tojás", "db");
        Product liszt = createProduct("Liszt", "kg");
        Product cukor = createProduct("Cukor", "kg");
        Product so = createProduct("Só", "g");
        Product vaj = createProduct("Vaj", "dkg");
        Product csirkemell = createProduct("Csirkemell", "kg");
        Product hagyma = createProduct("Hagyma", "db");
        Product paradicsom = createProduct("Paradicsom", "db");
        Product teszta = createProduct("Tészta", "kg");

        productRepository.saveAll(List.of(
                tej, tojas, liszt, cukor, so, vaj, csirkemell, hagyma, paradicsom, teszta
        ));

        Recipe palacsinta = new Recipe();
        palacsinta.setName("Palacsinta");
        addIngredient(palacsinta, liszt, 0.25);
        addIngredient(palacsinta, tej, 0.5);
        addIngredient(palacsinta, tojas, 2.0);
        addIngredient(palacsinta, cukor, 0.05);

        Recipe rantotta = new Recipe();
        rantotta.setName("Rántotta");
        addIngredient(rantotta, tojas, 3.0);
        addIngredient(rantotta, vaj, 2.0);
        addIngredient(rantotta, so, 5.0);

        Recipe paradicsomosTeszta = new Recipe();
        paradicsomosTeszta.setName("Paradicsomos Tészta");
        addIngredient(paradicsomosTeszta, teszta, 0.5);
        addIngredient(paradicsomosTeszta, paradicsom, 4.0);
        addIngredient(paradicsomosTeszta, hagyma, 1.0);
        addIngredient(paradicsomosTeszta, so, 10.0);

        Recipe porkolt = new Recipe();
        porkolt.setName("Csirkepörkölt");
        addIngredient(porkolt, csirkemell, 0.5);
        addIngredient(porkolt, hagyma, 2.0);
        addIngredient(porkolt, so, 15.0);

        Recipe fottTojas = new Recipe();
        fottTojas.setName("Főtt Tojás");
        addIngredient(fottTojas, tojas, 2.0);
        addIngredient(fottTojas, so, 2.0);

        Recipe sultCsirke = new Recipe();
        sultCsirke.setName("Vajas sült csirkemell");
        addIngredient(sultCsirke, csirkemell, 0.5);
        addIngredient(sultCsirke, vaj, 5.0);
        addIngredient(sultCsirke, so, 10.0);

        Recipe hagymasRantotta = new Recipe();
        hagymasRantotta.setName("Hagymás rántotta");
        addIngredient(hagymasRantotta, tojas, 3.0);
        addIngredient(hagymasRantotta, hagyma, 1.0);
        addIngredient(hagymasRantotta, vaj, 2.0);
        addIngredient(hagymasRantotta, so, 5.0);

        Recipe tesztaSalata = new Recipe();
        tesztaSalata.setName("Hideg tésztasaláta");
        addIngredient(tesztaSalata, teszta, 0.25);
        addIngredient(tesztaSalata, paradicsom, 2.0);
        addIngredient(tesztaSalata, csirkemell, 0.2);
        addIngredient(tesztaSalata, so, 5.0);

        Recipe sultParadicsom = new Recipe();
        sultParadicsom.setName("Sült paradicsom");
        addIngredient(sultParadicsom, paradicsom, 4.0);
        addIngredient(sultParadicsom, hagyma, 1.0);
        addIngredient(sultParadicsom, vaj, 3.0);

        Recipe cukrosTej = new Recipe();
        cukrosTej.setName("Édes tej");
        addIngredient(cukrosTej, tej, 0.3);
        addIngredient(cukrosTej, cukor, 0.02);

        recipeRepository.saveAll(List.of(
                palacsinta, rantotta, paradicsomosTeszta, porkolt, fottTojas,
                sultCsirke, hagymasRantotta, tesztaSalata, sultParadicsom, cukrosTej
        ));

    }

    private Product createProduct(String name, String unit) {
        Product p = new Product();
        p.setName(name);
        p.setUnit(unit);
        return p;
    }

    private void addIngredient(Recipe recipe, Product product, Double quantity) {
        RecipeIngredient ingredient = new RecipeIngredient();
        ingredient.setProduct(product);
        ingredient.setQuantity(quantity);
        ingredient.setRecipe(recipe);

        recipe.getIngredients().add(ingredient);
    }
}