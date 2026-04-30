import {useState} from 'react';
import {Trash2Icon, PlusIcon, MinusIcon} from 'lucide-react';
import {BACKEND_URL} from "../utils/constans.js";

function FridgeListItem({ item, product, handleDelete, handleDecrease }) {
    const [removeQty, setRemoveQty] = useState(0);

    const onDecreaseClick = () => {
        const val = parseFloat(removeQty);
        if (val > 0 && val <= item.quantity) {
            handleDecrease(item, val);
            setRemoveQty(0);
        }
    };

    return (
        <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 hover:bg-gray-50 gap-4">
            <div>
                <span className="font-semibold text-lg">{product.name}</span>
                <span className="text-gray-600 ml-4 bg-gray-200 px-2 py-1 rounded text-sm">
                    Készlet: {item.quantity} {product.unit}
                </span>
            </div>
            <div className="flex items-center gap-4">

                <div className="flex items-center gap-2 bg-white border p-1 rounded border-orange-200">
                    <input
                        type="number"
                        step="0.1"
                        min="0"
                        max={item.quantity}
                        value={removeQty}
                        onChange={(e) => setRemoveQty(e.target.value)}
                        className="w-16 outline-none text-center bg-transparent"
                    />
                    <button
                        onClick={onDecreaseClick}
                        disabled={removeQty <= 0 || removeQty > item.quantity}
                        className="bg-orange-500 text-white px-2 py-1 rounded hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm transition"
                        title="Kivétel a hűtőből"
                    >
                        <MinusIcon size={16}/> Kivétel
                    </button>
                </div>

                <button onClick={() => handleDelete(item.id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded transition"
                        title="Teljes törlés">
                    <Trash2Icon size={20}/>
                </button>
            </div>
        </li>
    );
}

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
    const handleDecrease = async (item, decreaseQty) => {
        if (decreaseQty === item.quantity) {
            await handleDelete(item.id);
            return;
        }
        const productObj = item.product || products.find(p => p.id === item.productId);
        const payload = {
            product: productObj,
            quantity: -decreaseQty
        };
        try {
            const response = await fetch(`${BACKEND_URL}/fridge-items`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                refreshData();
            } else {
                alert("Szerver hiba a csökkentés során!");
            }
        } catch (error) {
            console.error("Hálózati hiba csökkentéskor:", error);
        }
    };
    const activeProduct = products.find(p => p.id === parseInt(selectedProduct));
    const activeUnit = activeProduct ? activeProduct.unit : '';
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
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        placeholder="Mennyiség"
                        className="border p-2 rounded w-32"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                    <span className="text-gray-600 font-medium w-12">
                        {activeUnit}
                    </span>
                </div>
                <button type="submit"
                        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 flex items-center gap-2">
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
                            <FridgeListItem
                                key={item.id}
                                item={item}
                                product={product}
                                handleDelete={handleDelete}
                                handleDecrease={handleDecrease}
                            />
                        );
                    })}
                </ul>
            )}
        </div>
    );
}