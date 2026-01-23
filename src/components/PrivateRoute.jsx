import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
    const { currentUser } = useAuth();

    // If not authenticated, redirect to signup as requested
    if (!currentUser) {
        return <Navigate to="/signup" />;
    }

    // If authenticated, render the protected component
    return children;
};

export default PrivateRoute;
