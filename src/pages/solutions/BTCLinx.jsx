import React from 'react';
import { motion } from 'framer-motion';
import { Network, Shield, Zap, Globe, Cpu, BarChart3, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureSection from '../../components/solutions/FeatureSection';

const BTCLinx = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-screen" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6 font-medium">
                            <Network size={16} />
                            <span>Next-Gen Connectivity</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">
                            Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Connectivity</span> <br />
                            Reimagined.
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                            BTC Linx empowers your business with AI-driven secure system integration, real-time analytics, and scalable infrastructure designed for the modern enterprise.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/consultation" className="bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition-colors flex items-center gap-2">
                                Get Started <ArrowRight size={20} />
                            </Link>
                            <button className="px-8 py-4 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/10 transition-all text-white">
                                View Documentation
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Key Features Grid */}
            <section className="py-24 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: Zap, title: "Intelligent Automation", desc: "Automate complex workflows with our self-healing infrastructure layer." },
                            { icon: Shield, title: "Bank-Grade Security", desc: "End-to-end encryption and compliance-ready architecture for critical data." },
                            { icon: BarChart3, title: "Real-Time Analytics", desc: "Gain actionable insights with millisecond-latency monitoring dashboards." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors"
                            >
                                <feature.icon className="text-blue-500 mb-6" size={40} />
                                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                                <p className="text-gray-400">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Deep Dive Sections */}
            <FeatureSection
                title="AI-Powered Orchestration"
                subtitle="Automation First"
                description="Stop managing servers and start managing logic. BTC Linx uses proprietary AI agents to optimize your infrastructure load in real-time, predicting spikes before they happen."
                points={["Predictive auto-scaling", "Self-healing microservices", "Zero-downtime deployments"]}
                align="left"
                image="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
            />

            <FeatureSection
                title="Secure System Integration"
                subtitle="Uncompromised Security"
                description="Connect your legacy systems with modern cloud architecture securely. Our hybrid-cloud connectors ensure data sovereignty while enabling cloud-native capabilities."
                points={["ISO 27001 Compliant", "Hybrid-cloud native", "Legacy system adapters"]}
                align="right"
                image="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
            />

            {/* CTA Section */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/20" />
                <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to modernize your infrastructure?</h2>
                    <p className="text-xl text-gray-400 mb-10">Join leading enterprises who trust BTC Linx for their mission-critical connectivity.</p>
                    <Link to="/consultation" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/25">
                        Schedule a Demo <ArrowRight />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default BTCLinx;
