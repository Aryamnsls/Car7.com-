import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import Finance from './pages/Finance';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';

import PrivateRoute from './components/PrivateRoute';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--secondary)' }}>
                    <Navbar />
                    <main style={{ flex: 1 }}>
                        <Routes>
                            <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
                            <Route path="/inventory" element={<PrivateRoute><Inventory /></PrivateRoute>} />
                            <Route path="/finance" element={<PrivateRoute><Finance /></PrivateRoute>} />
                            <Route path="/contact" element={<PrivateRoute><Contact /></PrivateRoute>} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                        </Routes>
                    </main>

                    <footer style={{ backgroundColor: 'black', padding: '2rem 0', textAlign: 'center', color: '#6B7280', borderTop: '1px solid #333' }}>
                        <div className="container">
                            <p>&copy; {new Date().getFullYear()} Car7.com. All rights reserved.</p>
                            <p style={{ marginTop: '0.5rem' }}>Meerut - Delhi Road, Modinager, Ghaziabad</p>
                        </div>
                    </footer>

                    <Chatbot />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
