import {useState} from 'react';
import {Trash2Icon, PlusIcon} from 'lucide-react';
import {BACKEND_URL} from "../utils/constans.js";

export default function FridgePage({ items = [], refreshData, products = [] }) {
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState('');

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!selectedProduct || !quantity) return;

        const pId = parseInt(selectedProduct);
        const qty = parseFloat(quantity);
        const selectedProductObj = products.find(p => p.id === pId);
        if (!selectedProductObj) return;

        const payload = {
            product: selectedProductObj,
            quantity: qty
        };
        console.log(payload);
        try {
            const response = await fetch(`${BACKEND_URL}/fridge-items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                refreshData();
                setQuantity('');
                setSelectedProduct('');
            } else {
                alert("Szerver hiba a mentés során!");
            }
        } catch (error) {
            console.error("Hálózati hiba:", error);
            alert("Nem sikerült kapcsolódni a szerverhez.");
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${BACKEND_URL}/fridge-items/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                refreshData();
            } else {
                alert("Nem sikerült törölni a terméket!");
            }
        } catch (error) {
            console.error("Hálózati hiba törléskor:", error);
        }
    };
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-6 border-b pb-2">Hűtő tartalma</h2>

            <form onSubmit={handleAdd} className="flex gap-4 mb-8 bg-blue-50 p-4 rounded border border-blue-100">
                <select
                    className="border p-2 rounded flex-1 bg-white"
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                >
                    <option value="">-- Válassz terméket --</option>
                    {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </select>
                <input
                    type="number"
                    step="0.1"
                    min="0"
                    placeholder="Mennyiség"
                    className="border p-2 rounded w-32"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                />
                <button type="submit"
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2">
                    <PlusIcon size={20}/> Hozzáad
                </button>
            </form>

            <h3 className="text-lg font-semibold text-gray-700 mb-4">Jelenlegi készlet:</h3>

            {items.length === 0 ? (
                <p className="text-gray-500 italic">A hűtő jelenleg üres.</p>
            ) : (
                <ul className="divide-y border rounded">
                    {items.map(item => {
                        const product = item.product || products.find(p => p.id === item.productId);
                        if (!product) return null;

                        return (
                            <li key={item.id} className="flex justify-between items-center p-4 hover:bg-gray-50">
                                <div>
                                    <span className="font-semibold text-lg">{product.name}</span>
                                    <span className="text-gray-600 ml-4 bg-gray-200 px-2 py-1 rounded text-sm">
                                        Készlet: {item.quantity} {product.unit}
                                    </span>
                                </div>
                                <button onClick={() => handleDelete(item.id)}
                                        className="text-red-500 hover:bg-red-50 p-2 rounded transition">
                                    <Trash2Icon size={20}/>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}