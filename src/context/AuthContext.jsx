import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('car7_user');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = (name, email, password) => {
        // Check if user already exists (mock check)
        const users = JSON.parse(localStorage.getItem('car7_users') || '[]');
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'User already exists' };
        }

        const newUser = { id: Date.now(), name, email, password };
        users.push(newUser);
        localStorage.setItem('car7_users', JSON.stringify(users));

        // Auto login after signup
        login(email, password);
        return { success: true };
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('car7_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const userSession = { ...user };
            delete userSession.password; // Don't store password in session
            localStorage.setItem('car7_user', JSON.stringify(userSession));
            setCurrentUser(userSession);
            return { success: true };
        } else {
            return { success: false, error: 'Invalid email or password' };
        }
    };

    const logout = () => {
        localStorage.removeItem('car7_user');
        setCurrentUser(null);
    };

    const googleSignIn = () => {
        // Mock Google Sign In
        const mockGoogleUser = {
            id: 'google_' + Date.now(),
            name: 'Google User',
            email: 'user@gmail.com',
            isGoogle: true
        };
        localStorage.setItem('car7_user', JSON.stringify(mockGoogleUser));
        setCurrentUser(mockGoogleUser);
        return { success: true };
    };

    const value = {
        currentUser,
        signup,
        login,
        logout,
        googleSignIn
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
