import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Truck, Stethoscope, Factory, Radio, Utensils, ShoppingBag, CheckCircle2 } from 'lucide-react';

const IndustriesSection = () => {
    const [activeTab, setActiveTab] = useState(0);

    const industries = [
        {
            id: 'finance',
            icon: Building2,
            title: "Banking & Finance",
            desc: "Secure, compliant, and high-performance financial software solutions that streamline operations, enhance customer experience, and ensure regulatory compliance.",
            features: ["Digital banking solutions", "Payment management", "Risk & compliance management", "Loan & asset management"],
            image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'transport',
            icon: Truck,
            title: "Transportation",
            desc: "Advanced transportation software solutions improving logistics efficiency, safety, and cost optimization.",
            features: ["Logistics", "Fuel management", "Fleet management", "Trip planning", "Route optimization", "Expenses management"],
            image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'health',
            icon: Stethoscope,
            title: "Health Care",
            desc: "Modern healthcare platforms enabling better patient care, diagnostics, and operational efficiency.",
            features: ["DICOM viewer", "Doctor consultation", "Patient management", "Doctor appointment", "AI-driven diagnostic", "Fees management"],
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'manufacturing',
            icon: Factory,
            title: "Manufacturing",
            desc: "End-to-end manufacturing solutions covering the complete production lifecycle.",
            features: ["Design & development", "Production management", "Purchase management", "Assembly management", "Asset management", "Quality control"],
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'telecom',
            icon: Radio,
            title: "Telecom & Media",
            desc: "High-performance platforms for communication, broadcasting, and digital media delivery.",
            features: ["Network management", "Content delivery", "Streaming & broadcasting", "Customer engagement", "Analytics & reporting"],
            image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'food',
            icon: Utensils,
            title: "Food & Restaurant",
            desc: "Digital solutions for restaurants, cloud kitchens, and food delivery businesses.",
            features: ["Restaurant POS system", "Online food ordering", "Cloud kitchen management", "Inventory & stock management", "Delivery partner integration", "Billing & offers management"],
            image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 'retail',
            icon: ShoppingBag,
            title: "Fashion & Retail",
            desc: "Omnichannel retail solutions for fashion brands and online stores.",
            features: ["E-commerce storefront", "Inventory & stock tracking", "Order & return management", "Customer loyalty & membership", "Catalog & collection management", "Sales analytics & reporting"],
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">Industries We Serve</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Transforming Every Sector</h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
                    {/* Left: Selectors */}
                    <div className="lg:w-1/3 space-y-2">
                        {industries.map((industry, index) => (
                            <motion.button
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                key={industry.id}
                                onClick={() => setActiveTab(index)}
                                className={`w-full flex items-center p-4 rounded-xl transition-all duration-300 text-left group border border-transparent hover:border-secondary/50 ${activeTab === index
                                    ? 'bg-slate-900 text-white shadow-lg scale-105'
                                    : 'bg-slate-50 text-slate-600 hover:bg-white hover:shadow-md hover:scale-[1.02] hover:text-secondary'
                                    }`}
                            >
                                <div className={`p-2 rounded-lg mr-4 transition-colors duration-300 ${activeTab === index ? 'bg-white/10' : 'bg-white shadow-sm group-hover:bg-secondary/10'}`}>
                                    <industry.icon className={`w-5 h-5 transition-colors duration-300 ${activeTab === index ? 'text-white' : 'text-slate-500 group-hover:text-secondary'}`} />
                                </div>
                                <span className="font-semibold">{industry.title}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* Right: Content Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: false, margin: "-100px" }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="lg:w-2/3 bg-slate-50 rounded-3xl p-8 md:p-12 relative overflow-hidden border border-slate-100 min-h-[400px] flex items-center shadow-2xl shadow-slate-200/50"
                    >
                        {/* Background Image with Overlay */}
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={`bg-${activeTab}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${industries[activeTab].image})` }}
                            />
                        </AnimatePresence>

                        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />

                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10 w-full"
                            >
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center">
                                        {React.createElement(industries[activeTab].icon, { className: "w-8 h-8 text-secondary" })}
                                    </div>
                                    <div className="hidden sm:block w-32 h-20 rounded-xl overflow-hidden shadow-md border border-white">
                                        <img src={industries[activeTab].image} alt={industries[activeTab].title} className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                <h3 className="text-3xl font-bold text-slate-900 mb-4">{industries[activeTab].title}</h3>
                                <p className="text-xl text-slate-600 mb-8 leading-relaxed">{industries[activeTab].desc}</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {industries[activeTab].features.map((feature, i) => (
                                        <div key={i} className="flex items-center text-slate-700 bg-white/80 backdrop-blur-sm p-3 rounded-lg border border-slate-100 shadow-sm hover:border-secondary/50 transition-colors">
                                            <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                                            <span className="font-medium text-sm">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default IndustriesSection;
