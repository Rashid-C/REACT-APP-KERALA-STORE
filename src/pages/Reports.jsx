
import { useState, useMemo } from 'react';
import { useData } from '../contexts/DataContext';
import { format, parseISO } from 'date-fns';
import { Download, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function Reports() {
    const { sales, stores } = useData();
    const navigate = useNavigate();

    const [filterType, setFilterType] = useState('daily'); // daily, monthly, yearly
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [selectedMonth, setSelectedMonth] = useState(format(new Date(), 'yyyy-MM'));
    const [selectedYear, setSelectedYear] = useState(format(new Date(), 'yyyy'));
    const [selectedStoreId, setSelectedStoreId] = useState('all');

    const [expandedSaleId, setExpandedSaleId] = useState(null);

    const filteredSales = useMemo(() => {
        return sales.filter(sale => {
            // Store Filter
            if (selectedStoreId !== 'all' && sale.storeId !== selectedStoreId) return false;

            // Date Filter
            // const saleDate = parseISO(sale.date);

            if (filterType === 'daily') {
                return sale.date === selectedDate;
            } else if (filterType === 'monthly') {
                return sale.date.startsWith(selectedMonth);
            } else if (filterType === 'yearly') {
                return sale.date.startsWith(selectedYear);
            }
            return true;
        }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // Newest first
    }, [sales, selectedStoreId, filterType, selectedDate, selectedMonth, selectedYear]);

    const totalSales = filteredSales.reduce((sum, sale) => sum + sale.totalAmount, 0);

    const generatePDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(20);
        doc.text('Sales Report', 14, 22);

        doc.setFontSize(11);
        doc.setTextColor(100);
        let periodText = '';
        if (filterType === 'daily') periodText = `Date: ${format(parseISO(selectedDate), 'dd MMM yyyy')}`;
        else if (filterType === 'monthly') periodText = `Month: ${format(parseISO(`${selectedMonth}-01`), 'MMMM yyyy')}`;
        else periodText = `Year: ${selectedYear}`;

        doc.text(periodText, 14, 30);

        const storeName = selectedStoreId === 'all' ? 'All Stores' : (stores.find(s => s.id === selectedStoreId)?.name || 'Unknown Store');
        doc.text(`Store: ${storeName}`, 14, 36);

        // Summary
        doc.setFillColor(245, 158, 11); // Amber-500
        doc.rect(14, 42, 182, 24, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(12);
        doc.text('Total Sales', 20, 52);
        doc.setFontSize(18);
        doc.font = 'helvetica';
        doc.fontType = 'bold';
        doc.text(`Rs. ${totalSales.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 20, 62);

        // Table
        const tableColumn = ["#", "Date", "Store", "Items Summary", "Amount"];
        const tableRows = [];

        filteredSales.forEach((sale, index) => {
            const saleDate = format(parseISO(sale.date), 'dd/MM/yyyy');
            const saleStore = stores.find(s => s.id === sale.storeId)?.name || 'Unknown';
            const itemsSummary = sale.items.map(i => `${i.quantity}${i.unit} ${i.name}`).join(', ');
            const saleAmount = `Rs. ${sale.totalAmount.toFixed(2)}`;
            tableRows.push([index + 1, saleDate, saleStore, itemsSummary, saleAmount]);
        });

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 75,
            theme: 'grid',
            headStyles: { fillColor: [66, 66, 66] },
            columnStyles: {
                0: { cellWidth: 10 },
                1: { cellWidth: 25 },
                2: { cellWidth: 30 },
                3: { cellWidth: 'auto' }, // Items Summary
                4: { cellWidth: 30, halign: 'right' }
            },
            styles: { fontSize: 10, cellPadding: 3 }
        });

        doc.save(`sales_report_${filterType}_${new Date().toISOString().slice(0, 10)}.pdf`);
    };

    const handleExport = () => {
        generatePDF();
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center gap-3">
                <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900">
                    &larr; Back
                </button>
                <h1 className="text-xl font-bold flex-1">Sales Reports</h1>
                <button
                    onClick={handleExport}
                    className="text-amber-600 bg-amber-50 p-2 rounded-lg hover:bg-amber-100 transition-colors flex items-center gap-2 text-sm font-medium"
                >
                    <Download size={18} />
                    <span className="hidden sm:inline">Export PDF</span>
                </button>
            </header>

            <main className="p-4 space-y-4">
                {/* Filters */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Filter Type</label>
                        <div className="flex bg-gray-100 p-1 rounded-lg">
                            {['daily', 'monthly', 'yearly'].map(type => (
                                <button
                                    key={type}
                                    onClick={() => setFilterType(type)}
                                    className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${filterType === type ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1">
                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Date Range</label>
                        <div className="relative">
                            {filterType === 'daily' && (
                                <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-amber-500" />
                            )}
                            {filterType === 'monthly' && (
                                <input type="month" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-amber-500" />
                            )}
                            {filterType === 'yearly' && (
                                <select value={selectedYear} onChange={e => setSelectedYear(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-amber-500">
                                    {[2024, 2025, 2026, 2027].map(y => <option key={y} value={y}>{y}</option>)}
                                </select>
                            )}
                        </div>
                    </div>

                    <div className="flex-1">
                        <label className="text-xs font-bold text-gray-400 uppercase block mb-1">Store</label>
                        <select
                            value={selectedStoreId}
                            onChange={e => setSelectedStoreId(e.target.value)}
                            className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-amber-500"
                        >
                            <option value="all">All Stores</option>
                            {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>
                </div>

                {/* Summary Card */}
                <div className="bg-gradient-to-r from-neutral-800 to-neutral-900 rounded-xl p-6 text-white shadow-lg">
                    <div className="text-neutral-400 text-sm font-medium mb-1">Total Sales Period</div>
                    <div className="text-3xl font-bold">₹{totalSales.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    <div className="text-neutral-500 text-sm mt-2">{filteredSales.length} transaction(s) found</div>
                </div>

                {/* Sales List */}
                <div className="space-y-3">
                    {filteredSales.length === 0 ? (
                        <div className="text-center py-10 text-gray-400 bg-white rounded-xl border border-gray-100 border-dashed">
                            <Filter size={32} className="mx-auto mb-2 opacity-20" />
                            <p>No sales records found for this period.</p>
                        </div>
                    ) : (
                        filteredSales.map(sale => {
                            const store = stores.find(s => s.id === sale.storeId);
                            const isExpanded = expandedSaleId === sale.id;

                            return (
                                <div key={sale.id} className="bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
                                    <div
                                        className="p-4 flex items-center justify-between cursor-pointer"
                                        onClick={() => setExpandedSaleId(isExpanded ? null : sale.id)}
                                    >
                                        <div>
                                            <div className="font-bold text-gray-800">{store?.name || 'Unknown Store'}</div>
                                            <div className="text-xs text-gray-500">{format(parseISO(sale.date), 'dd MMM yyyy')} &bull; {sale.items.length} items</div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-lg text-amber-600">₹{sale.totalAmount.toFixed(2)}</span>
                                            {isExpanded ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                                        </div>
                                    </div>

                                    {isExpanded && (
                                        <div className="bg-gray-50 border-t border-gray-100 p-4 animate-in slide-in-from-top-2 duration-200">
                                            <table className="w-full text-sm">
                                                <thead>
                                                    <tr className="text-left text-gray-500 border-b border-gray-200">
                                                        <th className="pb-2 font-medium w-8">#</th>
                                                        <th className="pb-2 font-medium">Item</th>
                                                        <th className="pb-2 font-medium text-right">Qty</th>
                                                        <th className="pb-2 font-medium text-right">Price</th>
                                                        <th className="pb-2 font-medium text-right">Total</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {sale.items.map((item, idx) => (
                                                        <tr key={idx} className="border-b border-gray-100 last:border-0">
                                                            <td className="py-2 text-gray-400 text-xs">{idx + 1}</td>
                                                            <td className="py-2 text-gray-800">{item.name}</td>
                                                            <td className="py-2 text-right text-gray-600">{item.quantity}{item.unit}</td>
                                                            <td className="py-2 text-right text-gray-600">₹{item.price}</td>
                                                            <td className="py-2 text-right font-medium text-gray-900">₹{item.total.toFixed(2)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </main>
        </div>
    );
}
