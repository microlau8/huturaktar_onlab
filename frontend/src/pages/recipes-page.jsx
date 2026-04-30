import {Trash2Icon, PlusIcon, XIcon, SaveIcon, SparklesIcon} from 'lucide-react';
import {useState} from 'react';
import {BACKEND_URL} from "../utils/constans.js";

export default function RecipesPage({recipes = [], refreshData, products = []}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [recipeName, setRecipeName] = useState('');
    const [ingredients, setIngredients] = useState([]);
    const handleOpenModal = () => {
        setRecipeName('');
        setIngredients([{productId: '', quantity: ''}]);
        setIsModalOpen(true);
    };

    const handleAddIngredientRow = () => {
        setIngredients([...ingredients, {productId: '', quantity: ''}]);
    };
    const handleIngredientChange = (index, field, value) => {
        const updatedIngredients = [...ingredients];
        updatedIngredients[index][field] = value;
        setIngredients(updatedIngredients);
    };
    const handleRemoveIngredientRow = (index) => {
        const updatedIngredients = ingredients.filter((_, i) => i !== index);
        setIngredients(updatedIngredients);
    };
    const handleSaveRecipe = async (e) => {
        e.preventDefault();

        if (!recipeName.trim()) {
            alert("Kérlek, add meg a recept nevét!");
            return;
        }
        const validIngredients = ingredients.filter(ing => ing.productId !== '' && ing.quantity !== '');

        if (validIngredients.length === 0) {
            alert("Legalább egy érvényes hozzávalót meg kell adnod!");
            return;
        }
        const payload = {
            name: recipeName,
            ingredients: validIngredients.map(ing => ({
                product: {id: parseInt(ing.productId)},
                quantity: parseFloat(ing.quantity)
            }))
        };

        try {
            const response = await fetch(`${BACKEND_URL}/recipes`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                refreshData();
                setIsModalOpen(false);
            } else {
                alert("Hiba történt a recept mentésekor!");
            }
        } catch (error) {
            console.error("Hálózati hiba:", error);
            alert("Nem sikerült kapcsolódni a szerverhez.");
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${BACKEND_URL}/recipes/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                refreshData();
            } else {
                alert("Hiba történt a törlés során!");
            }
        } catch (error) {
            console.error("Hálózati hiba törléskor:", error);
        }
    };


    return (
        <div className="bg-white p-6 rounded-lg shadow relative">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
                <h2 className="text-2xl font-bold">Saját receptek</h2>
                <button
                    onClick={handleOpenModal}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 flex items-center gap-2"
                >
                    <PlusIcon size={20}/> Új recept
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recipes.map(recipe => (
                    <div key={recipe.id} className="border p-5 rounded shadow-sm hover:shadow-md transition">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-indigo-600">{recipe.name}</h3>
                            <button onClick={() => handleDelete(recipe.id)}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded transition">
                                <Trash2Icon size={20}/>
                            </button>
                        </div>

                        <h4 className="font-semibold text-gray-700 mb-2">Hozzávalók:</h4>
                        <ul className="list-disc pl-5 space-y-1 text-gray-600">
                            {recipe.ingredients.map((ing, idx) => {
                                const product = products.find(p => p.id === ing.product.id);
                                return (
                                    <li key={idx}>
                                        <span
                                            className="font-medium">{product ? product.name : 'Ismeretlen termék'}</span>
                                        {' - '}
                                        {ing.quantity} {product ? product.unit : ''}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
                {recipes.length === 0 && (
                    <p className="text-gray-500 italic col-span-full">Még nincsenek receptek. Vegyél fel egyet!</p>
                )}
            </div>
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div
                        className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">

                        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="text-xl font-bold text-gray-800">Új recept felvétele</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-red-500">
                                <XIcon size={24}/>
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto flex-1">
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Recept neve</label>
                                <input
                                    type="text"
                                    placeholder="Pl. Gulyásleves"
                                    className="w-full border p-3 rounded focus:ring-2 focus:ring-purple-300 outline-none"
                                    value={recipeName}
                                    onChange={(e) => setRecipeName(e.target.value)}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Hozzávalók</label>
                                <div className="space-y-3">
                                    {ingredients.map((ing, index) => {
                                        const selectedProd = products.find(p => p.id === parseInt(ing.productId));
                                        const unit = selectedProd ? selectedProd.unit : '';
                                        return (
                                            <div key={index}
                                                 className="flex gap-3 items-center bg-gray-50 p-3 rounded border">
                                                <select
                                                    className="border p-2 rounded flex-1 bg-white"
                                                    value={ing.productId}
                                                    onChange={(e) => handleIngredientChange(index, 'productId', e.target.value)}
                                                >
                                                    <option value="">-- Válassz --</option>
                                                    {products.map(p => (
                                                        <option key={p.id} value={p.id}>{p.name}</option>
                                                    ))}
                                                </select>
                                                <div className="flex items-center gap-2">
                                                    <input
                                                        type="number"
                                                        step="0.1"
                                                        min="0.1"
                                                        placeholder="Menny."
                                                        className="border p-2 rounded w-24"
                                                        value={ing.quantity}
                                                        onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                                                    />
                                                    <span className="text-gray-600 font-medium w-10 truncate">
                                                        {unit}
                                                    </span>
                                                </div>

                                                <button
                                                    onClick={() => handleRemoveIngredientRow(index)}
                                                    className="text-red-500 hover:text-red-700 p-2"
                                                    title="Sor törlése"
                                                >
                                                    <XIcon size={20}/>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={handleAddIngredientRow}
                                    className="mt-4 text-sm text-indigo-600 font-semibold hover:text-indigo-800 flex items-center gap-1"
                                >
                                    <PlusIcon size={16}/> Új hozzávaló sor
                                </button>
                            </div>
                        </div>

                        <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-100"
                            >
                                Mégse
                            </button>
                            <button
                                onClick={handleSaveRecipe}
                                className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-800 flex items-center gap-2 font-medium shadow-sm"
                            >
                                <SaveIcon size={20}/> Mentés
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
}