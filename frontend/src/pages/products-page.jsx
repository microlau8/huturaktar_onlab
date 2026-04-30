import { useState } from 'react';
import { Trash2Icon, PlusIcon } from 'lucide-react';
import {BACKEND_URL} from "../utils/constans.js";

export default function ProductsPage({ products = [], refreshData, fridgeItems = [], recipes = [] }) {
    const [name, setName] = useState('');
    const [unit, setUnit] = useState('');

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!name || !unit) return;

        try {
            const response = await fetch(`${BACKEND_URL}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, unit })
            });

            if (response.ok) {
                setName('');
                setUnit('');
                refreshData();
            } else {
                console.error("Hiba a mentés során:", response.statusText);
            }
        } catch (error) {
            console.error("Hálózati hiba (fut a backend?):", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${BACKEND_URL}/products/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                refreshData();
            } else {
                console.error("Hiba a törlés során:", response.statusText);
            }
        } catch (error) {
            console.error("Hálózati hiba:", error);
        }
    };

    const isProductInUse = (productId) => {
        const inFridge = fridgeItems.some(item =>
            (item.product && item.product.id === productId) || item.productId === productId
        );

        const inRecipe = recipes.some(recipe =>
            recipe.ingredients.some(ing =>
                (ing.product && ing.product.id === productId) || ing.productId === productId
            )
        );

        return inFridge || inRecipe;
    };


    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-6 border-b pb-2">Lehetséges Termékek</h2>

            <form onSubmit={handleAdd} className="flex gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Termék neve (pl. Paradicsom)"
                    className="border p-2 rounded flex-1"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Mértékegység (pl. kg, db)"
                    className="border p-2 rounded w-48"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                />
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 flex items-center gap-2">
                    <PlusIcon size={20} /> Új termék
                </button>
            </form>

            <ul className="divide-y border rounded">
                {products.map(p => {
                    const inUse = isProductInUse(p.id);

                    return (
                        <li key={p.id} className="flex justify-between items-center p-4 hover:bg-gray-50">
                            <span className="font-medium">
                                {p.name} <span className="text-gray-500 text-sm ml-2">({p.unit})</span>
                            </span>

                            {!inUse ? (
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="text-red-500 hover:bg-red-50 p-2 rounded transition"
                                    title="Termék törlése"
                                >
                                    <Trash2Icon size={18} />
                                </button>
                            ) : (
                                <span className="text-xs text-gray-400 italic bg-gray-100 px-2 py-1 rounded cursor-not-allowed select-none" title="A termék szerepel a hűtőben vagy egy receptben">
                                    Használatban
                                </span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}