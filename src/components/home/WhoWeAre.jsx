import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, ShieldCheck } from 'lucide-react';

const WhoWeAre = () => {
    const cards = [
        {
            icon: Lightbulb,
            title: "Research-Driven Planning",
            description: "We don't just guess; we analyze. Every project starts with deep research to ensure alignment with market needs."
        },
        {
            icon: Target,
            title: "UI-First Prototyping",
            description: "Visualizing the end product early helps us refine user experiences before a single line of code is written."
        },
        {
            icon: Users,
            title: "Iterative Development",
            description: "Agile methodologies allow us to adapt, improve, and deliver faster without compromising quality."
        },
        {
            icon: ShieldCheck,
            title: "Performance & Security",
            description: "We build systems that are robust, secure, and optimized for high-scale performance."
        }
    ];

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

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            whileHover={{
                                y: -8,
                                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)"
                            }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm transition-all duration-300 group relative overflow-hidden min-h-[280px] hover:border-secondary/50"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-slate-50 rounded-xl shadow-inner border border-slate-100 flex items-center justify-center mb-6 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                                    <card.icon className="w-7 h-7 text-secondary" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{card.description}</p>
                            </div>
                        </motion.div>
                    ))}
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
