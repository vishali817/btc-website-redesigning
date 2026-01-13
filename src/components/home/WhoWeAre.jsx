import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Globe, Cpu, Zap } from 'lucide-react';
import CyberCard from './CyberCard';

const WhoWeAre = () => {


    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Subtle Floating Accents */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-700 pointer-events-none" />
            <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block"
                    >
                        Who We Are
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        Visionaries in Tech Consulting
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 leading-relaxed"
                    >
                        At Burj Tech Consultancy, we merge creativity with technology. Our mission is to empower businesses with scalable, secure, and user-centric digital solutions that drive real growth.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <CyberCard
                        title="Vision"
                        subtitle="Future-Ready Thinking"
                        description="Strategic foresight and long-term digital transformation planning that keeps you ahead of the curve."
                        icon={Globe}
                    />
                    <CyberCard
                        title="Innovation"
                        subtitle="AI-Driven Solutions"
                        description="Intelligent automation, scalable platforms, and modern tech stacks built for the enterprise."
                        icon={Cpu}
                    />
                    <CyberCard
                        title="Leadership"
                        subtitle="Enterprise Impact"
                        description="Driving measurable results for global businesses through verified methodologies and expert guidance."
                        icon={Zap}
                    />
                </div>

                {/* Core Values Pills */}
                <div className="mt-16 flex flex-wrap justify-center gap-4">
                    {["Innovation", "Simplicity", "Integrity", "Quality", "Curiosity"].map((value, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.2 + (i * 0.05), duration: 0.4 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className="px-6 py-2 bg-white rounded-full border border-slate-200 text-slate-600 font-medium text-sm shadow-sm hover:border-secondary hover:text-secondary hover:shadow-md transition-all cursor-default"
                        >
                            {value}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhoWeAre;
