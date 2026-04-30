import {useState, useEffect} from 'react';
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import {Refrigerator, BookOpen, ShoppingBasket} from 'lucide-react';
import FridgePage from "./pages/fridge-page.jsx";
import RecipesPage from "./pages/recipes-page.jsx";
import ProductsPage from "./pages/products-page.jsx";
import {BACKEND_URL} from "./utils/constans.js";
import "./App.css";


function App() {
    const [products, setProducts] = useState([]);
    const [fridgeItems, setFridgeItems] = useState([]);
    const [recipes, setRecipes] = useState([]);
    const [recommendedRecipes, setRecommendedRecipes] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [prodRes, fridgeRes, recRes, recomRes] = await Promise.all([
                fetch(`${BACKEND_URL}/products`),
                fetch(`${BACKEND_URL}/fridge-items`),
                fetch(`${BACKEND_URL}/recipes`),
                fetch(`${BACKEND_URL}/recipes/recommendations`)
            ]);

            setProducts(await prodRes.json());
            setFridgeItems(await fridgeRes.json());
            const asd = await recRes.json()
            setRecipes(asd);
            console.log(asd);
            setRecommendedRecipes(await recomRes.json());


        } catch (error) {
            console.error("Hiba az adatok letöltésekor:", error);
        }
    };

    return (
        <Router>
            <div className="min-h-screen flex flex-col font-sans text-gray-800">
                <nav className="bg-orange-600 text-white shadow-md">
                    <div className="max-w-5xl mx-auto px-4 py-4 flex gap-6 items-center">
                        <h1 className="text-xl font-bold mr-4">Smart Fridge</h1>
                        <Link to="/" className="flex items-center gap-2 hover:text-blue-200">
                            <Refrigerator size={20}/> Hűtő tartalma
                        </Link>
                        <Link to="/recipes" className="flex items-center gap-2 hover:text-blue-200">
                            <BookOpen size={20}/> Receptek
                        </Link>
                        <Link to="/products" className="flex items-center gap-2 hover:text-blue-200">
                            <ShoppingBasket size={20}/> Termékek
                        </Link>
                    </div>
                </nav>

                <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
                    <Routes>
                        <Route path="/"
                               element={<FridgePage items={fridgeItems} refreshData={fetchData} products={products}/>}/>
                        <Route path="/recipes" element={<RecipesPage recipes={recipes} recommended={recommendedRecipes}
                                                                     refreshData={fetchData} products={products}/>}/>
                        <Route path="/products" element={<ProductsPage products={products} refreshData={fetchData} fridgeItems={fridgeItems} recipes={recipes}/>}/>
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;