
import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import Modal from '../components/common/Modal';
import NumberInput from '../components/common/NumberInput';
import { Package, Plus, Edit2, Trash2, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Products() {
    const { products, addProduct, updateProduct, deleteProduct } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const navigate = useNavigate();

    // Form State
    const [formData, setFormData] = useState({ name: '', unit: 'qty', basePrice: '', imageUrl: '' });

    const handleOpenModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData({
                name: product.name,
                unit: product.unit,
                basePrice: product.basePrice,
                imageUrl: product.imageUrl || ''
            });
        } else {
            setEditingProduct(null);
            setFormData({ name: '', unit: 'qty', basePrice: '', imageUrl: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingProduct) {
            updateProduct(editingProduct.id, { ...formData, basePrice: parseFloat(formData.basePrice) });
        } else {
            addProduct({ ...formData, basePrice: parseFloat(formData.basePrice) });
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            deleteProduct(id);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center gap-3">
                <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900">
                    &larr; Back
                </button>
                <h1 className="text-xl font-bold flex-1">Manage Products</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-amber-500 text-white p-2 rounded-full shadow-lg hover:bg-amber-600 transition-colors"
                >
                    <Plus size={24} />
                </button>
            </header>

            <main className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-400">
                        <Package size={48} className="mx-auto mb-2 opacity-20" />
                        <p>No products added yet.</p>
                        <button onClick={() => handleOpenModal()} className="text-amber-600 font-medium mt-2">Create your first product</button>
                    </div>
                )}

                {products.map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-row h-24">
                        <div className="w-24 bg-gray-200 relative shrink-0">
                            {product.imageUrl ? (
                                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-purple-50 text-purple-200">
                                    <Package size={32} />
                                </div>
                            )}
                        </div>

                        <div className="p-3 flex-1 flex flex-col justify-between">
                            <div>
                                <h3 className="font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                                <div className="flex items-center gap-1 text-gray-500 text-sm mt-0.5">
                                    <Tag size={12} />
                                    <span>₹{product.basePrice} / {product.unit}</span>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2">
                                <button
                                    onClick={() => handleOpenModal(product)}
                                    className="p-1.5 bg-gray-100 rounded-lg text-gray-700 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => handleDelete(product.id)}
                                    className="p-1.5 bg-gray-100 rounded-lg text-gray-700 hover:text-red-500 hover:bg-red-50 transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </main>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingProduct ? 'Edit Product' : 'Add New Product'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            placeholder="e.g. Black Forest Cake"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                            <select
                                value={formData.unit}
                                onChange={e => setFormData({ ...formData, unit: e.target.value })}
                                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none bg-white"
                            >
                                <option value="qty">Quantity (qty)</option>
                                <option value="kg">Kilogram (kg)</option>
                                <option value="g">Gram (g)</option>
                                <option value="ltr">Liter (ltr)</option>
                            </select>
                        </div>

                        <NumberInput
                            label={`Base Price (₹) ${formData.unit === 'qty' ? 'per Item' : `per ${formData.unit}`}`}
                            value={formData.basePrice}
                            onChange={(val) => setFormData({ ...formData, basePrice: val })}
                            step={formData.unit === 'qty' ? 1 : 0.5}
                            min={0}
                            placeholder="0.00"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
                        <input
                            type="url"
                            value={formData.imageUrl}
                            onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 font-medium"
                        >
                            {editingProduct ? 'Update Product' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
