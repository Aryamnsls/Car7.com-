import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Banknote, CarFront } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero" style={{
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: 'white',
                padding: '0 1rem'
            }}>
                <div style={{ maxWidth: '800px' }}>
                    <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1rem', lineHeight: 1.1 }}>
                        <span className="text-primary">SALE</span> & <span className="text-primary">PURCHASE</span>
                    </h1>
                    <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--accent)' }}>
                        NEW CAR, OLD CAR
                    </h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Your one-stop destination for buying, selling, finance, and insurance.
                        Modinagar's most trusted dealer.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/inventory" className="btn btn-primary">Browse Cars</Link>
                        <Link to="/contact" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>Contact Us</Link>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-dark)' }}>
                <div className="container">
                    <h2 className="section-title">Our Services</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                        {/* Service 1 */}
                        <div className="card" style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}><Banknote size={48} /></div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Finance</h3>
                            <p style={{ color: '#9CA3AF' }}>Fast and easy finance options for both new and used cars. Also providing home loans.</p>
                        </div>

                        {/* Service 2 */}
                        <div className="card" style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}><ShieldCheck size={48} /></div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Insurance</h3>
                            <p style={{ color: '#9CA3AF' }}>Comprehensive insurance plans to keep your vehicle protected on the road.</p>
                        </div>

                        {/* Service 3 */}
                        <div className="card" style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem' }}><CarFront size={48} /></div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Buy & Sell</h3>
                            <p style={{ color: '#9CA3AF' }}>Best prices for your old car and great deals on new purchases.</p>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
