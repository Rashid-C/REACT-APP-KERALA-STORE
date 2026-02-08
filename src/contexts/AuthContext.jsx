import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if previously logged in (optional, session persistence)
        // For high security, maybe require pin every refresh?
        // User asked for "enter user into the app with password 12345".
        // Let's persist session to sessionStorage so refresh doesn't logout immediately,
        // but browser close does.
        const sessionAuth = sessionStorage.getItem('bakery_auth');
        if (sessionAuth === 'true') {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const login = (pin) => {
        if (pin === '12345') {
            sessionStorage.setItem('bakery_auth', 'true');
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };

    const logout = () => {
        sessionStorage.removeItem('bakery_auth');
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
