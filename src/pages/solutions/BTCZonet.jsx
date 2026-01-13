import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Rocket, Target, Globe2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BTCZonet = () => {
    return (
        <div className="min-h-screen bg-[#e9f4ff] text-slate-900 selection:bg-[#195bac]/30">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center overflow-hidden">
                <div className="absolute inset-0 bg-[#e9f4ff]">
                    <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#195bac]/10 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[100px] animate-pulse delay-1000" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                </div>

                <div className="max-w-5xl mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#195bac]/20 bg-white text-[#195bac] mb-8 shadow-sm">
                            <span className="animate-pulse w-2 h-2 rounded-full bg-[#195bac]" />
                            <span className="text-sm font-semibold tracking-wide uppercase">The Future Ecosystem</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-slate-900">
                            BTC <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#195bac] to-blue-500">Zonet</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                            A unified digital ecosystem for innovation. <br />
                            Platform-focused. Modular. Limitless.
                        </p>

                        <Link to="/consultation" className="inline-flex items-center gap-3 bg-[#195bac] text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-[#144a8f] hover:scale-105 transition-all shadow-lg hover:shadow-[#195bac]/20">
                            Join the Ecosystem <ArrowRight />
                        </Link>
                    </motion.div>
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
                                className="p-10 rounded-3xl bg-white border border-slate-200 hover:border-[#195bac]/30 hover:shadow-xl transition-all group"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-[#195bac]/10 flex items-center justify-center mb-6 text-[#195bac] group-hover:bg-[#195bac] group-hover:text-white transition-colors">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-slate-900">{item.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-lg">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Statement */}
            <section className="py-24 text-center border-t border-slate-200 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 text-slate-900">Ready to build the future?</h2>
                    <p className="text-slate-600 mb-12 text-lg">BTC Zonet is currently available for select enterprise partners.</p>
                    <Link to="/contact" className="text-[#195bac] font-semibold hover:text-[#144a8f] transition-colors border-b border-[#195bac]/30 hover:border-[#195bac] pb-1">
                        Contact us for early access requirements
                    </Link>
                </div>
            </section>

        </div>
    );
};

export default BTCZonet;
