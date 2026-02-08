
import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import Modal from '../components/common/Modal';
import { Store, Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Stores() {
    const { stores, addStore, updateStore, deleteStore } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStore, setEditingStore] = useState(null);
    const navigate = useNavigate();

    // Form State
    const [formData, setFormData] = useState({ name: '', location: '', imageUrl: '' });

    const handleOpenModal = (store = null) => {
        if (store) {
            setEditingStore(store);
            setFormData({ name: store.name, location: store.location, imageUrl: store.imageUrl || '' });
        } else {
            setEditingStore(null);
            setFormData({ name: '', location: '', imageUrl: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingStore) {
            updateStore(editingStore.id, formData);
        } else {
            addStore(formData);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this store?')) {
            deleteStore(id);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center gap-3">
                <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900">
                    &larr; Back
                </button>
                <h1 className="text-xl font-bold flex-1">Manage Stores</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-amber-500 text-white p-2 rounded-full shadow-lg hover:bg-amber-600 transition-colors"
                >
                    <Plus size={24} />
                </button>
            </header>

            <main className="p-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stores.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-400">
                        <Store size={48} className="mx-auto mb-2 opacity-20" />
                        <p>No stores added yet.</p>
                        <button onClick={() => handleOpenModal()} className="text-amber-600 font-medium mt-2">Add your first store</button>
                    </div>
                )}

                {stores.map(store => (
                    <div key={store.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                        <div className="h-32 bg-gray-200 relative">
                            {store.imageUrl ? (
                                <img src={store.imageUrl} alt={store.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-300">
                                    <Store size={48} />
                                </div>
                            )}
                            <div className="absolute top-2 right-2 flex gap-2">
                                <button
                                    onClick={() => navigate('/sales/new', { state: { storeId: store.id } })}
                                    className="p-1.5 bg-amber-500 rounded-full text-white hover:bg-amber-600 shadow-sm"
                                    title="New Sale"
                                >
                                    <Plus size={16} />
                                </button>
                                <button
                                    onClick={() => handleOpenModal(store)}
                                    className="p-1.5 bg-white/90 backdrop-blur rounded-full text-gray-700 hover:text-amber-600 shadow-sm"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => handleDelete(store.id)}
                                    className="p-1.5 bg-white/90 backdrop-blur rounded-full text-gray-700 hover:text-red-500 shadow-sm"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4">
                            <h3 className="font-bold text-lg text-gray-800">{store.name}</h3>
                            {store.location && (
                                <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                                    <MapPin size={14} />
                                    <span>{store.location}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </main>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingStore ? 'Edit Store' : 'Add New Store'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            placeholder="e.g. Downtown Bakery"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Location (Optional)</label>
                        <input
                            type="text"
                            value={formData.location}
                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                            placeholder="e.g. Main Street"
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
                        <p className="text-xs text-gray-400 mt-1">Leave blank for default icon</p>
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
                            {editingStore ? 'Update Store' : 'Create Store'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
