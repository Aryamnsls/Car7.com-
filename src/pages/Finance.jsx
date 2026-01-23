import React from 'react';
import { Home, Car, Calculator, CheckCircle } from 'lucide-react';

const Finance = () => {
    return (
        <div style={{ padding: '4rem 0', backgroundColor: 'var(--bg-dark)', minHeight: '100vh' }}>
            <div className="container">
                <h2 className="section-title">Finance & Insurance</h2>

                {/* Hero Banner for Finance */}
                <div style={{
                    backgroundColor: 'var(--bg-card)',
                    padding: '3rem',
                    borderRadius: '1rem',
                    marginBottom: '3rem',
                    textAlign: 'center',
                    border: '1px solid #333'
                }}>
                    <h1 style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '1rem', fontWeight: '900' }}>FINANCE HI FINANCE</h1>
                    <p style={{ fontSize: '1.5rem', color: 'white' }}>We make your dream car affordable.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Car Finance */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(255,0,0,0.1)', borderRadius: '0.5rem' }}>
                                <Car className="text-primary" size={32} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem' }}>Car Finance</h3>
                        </div>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#9CA3AF' }}>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Low Interest Rates</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Up to 100% Funding</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Minimal Documentation</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Fast Approval (24 Hours)</li>
                        </ul>
                    </div>

                    {/* Home Finance */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '1rem', backgroundColor: 'rgba(255,0,0,0.1)', borderRadius: '0.5rem' }}>
                                <Home className="text-primary" size={32} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem' }}>Home Finance</h3>
                        </div>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#9CA3AF' }}>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Loans for New Home</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Renovation Loans</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Balance Transfer Facility</li>
                            <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle size={20} className="text-primary" /> Extended Tenure Options</li>
                        </ul>
                    </div>

                    {/* EMI Calculator Mock */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', gridColumn: '1 / -1' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Calculator className="text-primary" size={24} />
                            <h3 style={{ fontSize: '1.5rem' }}>EMI Calculator</h3>
                        </div>
                        <p style={{ marginBottom: '1rem', color: '#9CA3AF' }}>Calculate your estimated car loan EMI.</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <input type="number" placeholder="Loan Amount (₹)" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: '#111827', border: '1px solid #374151', color: 'white' }} />
                            <input type="number" placeholder="Interest Rate (%)" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: '#111827', border: '1px solid #374151', color: 'white' }} />
                            <input type="number" placeholder="Tenure (Years)" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: '#111827', border: '1px solid #374151', color: 'white' }} />
                            <button className="btn btn-primary">Calculate</button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Finance;
