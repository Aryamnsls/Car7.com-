import React from 'react';
import { Phone, MapPin, Building } from 'lucide-react';

const Contact = () => {
    return (
        <div style={{ padding: '4rem 0', backgroundColor: 'var(--bg-dark)', minHeight: '80vh' }}>
            <div className="container">
                <h2 className="section-title">Contact Us</h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

                    {/* Info Side */}
                    <div style={{ color: 'white' }}>
                        <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Visit Our Showroom</h3>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                            <MapPin className="text-primary" size={24} />
                            <div>
                                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Address</h4>
                                <p style={{ color: '#9CA3AF' }}>
                                    E-2, 3rd Floor Mahesh Marg<br />
                                    Meerut - Delhi Road<br />
                                    Modinager, Ghaziabad
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                            <Phone className="text-primary" size={24} />
                            <div>
                                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Phone Numbers</h4>
                                <p style={{ color: '#9CA3AF', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <a href="tel:852774048" style={{ color: 'inherit' }}>+91 85277-4048</a>
                                    <a href="tel:9897010337" style={{ color: 'inherit' }}>+91 98970-10337</a>
                                    <a href="tel:8860083881" style={{ color: 'inherit' }}>+91 88600-83881</a>
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                            <Building className="text-primary" size={24} />
                            <div>
                                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Services</h4>
                                <p style={{ color: '#9CA3AF' }}>
                                    Car Finance, Home Finance, Insurance, New & Old Car Sales
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Send Message</h3>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
                                <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #374151', backgroundColor: '#111827', color: 'white' }} placeholder="Your Name" />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Phone</label>
                                <input type="tel" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #374151', backgroundColor: '#111827', color: 'white' }} placeholder="Your Phone Number" />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Message</label>
                                <textarea rows="4" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #374151', backgroundColor: '#111827', color: 'white' }} placeholder="I am interested in..."></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
