import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { LogOut, Store, ShoppingBag, TrendingUp, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

export default function Dashboard() {
    const { logout } = useAuth();
    const { stores, sales } = useData();
    const navigate = useNavigate();

    // Basic stats
    const totalStores = stores.length;
    // Calculate today's sales
    const today = format(new Date(), 'yyyy-MM-dd');
    const todaySales = sales
        .filter(s => s.date.startsWith(today))
        .reduce((sum, s) => sum + (s.totalAmount || 0), 0);

    return (
        <div className="min-h-screen bg-neutral-50 pb-20">
            {/* Header */}
            <header className="bg-neutral-900 text-white p-6 rounded-b-[2rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10 flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold">Dashboard</h1>
                        <p className="text-neutral-400 text-sm">Welcome Back, Admin</p>
                    </div>
                    <button
                        onClick={logout}
                        className="p-2 bg-neutral-800 rounded-full text-neutral-400 hover:text-white hover:bg-red-500/20 transition-colors"
                    >
                        <LogOut size={20} />
                    </button>
                </div>

                {/* Hero Stats */}
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 shadow-lg text-white">
                    <div className="flex items-center gap-3 mb-2 opacity-90">
                        <TrendingUp size={20} />
                        <span className="text-sm font-medium uppercase tracking-wide">Today's Sales</span>
                    </div>
                    <div className="text-4xl font-bold mb-1">
                        ₹{todaySales.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                    <div className="text-white/70 text-sm">
                        Across {totalStores} active stores
                    </div>
                </div>
            </header>

            {/* Quick Actions Grid */}
            <main className="p-6 -mt-4 relative z-10">
                <h2 className="text-lg font-bold text-neutral-800 mb-4 px-2">Quick Actions</h2>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => navigate('/stores')}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
                    >
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                            <Store size={24} />
                        </div>
                        <span className="font-semibold text-neutral-700">Manage Stores</span>
                    </button>

                    <button
                        onClick={() => navigate('/products')}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform"
                    >
                        <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="font-semibold text-neutral-700">Products</span>
                    </button>

                    <button
                        onClick={() => navigate('/sales/new')}
                        className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-row items-center justify-between gap-3 active:scale-95 transition-transform"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                                <Plus size={24} />
                            </div>
                            <div className="text-left">
                                <span className="font-semibold text-neutral-700 block">New Sale Entry</span>
                                <span className="text-xs text-neutral-500">Record daily sales</span>
                            </div>
                        </div>
                        <TrendingUp size={20} className="text-neutral-300" />
                    </button>

                    <button
                        onClick={() => navigate('/reports')}
                        className="col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-row items-center justify-between gap-3 active:scale-95 transition-transform"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-600">
                                <TrendingUp size={24} />
                            </div>
                            <div className="text-left">
                                <span className="font-semibold text-neutral-700 block">Sales Reports</span>
                                <span className="text-xs text-neutral-500">View history & export CSV</span>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Recent Activity Section could go here */}
            </main>
        </div>
    );
}
