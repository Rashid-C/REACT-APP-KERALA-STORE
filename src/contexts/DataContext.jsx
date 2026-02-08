import { createContext, useContext, useState, useEffect } from 'react';
// Since I didn't install uuid, I'll use a simple helper or Date.now() + random.

const DataContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};

export const DataProvider = ({ children }) => {
    const [stores, setStores] = useState([]);
    const [products, setProducts] = useState([]);
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load data on mount
    useEffect(() => {
        const loadData = () => {
            try {
                const storedStores = localStorage.getItem('bakery_stores');
                const storedProducts = localStorage.getItem('bakery_products');
                const storedSales = localStorage.getItem('bakery_sales');

                if (storedStores) setStores(JSON.parse(storedStores));
                if (storedProducts) setProducts(JSON.parse(storedProducts));
                if (storedSales) setSales(JSON.parse(storedSales));
            } catch (error) {
                console.error("Failed to load data", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    // Save data on changes
    useEffect(() => {
        if (!loading) {
            localStorage.setItem('bakery_stores', JSON.stringify(stores));
        }
    }, [stores, loading]);

    useEffect(() => {
        if (!loading) {
            localStorage.setItem('bakery_products', JSON.stringify(products));
        }
    }, [products, loading]);

    useEffect(() => {
        if (!loading) {
            localStorage.setItem('bakery_sales', JSON.stringify(sales));
        }
    }, [sales, loading]);

    // Actions
    const addStore = (store) => {
        setStores(prev => [...prev, { ...store, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
    };

    const updateStore = (id, updates) => {
        setStores(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    };

    const deleteStore = (id) => {
        setStores(prev => prev.filter(s => s.id !== id));
    };

    const addProduct = (product) => {
        // Product: { name, unit: 'kg'|'g'|'qty', basePrice, imageUrl }
        setProducts(prev => [...prev, { ...product, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
    };

    const updateProduct = (id, updates) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    };

    const deleteProduct = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const addSale = (sale) => {
        // Sale: { storeId, items: [], totalAmount, date }
        setSales(prev => [...prev, { ...sale, id: crypto.randomUUID(), createdAt: new Date().toISOString() }]);
    };

    return (
        <DataContext.Provider value={{
            stores, addStore, updateStore, deleteStore,
            products, addProduct, updateProduct, deleteProduct,
            sales, addSale,
            loading
        }}>
            {children}
        </DataContext.Provider>
    );
};
