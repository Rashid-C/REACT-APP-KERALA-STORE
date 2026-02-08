
import { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import Modal from '../components/common/Modal';
import NumberInput from '../components/common/NumberInput';
import { ShoppingCart, Plus, Calendar, Store as StoreIcon, Save, Search, Trash2 } from 'lucide-react';

import { useNavigate, useLocation } from 'react-router-dom';
import { format } from 'date-fns';

export default function SalesEntry() {
    const { stores, products, addSale, addProduct } = useData();
    const navigate = useNavigate();
    const location = useLocation();

    const [selectedStoreId, setSelectedStoreId] = useState('');
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [cart, setCart] = useState([]); // [{ productId, name, unit, quantity, price, total, itemId }]
    const [searchTerm, setSearchTerm] = useState('');

    // Quick Product Create State
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [newProductData, setNewProductData] = useState({ name: '', unit: 'qty', basePrice: '', imageUrl: '' });

    // Initialize store selection
    useEffect(() => {
        if (location.state?.storeId) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedStoreId(location.state.storeId);
        } else if (stores.length > 0 && !selectedStoreId) {
            setSelectedStoreId(stores[0].id);
        }
    }, [stores, selectedStoreId, location.state]);

    // Add Item to Cart
    const addToCart = (product) => {
        const existingItem = cart.find(item => item.productId === product.id);
        if (existingItem) {
            // Increment quantity? Or just highlight?
            // Let's increment by 1 step
            // Increment quantity? Or just highlight?
            // Let's increment by 1 step
            const step = product.unit === 'qty' ? 1 : 0.5;
            const newQuantity = parseFloat((existingItem.quantity + step).toFixed(2));
            updateCartItem(existingItem.itemId, 'quantity', newQuantity);
        } else {
            const newItem = {
                itemId: crypto.randomUUID(),
                productId: product.id,
                name: product.name,
                unit: product.unit,
                quantity: product.unit === 'qty' ? 1 : 1,
                price: product.basePrice,
                total: product.basePrice * (product.unit === 'qty' ? 1 : 1)
            };
            setCart([...cart, newItem]);
        }
    };

    const updateCartItem = (itemId, field, value) => {
        setCart(prev => prev.map(item => {
            if (item.itemId === itemId) {
                const updates = { ...item, [field]: value };
                // Recalculate total if quantity or price changes
                if (field === 'quantity' || field === 'price') {
                    updates.total = (parseFloat(updates.quantity) || 0) * (parseFloat(updates.price) || 0);
                }
                return updates;
            }
            return item;
        }));
    };

    const removeFromCart = (itemId) => {
        setCart(prev => prev.filter(item => item.itemId !== itemId));
    };

    const handleSaveSale = () => {
        if (!selectedStoreId) {
            alert("Please select a store");
            return;
        }
        if (cart.length === 0) {
            alert("Cart is empty");
            return;
        }

        const saleRecord = {
            storeId: selectedStoreId,
            date: selectedDate,
            items: cart,
            totalAmount: cart.reduce((sum, item) => sum + item.total, 0)
        };

        addSale(saleRecord);
        alert("Sales recorded successfully!");
        setCart([]); // Clear cart
        // Optional: navigate to dashboard or stay
    };

    // Product Creation Handler
    const handleCreateProduct = (e) => {
        e.preventDefault();
        const newProd = { ...newProductData, basePrice: parseFloat(newProductData.basePrice) };
        addProduct(newProd);
        setIsProductModalOpen(false);
        // Optionally add to cart immediately?
        // Let's just reset form
        setNewProductData({ name: '', unit: 'qty', basePrice: '', imageUrl: '' });
    };


    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const grandTotal = cart.reduce((sum, item) => sum + item.total, 0);

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-3 mb-4">
                    <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900">
                        &larr; Back
                    </button>
                    <h1 className="text-xl font-bold">New Sales Entry</h1>
                </div>

                <div className="flex gap-4 flex-wrap">
                    <div className="flex-1 min-w-[200px]">
                        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Store</label>
                        <div className="relative">
                            <StoreIcon size={16} className="absolute left-3 top-3 text-gray-400" />
                            <select
                                value={selectedStoreId}
                                onChange={(e) => setSelectedStoreId(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none appearance-none"
                            >
                                <option value="">Select Store</option>
                                {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="min-w-[150px]">
                        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Date</label>
                        <div className="relative">
                            <Calendar size={16} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                        </div>
                    </div>
                </div>
            </header>

            <main className="p-4 grid lg:grid-cols-3 gap-6">
                {/* Product Selection Column */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="flex gap-2">
                        <div className="relative flex-1">
                            <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                        </div>
                        <button
                            onClick={() => setIsProductModalOpen(true)}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg flex items-center justify-center transition-colors"
                            title="Create New Product"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 max-h-[40vh] lg:max-h-[70vh] overflow-y-auto pr-1">
                        {filteredProducts.map(product => (
                            <button
                                key={product.id}
                                onClick={() => addToCart(product)}
                                className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all text-left flex items-center gap-3 group"
                            >
                                <div className="w-10 h-10 bg-gray-100 rounded-lg shrink-0 overflow-hidden">
                                    {product.imageUrl ? <img src={product.imageUrl} className="w-full h-full object-cover" /> : null}
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-800 text-sm">{product.name}</div>
                                    <div className="text-gray-500 text-xs">₹{product.basePrice} / {product.unit}</div>
                                </div>
                                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-amber-500">
                                    <Plus size={18} />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cart Column */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[calc(100vh-220px)] lg:h-[calc(100vh-140px)]">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 rounded-t-2xl">
                        <h2 className="font-bold flex items-center gap-2">
                            <ShoppingCart size={20} className="text-amber-600" />
                            Current Sales List
                        </h2>
                        <span className="text-sm text-gray-500">{cart.length} items</span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {cart.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                <ShoppingCart size={48} className="mb-2 opacity-20" />
                                <p>No items added yet</p>
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.itemId} className="flex flex-wrap sm:flex-nowrap items-center gap-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
                                    <div className="flex-1 min-w-[150px]">
                                        <div className="font-semibold text-gray-800">{item.name}</div>
                                        <div className="text-xs text-gray-500">Unit: {item.unit}</div>
                                    </div>

                                    <div className="flex items-center gap-4 shrink-0">
                                        <div className="w-32">
                                            <label className="text-[10px] text-gray-400 uppercase font-bold pl-1">Quantity</label>
                                            <NumberInput
                                                value={item.quantity}
                                                onChange={(val) => updateCartItem(item.itemId, 'quantity', val)}
                                                step={item.unit === 'qty' ? 1 : 0.1}
                                                min={0.1}
                                            />
                                        </div>

                                        <div className="w-24 hidden sm:block">
                                            <label className="text-[10px] text-gray-400 uppercase font-bold pl-1">Price</label>
                                            <input
                                                type="number"
                                                value={item.price}
                                                onChange={(e) => updateCartItem(item.itemId, 'price', parseFloat(e.target.value))}
                                                className="w-full p-2 bg-white border border-gray-200 rounded-lg text-center text-sm outline-none focus:border-amber-500"
                                            />
                                        </div>

                                        <div className="w-24 text-right">
                                            <label className="text-[10px] text-gray-400 uppercase font-bold">Total</label>
                                            <div className="font-bold text-lg text-gray-800">
                                                ₹{item.total.toFixed(2)}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.itemId)}
                                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-gray-500 font-medium">Total Amount</span>
                            <span className="text-3xl font-bold text-amber-600">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <button
                            onClick={handleSaveSale}
                            className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
                        >
                            <Save size={24} />
                            Confirm & Save Sales
                        </button>
                    </div>
                </div>
            </main>

            {/* Quick Create Product Modal */}
            <Modal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                title="Create New Product"
            >
                <form onSubmit={handleCreateProduct} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                        <input
                            type="text"
                            required
                            value={newProductData.name}
                            onChange={e => setNewProductData({ ...newProductData, name: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                            <select
                                value={newProductData.unit}
                                onChange={e => setNewProductData({ ...newProductData, unit: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg outline-none bg-white"
                            >
                                <option value="qty">Qty</option>
                                <option value="kg">Kg</option>
                                <option value="g">Gram</option>
                                <option value="ltr">Liter</option>
                            </select>
                        </div>
                        <NumberInput
                            label="Base Price (₹)"
                            value={newProductData.basePrice}
                            onChange={(val) => setNewProductData({ ...newProductData, basePrice: val })}
                            step={newProductData.unit === 'qty' ? 1 : 0.5}
                            min={0}
                        />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={() => setIsProductModalOpen(false)} className="px-4 py-2 bg-gray-100 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-amber-500 text-white rounded-lg font-medium">Create</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
