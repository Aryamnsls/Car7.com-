import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Phone, Car, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { currentUser, logout } = useAuth();

    return (
        <nav className="navbar" style={{ backgroundColor: 'var(--bg-dark)', padding: '1rem 0', position: 'sticky', top: 0, zIndex: 1000, borderBottom: '1px solid #333' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Car size={32} color="var(--primary)" />
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                        Car<span className="text-primary">7</span>.com
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center', '@media (max-width: 768px)': { display: 'none' } }}>
                    {currentUser && (
                        <>
                            <Link to="/" className="nav-link">Home</Link>
                            <Link to="/inventory" className="nav-link">Inventory</Link>
                            <Link to="/finance" className="nav-link">Finance & Insurance</Link>
                            <Link to="/contact" className="nav-link">Contact</Link>
                        </>
                    )}
                    {currentUser ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: 'white', fontWeight: '500' }}>Hi, {currentUser.name?.split(' ')[0]}</span>
                            <button onClick={logout} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                <LogOut size={20} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <User size={18} /> Login
                        </Link>
                    )}
                    <a href="tel:9897010337" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Phone size={18} />
                        Call Now
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ background: 'none', border: 'none', color: 'white', display: 'none' }}
                    className="mobile-toggle"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{ backgroundColor: 'var(--bg-card)', padding: '1rem', position: 'absolute', top: '100%', left: 0, right: 0 }}>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {currentUser && (
                            <>
                                <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
                                <li><Link to="/inventory" onClick={() => setIsOpen(false)}>Inventory</Link></li>
                                <li><Link to="/finance" onClick={() => setIsOpen(false)}>Finance & Insurance</Link></li>
                                <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
                            </>
                        )}
                        {currentUser ? (
                            <li>
                                <button onClick={() => { logout(); setIsOpen(false); }} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '1rem', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <LogOut size={18} /> Logout ({currentUser.name?.split(' ')[0]})
                                </button>
                            </li>
                        ) : (
                            <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
                        )}
                        <li>
                            <a href="tel:9897010337" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                <Phone size={18} />
                                Call Now
                            </a>
                        </li>
                    </ul>
                </div>
            )}

            <style>{`
        .nav-link {
          color: var(--text-light);
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; cursor: pointer; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
