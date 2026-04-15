import {useState} from 'react';
import {Trash2Icon, PlusIcon} from 'lucide-react';

export default function FridgePage({items, setItems, products}) {
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        if (!selectedProduct || !quantity) return;
        const newItem = {
            id: Date.now(),
            productId: parseInt(selectedProduct),
            quantity: parseFloat(quantity)
        };
        setItems([...items, newItem]);
        setQuantity('');
    };

    const handleDelete = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-6 border-b pb-2">Hűtő tartalma</h2>

            <form onSubmit={handleAdd} className="flex gap-4 mb-8">
                <select
                    className="border p-2 rounded flex-1"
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map(item => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return null;
                    return (
                        <div key={item.id}
                             className="border p-4 rounded shadow-sm flex justify-between items-center bg-blue-50">
                            <div>
                                <p className="font-semibold text-lg">{product.name}</p>
                                <p className="text-gray-600">{item.quantity} {product.unit}</p>
                            </div>
                            <button onClick={() => handleDelete(item.id)}
                                    className="text-red-500 hover:text-red-700 p-2">
                                <Trash2Icon size={20}/>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}