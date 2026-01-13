import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, BookOpen, Briefcase, Brain, Target } from 'lucide-react';

const BTCRoutesHero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-24 lg:pt-32">

            {/* Ambient Backgrounds */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-100/50 to-purple-100/30 rounded-full blur-[100px] opacity-70" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-100/40 to-emerald-100/30 rounded-full blur-[80px] opacity-60" />
            </div>

            <div className="container mx-auto px-6 relative z-10 w-full mb-12">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left pt-10"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-semibold mb-8 shadow-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                            </span>
                            Transforming Student Careers Since 2025
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-slate-900 leading-[1.1] tracking-tight">
                            Launch your tech career <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                Guided placement.
                            </span>
                        </h1>

                        {/* Quote Text */}
                        <div className="relative pl-6 border-l-4 border-blue-500/20 mb-8 max-w-xl lg:mx-0 mx-auto">
                            <p className="text-lg text-slate-600 italic leading-relaxed">
                                "The fastest way to master technology is to build it yourself.
                                Join thousands of students who transformed their careers with hands-on experience."
                            </p>
                        </div>

                        {/* Feature Bullets */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg lg:ml-0 mx-auto mb-10">
                            {[
                                "Industry-Ready Skills",
                                "Real Project Experience",
                                "1:1 Mentorship",
                                "Placement Assistance"
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="flex items-center gap-3 text-slate-700 font-medium"
                                >
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                        <CheckCircle size={14} className="stroke-[3]" />
                                    </div>
                                    {feature}
                                </motion.div>
                            ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 transition-all hover:scale-105 hover:shadow-xl">
                                Explore Courses
                            </button>
                            <button className="px-8 py-4 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all hover:border-slate-300">
                                Enquire Now
                            </button>
                        </div>
                    </motion.div>

                    {/* Right: 3D Visual - 5 Animated Floating Cards */}
                    <div className="flex-1 w-full h-[500px] lg:h-[600px] relative perspective-1000 flex items-center justify-center">

                        {/* Central Main Card */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-20 w-[340px] bg-white rounded-3xl p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 backdrop-blur-xl"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/30">
                                <Target size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Your Complete Tech Journey</h3>
                            <p className="text-slate-500 mb-6 text-sm">Learn, build, and get placed with real industry experience.</p>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-medium text-slate-700 hover:bg-blue-50 transition-colors cursor-default">
                                    <BookOpen size={16} className="text-blue-500" /> Expert-Led Courses
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-medium text-slate-700 hover:bg-blue-50 transition-colors cursor-default">
                                    <Briefcase size={16} className="text-purple-500" /> Real Internships
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-medium text-slate-700 hover:bg-blue-50 transition-colors cursor-default">
                                    <Brain size={16} className="text-pink-500" /> Project Experience
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-sm font-medium text-slate-700 hover:bg-blue-50 transition-colors cursor-default">
                                    <Target size={16} className="text-emerald-500" /> 100% Placement Focus
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Decorative Cards */}

                        {/* Card 1: Top Left */}
                        <motion.div
                            animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute top-10 left-10 lg:left-0 z-10 p-4 bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/50 w-48"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-500 text-xs font-bold">JS</div>
                                <div className="h-2 w-20 bg-slate-200 rounded-full" />
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full mb-2" />
                            <div className="h-2 w-3/4 bg-slate-100 rounded-full" />
                        </motion.div>

                        {/* Card 2: Bottom Right */}
                        <motion.div
                            animate={{ y: [0, 25, 0], x: [0, -10, 0], rotate: [0, 3, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 right-4 lg:-right-4 z-30 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 w-52"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-xs font-bold text-slate-600">Offer Letter Received</span>
                            </div>
                            <div className="flex -space-x-2">
                                <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white" />
                                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold border-2 border-white">+3</div>
                            </div>
                        </motion.div>

                        {/* Card 3: Top Right (Behind) */}
                        <motion.div
                            animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                            className="absolute top-20 -right-8 z-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-2xl opacity-80 rotate-12 flex items-center justify-center"
                        >
                            <span className="text-white font-bold text-xl">Top 1%</span>
                        </motion.div>

                        {/* Card 4: Bottom Left (Behind) */}
                        <motion.div
                            animate={{ scale: [1, 1.1, 1], rotate: [0, -8, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                            className="absolute bottom-32 -left-8 z-0 w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-xl opacity-60 -rotate-12"
                        />

                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 1.5, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-1 h-12 bg-gradient-to-b from-slate-300 to-transparent rounded-full" />
            </motion.div>

        </section>
    );
};

export default BTCRoutesHero;
