
import React, {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

import api from '../api/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        () => localStorage.getItem('token')
    );

    const [loading, setLoading] = useState(true);

    // Restore existing login session
    useEffect(() => {
        const restoreSession = async () => {
            const savedToken = localStorage.getItem('token');

            if (!savedToken) {
                setUser(null);
                setToken(null);
                setLoading(false);
                return;
            }

            try {
                const response = await api.get('/auth/protected');

                setUser(response.data.user);
                setToken(savedToken);

            } catch (error) {
                localStorage.removeItem('token');
                setToken(null);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        restoreSession();
    }, []);

    // Login
    const login = async (email, password) => {
        const response = await api.post('/auth/signin', {
            email,
            password
        });

        const {
            token: newToken,
            user: loggedInUser
        } = response.data;

        localStorage.setItem('token', newToken);

        setToken(newToken);
        setUser(loggedInUser);

        return loggedInUser;
    };

    // Signup
    const signup = async (name, email, password) => {
        const response = await api.post('/auth/signup', {
            name,
            email,
            password
        });

        return response.data;
    };

    // Logout
    const logout = async () => {
        try {
            if (token) {
                await api.post('/auth/signout');
            }
        } catch (error) {
            console.error('Logout request failed:', error);
        } finally {
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                signup,
                logout,
                isAdmin: user?.role === 'admin'
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        );
    }

    return context;
};
