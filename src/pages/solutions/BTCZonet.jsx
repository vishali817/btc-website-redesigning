import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Rocket, Target, Globe2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BTCZonet = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-black to-black" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-overlay" />

                <div className="max-w-5xl mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 mb-8 backdrop-blur-md">
                            <span className="animate-pulse w-2 h-2 rounded-full bg-indigo-400" />
                            <span className="text-sm font-semibold tracking-wide uppercase">The Future Ecosystem</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-indigo-200 to-indigo-900">
                            BTC Zonet
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                            A unified digital ecosystem for innovation. <br />
                            Platform-focused. Modular. Limitless.
                        </p>

                        <Link to="/consultation" className="inline-flex items-center gap-3 bg-white text-indigo-950 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">
                            Join the Ecosystem <ArrowRight />
                        </Link>
                    </motion.div>
                </div>

                {/* Floating Elements Animation */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {[...Array(5)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-64 h-64 bg-indigo-600/10 rounded-full blur-[80px]"
                            animate={{
                                x: [Math.random() * 1000, Math.random() * -1000],
                                y: [Math.random() * 500, Math.random() * -500],
                            }}
                            transition={{ duration: 20 + Math.random() * 10, repeat: Infinity, repeatType: "reverse" }}
                        />
                    ))}
                </div>
            </section>

            {/* Conceptual Grid */}
            <section className="py-32 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { title: "Modular Architecture", desc: "Plug-and-play modules that grow with your business needs.", icon: Layers },
                            { title: "Innovation Hub", desc: "Access to cutting-edge beta features and experimental tools.", icon: Rocket },
                            { title: "Global Scale", desc: "Deploy instantly to edge nodes worldwide.", icon: Globe2 },
                            { title: "Strategic Vision", desc: "Aligned with future tech trends and market shifts.", icon: Target },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="p-10 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10 hover:border-indigo-500/50 group"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 text-indigo-400 group-hover:text-white transition-colors">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Statement */}
            <section className="py-24 text-center border-t border-white/5">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to build the future?</h2>
                    <p className="text-gray-400 mb-12 text-lg">BTC Zonet is currently available for select enterprise partners.</p>
                    <Link to="/contact" className="text-indigo-400 font-semibold hover:text-white transition-colors border-b border-indigo-400/30 hover:border-white pb-1">
                        Contact us for early access requirements
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default BTCZonet;
