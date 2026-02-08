import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ChefHat, Delete } from 'lucide-react';

export default function Login() {
    const [pin, setPin] = useState('');
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleNumberClick = (num) => {
        if (pin.length < 5) {
            const newPin = pin + num;
            setPin(newPin);
            setError(false);

            if (newPin.length === 5) {
                handleLogin(newPin);
            }
        }
    };

    const handleLogin = (enteredPin) => {
        if (login(enteredPin)) {
            navigate('/');
        } else {
            setError(true);
            setTimeout(() => {
                setPin('');
                setError(false);
            }, 500);
        }
    };

    const handleDelete = () => {
        setPin(prev => prev.slice(0, -1));
        setError(false);
    };

    const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'del'];

    return (
        <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-neutral-800 rounded-2xl shadow-2xl overflow-hidden border border-neutral-700">
                <div className="p-8 flex flex-col items-center">
                    <div className="bg-amber-500/20 p-4 rounded-full mb-6 relative">
                        <ChefHat className="w-12 h-12 text-amber-500" />
                        <div className="absolute -bottom-1 -right-1 bg-neutral-900 rounded-full p-1">
                            <Lock className="w-4 h-4 text-neutral-400" />
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-neutral-400 mb-8 text-center">Enter your PIN to access the Enterprise Bakery System</p>

                    {/* PIN Dots */}
                    <div className="flex gap-4 mb-8 h-8 justify-center">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={false}
                                animate={{
                                    scale: pin.length > i ? 1.2 : 1,
                                    backgroundColor: error ? '#ef4444' : pin.length > i ? '#f59e0b' : '#404040'
                                }}
                                className={`w-4 h-4 rounded-full transition-colors duration-200`}
                            />
                        ))}
                    </div>

                    {/* Keypad */}
                    <div className="grid grid-cols-3 gap-4 w-full max-w-[280px]">
                        {keys.map((key) => {
                            if (key === '') return <div key="empty-space" />;

                            if (key === 'del') return (
                                <motion.button
                                    key="del"
                                    whileTap={{ scale: 0.9 }}
                                    onClick={handleDelete}
                                    className="h-16 rounded-xl flex items-center justify-center text-neutral-400 hover:bg-neutral-700/50 transition-colors"
                                >
                                    <Delete className="w-6 h-6" />
                                </motion.button>
                            );

                            return (
                                <motion.button
                                    key={key}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => handleNumberClick(key)}
                                    className="h-16 bg-neutral-700/50 rounded-xl text-2xl font-medium text-white hover:bg-neutral-700 transition-colors border border-white/5 active:border-amber-500/50"
                                >
                                    {key}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                <div className="bg-neutral-950 p-4 text-center">
                    <p className="text-xs text-neutral-600 uppercase tracking-widest font-semibold">
                        Secure Local Sales System
                    </p>
                </div>
            </div>
        </div>
    );
}
