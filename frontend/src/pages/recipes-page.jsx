import {Trash2Icon} from 'lucide-react';

export default function RecipesPage({recipes, setRecipes, products}) {

    const handleDelete = (id) => {
        setRecipes(recipes.filter(r => r.id !== id));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
                <h2 className="text-2xl font-bold">Receptek</h2>
                <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                    Új recept (TODO)
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recipes.map(recipe => (
                    <div key={recipe.id} className="border p-5 rounded shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-purple-700">{recipe.name}</h3>
                            <button onClick={() => handleDelete(recipe.id)} className="text-red-500 hover:text-red-700">
                                <Trash2Icon size={20}/>
                            </button>
                        </div>

                        <h4 className="font-semibold text-gray-700 mb-2">Hozzávalók:</h4>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600">
                            {recipe.ingredients.map((ing, idx) => {
                                const product = products.find(p => p.id === ing.product.id);
                                return (
                                    <li key={idx}>
                                        {product ? product.name : 'Ismeretlen termék'} - {ing.quantity} {product ? product.unit : ''}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}