
import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Stores from '../pages/Stores';
import Products from '../pages/Products';
import SalesEntry from '../pages/SalesEntry';
import Reports from '../pages/Reports';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route path="/" element={
                <ProtectedRoute>
                    <Dashboard />
                </ProtectedRoute>
            } />

            <Route path="/stores" element={
                <ProtectedRoute>
                    <Stores />
                </ProtectedRoute>
            } />

            <Route path="/products" element={
                <ProtectedRoute>
                    <Products />
                </ProtectedRoute>
            } />

            <Route path="/sales/new" element={
                <ProtectedRoute>
                    <SalesEntry />
                </ProtectedRoute>
            } />

            <Route path="/reports" element={
                <ProtectedRoute>
                    <Reports />
                </ProtectedRoute>
            } />
        </Routes>
    );
};

export default AppRoutes;
