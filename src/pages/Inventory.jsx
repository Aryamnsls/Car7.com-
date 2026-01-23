import React, { useState } from 'react';
import { Fuel, Gauge, Calendar, Zap, X, MapPin, Info } from 'lucide-react';

const mockCars = [
    // Indian Brands - Used
    { id: 101, brand: "Tata", name: "Tata Nexon", year: 2022, price: "8.5 Lakh", image: "https://imgd.aeplcdn.com/1056x594/n/cw/ec/141867/nexon-facelift-exterior-right-front-three-quarter-69.jpeg?isig=0&q=80&wm=1", type: "Used", mileage: "17.5 kmpl", fuel: "Petrol", transmission: "Manual", description: "5-star rated safety compact SUV with premium interiors and high ground clearance." },
    { id: 102, brand: "Mahindra", name: "Mahindra Thar", year: 2021, price: "13.8 Lakh", image: "https://img.autocarindia.com/ExtraImages/20200816011251_2020-Mahindra-Thar-off-road-action-1.jpg?w=728&q=75", type: "Used", mileage: "15.2 kmpl", fuel: "Diesel", transmission: "Automatic", description: "The ultimate off-road machine covering all terrains with style and power." },
    { id: 103, brand: "Maruti", name: "Maruti Swift", year: 2020, price: "5.8 Lakh", image: "https://www.varunmaruti.com/uploads/products/colors/new-swift-pearl-arctic-white.png", type: "Used", mileage: "23.2 kmpl", fuel: "Petrol", transmission: "Manual", description: "India's favorite hatchback, known for sporty driving, reliability and low maintenance." },
    { id: 104, brand: "Tata", name: "Tata Safari", year: 2023, price: "21.0 Lakh", image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/138895/safari-exterior-right-front-three-quarter-40.png?isig=0&q=80", type: "Used", mileage: "16.1 kmpl", fuel: "Diesel", transmission: "Automatic", description: "Legendary 7-seater SUV with plush comfort, captain seats and powerful performance." },
    { id: 105, brand: "Mahindra", name: "Mahindra XUV700", year: 2022, price: "24.5 Lakh", image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/205104/xuv-7xo-exterior-right-front-three-quarter-3.jpeg?isig=0&q=80", type: "Used", mileage: "12.5 kmpl", fuel: "Petrol", transmission: "Automatic", description: "Tech-loaded SUV with ADAS level 2 functions, panoramic sunroof and dual HD screens." },

    // Other / New
    { id: 201, brand: "Hyundai", name: "Hyundai Creta", year: 2024, price: "15.5 Lakh", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/106815/creta-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", type: "New", mileage: "17.0 kmpl", fuel: "Petrol", transmission: "CVT", description: "The ultimate SUV with futuristic design, panoramic sunroof and connected features." },
    { id: 202, brand: "Toyota", name: "Toyota Fortuner", year: 2021, price: "35.0 Lakh", image: "https://imagecdnsa.zigwheels.ae/large/gallery/exterior/40/424/toyota-fortuner-front-angle-low-view-609840.jpg", type: "Used", mileage: "10.0 kmpl", fuel: "Diesel", transmission: "4x4 Manual", description: "Unstoppable luxury SUV built for domination on and off the road." },
    { id: 203, brand: "Tata", name: "Tata Punch", year: 2024, price: "9.2 Lakh", image: "https://imgd.aeplcdn.com/642x361/n/cw/ec/105861/left-front-three-quarter0.jpeg?isig=0&q=80", type: "New", mileage: "18.9 kmpl", fuel: "Petrol", transmission: "AMT", description: "The 'SUV' that fits in your pocket but rules the road with 5-star safety." },
    { id: 204, brand: "Mahindra", name: "Mahindra Scorpio-N", year: 2023, price: "19.5 Lakh", image: "https://imgd.aeplcdn.com/227x128/n/cw/ec/40432/scorpio-n-exterior-right-front-three-quarter-4.png?isig=0&q=80", type: "New", mileage: "14.0 kmpl", fuel: "Diesel", transmission: "Automatic", description: "Big Daddy of SUVs with commanding road presence and sophisticated interiors." },
    { id: 205, brand: "Kia", name: "Kia Seltos", year: 2023, price: "16.8 Lakh", image: "https://imgd.aeplcdn.com/370x208/n/cw/ec/192817/new-seltos-exterior-right-front-three-quarter-47.jpeg?isig=0&q=80", type: "New", mileage: "18.0 kmpl", fuel: "Diesel", transmission: "IMT", description: "Badass by design, packed with safety and premium features like Bose sound system." },
];

const Inventory = () => {
    const [filter, setFilter] = useState('All');
    const [selectedCar, setSelectedCar] = useState(null);

    const indianBrands = ["Tata", "Mahindra", "Maruti"];

    const filteredCars = mockCars.filter(car => {
        if (filter === 'All') return true;
        if (filter === 'Indian Used Brands') {
            return car.type === 'Used' && indianBrands.includes(car.brand);
        }
        return car.type === filter;
    });

    return (
        <div style={{ padding: '6rem 0', backgroundColor: '#0f172a', minHeight: '100vh', fontFamily: '"Inter", sans-serif' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3.5rem', fontWeight: '800', color: 'white', letterSpacing: '-0.05em', marginBottom: '1rem', textTransform: 'uppercase' }}>
                        Find Your <span style={{ color: '#ef4444' }}>Drive</span>
                    </h2>
                    <p style={{ color: '#94a3b8', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                        Explore our premium collection of new and pre-owned vehicles, tailored for Indian roads.
                    </p>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
                    {['All', 'New', 'Used', 'Indian Used Brands'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilter(type)}
                            style={{
                                padding: '0.75rem 2rem',
                                borderRadius: '9999px',
                                border: 'none',
                                backgroundColor: filter === type ? '#ef4444' : 'rgba(30, 41, 59, 0.8)',
                                color: 'white',
                                cursor: 'pointer',
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease',
                                boxShadow: filter === type ? '0 10px 15px -3px rgba(239, 68, 68, 0.4)' : 'none',
                                backdropFilter: 'blur(10px)',
                                border: filter === type ? 'none' : '1px solid rgba(255,255,255,0.1)'
                            }}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2.5rem' }}>
                    {filteredCars.map(car => (
                        <div
                            key={car.id}
                            style={{
                                backgroundColor: 'rgba(30, 41, 59, 0.6)',
                                borderRadius: '1.5rem',
                                overflow: 'hidden',
                                border: '1px solid rgba(255,255,255,0.05)',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                cursor: 'pointer',
                                backdropFilter: 'blur(10px)'
                            }}
                            className="car-card hover-lift"
                            onClick={() => setSelectedCar(car)}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.5)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{ height: '240px', overflow: 'hidden', position: 'relative' }}>
                                <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                                <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'rgba(0,0,0,0.7)', padding: '0.25rem 0.75rem', borderRadius: '0.5rem', color: 'white', fontSize: '0.8rem', fontWeight: '600', backdropFilter: 'blur(4px)' }}>
                                    {car.year}
                                </div>
                                <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(to top, rgba(15, 23, 42, 1), transparent)', height: '80px' }}></div>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                    <div>
                                        <p style={{ color: '#ef4444', fontSize: '0.85rem', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{car.brand}</p>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white' }}>{car.name}</h3>
                                    </div>
                                    <span style={{ backgroundColor: car.type === 'New' ? '#22c55e' : '#3b82f6', color: 'white', padding: '0.25rem 0.6rem', borderRadius: '0.375rem', fontSize: '0.7rem', fontWeight: 'bold' }}>{car.type}</span>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0', color: '#94a3b8', fontSize: '0.9rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Fuel size={14} /> {car.fuel}</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><DefaultTransmissionIcon size={14} /> {car.transmission}</div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                                    <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'white' }}>₹ {car.price}</span>
                                    <button style={{ backgroundColor: 'white', color: 'black', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: '600', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'background-color 0.2s' }}>
                                        Details <Info size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Details Modal */}
                {selectedCar && (
                    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }} onClick={() => setSelectedCar(null)}></div>
                        <div style={{ backgroundColor: '#1e293b', borderRadius: '1.5rem', width: '100%', maxWidth: '900px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', zIndex: 10, border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>

                            <button onClick={() => setSelectedCar(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', backgroundColor: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', zIndex: 20 }}>
                                <X size={20} />
                            </button>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                                <div style={{ height: '100%', minHeight: '300px' }}>
                                    <img src={selectedCar.image} alt={selectedCar.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ padding: '2.5rem' }}>
                                    <div style={{ marginBottom: '2rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                            <span style={{ backgroundColor: '#ef4444', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 'bold' }}>{selectedCar.brand}</span>
                                            <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{selectedCar.type}</span>
                                        </div>
                                        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'white', marginBottom: '0.5rem', lineHeight: 1.1 }}>{selectedCar.name}</h2>
                                        <p style={{ fontSize: '1.5rem', color: '#ef4444', fontWeight: '700' }}>₹ {selectedCar.price}</p>
                                    </div>

                                    <p style={{ color: '#cbd5e1', lineHeight: '1.6', marginBottom: '2rem' }}>
                                        {selectedCar.description}
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                        <DetailItem icon={<Calendar size={18} />} label="Year" value={selectedCar.year} />
                                        <DetailItem icon={<Gauge size={18} />} label="Mileage" value={selectedCar.mileage} />
                                        <DetailItem icon={<Fuel size={18} />} label="Fuel" value={selectedCar.fuel} />
                                        <DetailItem icon={<Zap size={18} />} label="Transmission" value={selectedCar.transmission} />
                                    </div>

                                    <button style={{ width: '100%', padding: '1rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '0.75rem', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'background 0.2s' }}>
                                        Book Test Drive <MapPin size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const DetailItem = ({ icon, label, value }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
            {icon}
        </div>
        <div>
            <p style={{ color: '#64748b', fontSize: '0.8rem', marginBottom: '0.1rem' }}>{label}</p>
            <p style={{ color: 'white', fontWeight: '600' }}>{value}</p>
        </div>
    </div>
);

// Helper for icon
const DefaultTransmissionIcon = ({ size }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" /><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /><path d="M12 2v2" /><path d="M12 22v-2" /><path d="m17 20.66-1-1.73" /><path d="M11 10.27 7 3.34" /><path d="m20.66 17-1.73-1" /><path d="m3.34 7 1.73 1" /><path d="M14 12h8" /><path d="M2 12h2" /><path d="m20.66 7-1.73 1" /><path d="m3.34 17 1.73-1" /><path d="m17 3.34-1 1.73" /><path d="m11 13.73-4 6.93" /></svg>
)

export default Inventory;
