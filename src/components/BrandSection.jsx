import React, { useState } from 'react';

const brandData = {
    'Mercedes-Benz': [
        { id: 1, img: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600', title: 'C-Class' },
        { id: 2, img: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600', title: 'G-Wagon' },
        { id: 3, img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600', title: 'S-Class' },
        { id: 4, img: 'https://images.unsplash.com/photo-1606152421811-aa6113db13db?auto=format&fit=crop&q=80&w=600', title: 'E-Class' },
        { id: 5, img: 'https://images.unsplash.com/photo-1502456488730-1c39c81b3786?auto=format&fit=crop&q=80&w=600', title: 'AMG GT' }
    ],
    'BMW': [
        { id: 6, img: 'https://images.unsplash.com/photo-1555215695-3004980adade?auto=format&fit=crop&q=80&w=600', title: 'M3 Competition' },
        { id: 7, img: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&q=80&w=600', title: 'X5 M' },
        { id: 8, img: 'https://images.unsplash.com/photo-1556189250-72ba954e9664?auto=format&fit=crop&q=80&w=600', title: 'M4 Coupe' },
        { id: 9, img: 'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&q=80&w=600', title: 'Z4' },
        { id: 10, img: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=600', title: '7 Series' }
    ],
    'Audi': [
        { id: 11, img: 'https://images.unsplash.com/photo-1603584173870-7b299f589389?auto=format&fit=crop&q=80&w=600', title: 'RS7' },
        { id: 12, img: 'https://images.unsplash.com/photo-1610212627914-7f287bea5a6b?auto=format&fit=crop&q=80&w=600', title: 'R8 V10' },
        { id: 13, img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=600', title: 'A5 Sportback' },
        { id: 14, img: 'https://images.unsplash.com/photo-1541348263347-40d48b4c0f2b?auto=format&fit=crop&q=80&w=600', title: 'Q8' },
        { id: 15, img: 'https://images.unsplash.com/photo-1518987048-93e29699e79a?auto=format&fit=crop&q=80&w=600', title: 'TT RS' }
    ],
    'Toyota': [
        { id: 16, img: 'https://images.unsplash.com/photo-1629897048514-34fd5df0d157?auto=format&fit=crop&q=80&w=600', title: 'Land Cruiser' },
        { id: 17, img: 'https://images.unsplash.com/photo-1581338420443-6bfac8795da0?auto=format&fit=crop&q=80&w=600', title: 'Fortuner' },
        { id: 18, img: 'https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?auto=format&fit=crop&q=80&w=600', title: 'Supra' },
        { id: 19, img: 'https://images.unsplash.com/photo-1595958611942-70b07f8b22be?auto=format&fit=crop&q=80&w=600', title: 'Camry' },
        { id: 20, img: 'https://images.unsplash.com/photo-1634674757597-448f10688a20?auto=format&fit=crop&q=80&w=600', title: 'Hilux' }
    ],
    'Mahindra': [
        { id: 21, img: 'https://images.unsplash.com/photo-1615809836363-255d654df29c?auto=format&fit=crop&q=80&w=600', title: 'Thar' },
        { id: 22, img: 'https://images.unsplash.com/photo-1633512217112-c288d61339ce?auto=format&fit=crop&q=80&w=600', title: 'XUV 700' },
        { id: 23, img: 'https://images.unsplash.com/photo-1631522223849-c1e13a072051?auto=format&fit=crop&q=80&w=600', title: 'Scorpio N' },
        { id: 24, img: 'https://images.unsplash.com/photo-1565551222476-cda1b379658e?auto=format&fit=crop&q=80&w=600', title: 'Bolero' },
        { id: 25, img: 'https://images.unsplash.com/photo-1616788494707-ec28f0816397?auto=format&fit=crop&q=80&w=600', title: 'XUV 300' }
    ]
};

const BrandSection = () => {
    const [activeBrand, setActiveBrand] = useState('Mercedes-Benz');
    const brands = Object.keys(brandData);

    return (
        <section className="py-20 bg-black text-white relative overflow-hidden">
            {/* Background enhancement */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 via-black to-black pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-4xl font-black text-center mb-12 text-3d tracking-wider">
                    LATEST COLLECTION
                </h2>

                {/* Brand Tab Bar */}
                <div className="flex justify-center mb-16">
                    <div className="inline-flex flex-wrap justify-center gap-2 bg-gray-900/80 backdrop-blur-md p-2 rounded-full border border-gray-800">
                        {brands.map((brand) => (
                            <button
                                key={brand}
                                onClick={() => setActiveBrand(brand)}
                                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300
                                ${activeBrand === brand
                                        ? 'bg-red-600 text-white shadow-lg transform scale-105'
                                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {brand}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {brandData[activeBrand].map((car) => (
                        <div
                            key={car.id}
                            className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:-translate-y-2 transition-transform duration-300"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                                <img
                                    src={car.img}
                                    alt={car.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute bottom-2 left-2 z-20">
                                    <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                                        USED
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-gradient-to-b from-gray-900/90 to-black/90">
                                <h3 className="text-lg font-bold text-white truncate">{car.title}</h3>
                                <div className="flex justify-between items-center mt-2">
                                    <span className="text-gray-400 text-sm">2021 Model</span>
                                    <span className="text-red-500 font-bold">Ask Price</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandSection;
