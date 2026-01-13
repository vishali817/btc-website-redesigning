import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, Star, Users, ShieldCheck, ArrowRight, Target, Eye, Monitor, Layout, BarChart3, PenTool, CheckCircle, Sparkles, Rocket, Layers, Globe } from 'lucide-react';

const About = () => {
    // Animation Variants
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false },
        transition: { duration: 0.6 }
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false },
        transition: { duration: 0.6, ease: "easeOut" }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const cardHover = {
        hover: {
            y: -10,
            boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.15)",
            transition: { duration: 0.3 }
        }
    };

    // Values Data
    const values = [
        {
            title: "Innovation",
            description: "We embrace new ideas and technologies to deliver cutting-edge solutions.",
            icon: Lightbulb,
            color: "blue"
        },
        {
            title: "Excellence",
            description: "We're committed to delivering exceptional quality in everything we do.",
            icon: Star,
            color: "purple"
        },
        {
            title: "Collaboration",
            description: "We believe in the power of teamwork and building strong partnerships.",
            icon: Users,
            color: "pink"
        },
        {
            title: "Integrity",
            description: "We operate with honesty and transparency in all our dealings.",
            icon: ShieldCheck,
            color: "emerald"
        }
    ];

    // Journey Data
    const journeySteps = [
        {
            year: "2025",
            title: "Company Founded",
            desc: "Our journey began with a vision to revolutionize the industry.",
            icon: Rocket,
            color: "bg-blue-500"
        },
        {
            year: "Present",
            title: "Building Our Foundation",
            desc: "We're currently developing our core products and services.",
            icon: Layers,
            color: "bg-purple-500"
        },
        {
            year: "Future",
            title: "Growth & Expansion",
            desc: "We're excited to grow our team and serve our first clients.",
            icon: Globe,
            color: "bg-emerald-500"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100/50">

            {/* 1. HERO SECTION */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/40 to-slate-900 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Team Collaboration"
                        className="w-full h-full object-cover opacity-30 select-none scale-105 animate-[slow-zoom_20s_infinite_alternate]"
                    />
                </div>

                <div className="container mx-auto px-6 relative z-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                            Crafting Digital Excellence
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                            We’re a passionate team creating innovative solutions for the modern world
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-blue-50 transition-colors"
                        >
                            Meet the Team
                        </motion.button>
                    </motion.div>
                </div>
            </section>

            {/* 2. MISSION & VISION SECTION */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-purple-500/5 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-6 max-w-6xl relative z-10">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Mission */}
                        <motion.div
                            {...fadeInUp}
                            whileHover="hover"
                            variants={cardHover}
                            className="relative group bg-white/60 backdrop-blur-xl p-10 rounded-[2rem] border border-white/60 shadow-xl shadow-slate-200/50 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 flex flex-col items-center">
                                <motion.div
                                    className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20"
                                    whileHover={{ rotate: 5, scale: 1.1 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Target className="w-10 h-10 text-white" strokeWidth={1.5} />
                                </motion.div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
                                <p className="text-lg text-slate-600 text-center leading-relaxed">
                                    To deliver innovative digital solutions that empower businesses to thrive in an ever-evolving digital landscape. We combine creativity with technical expertise to create meaningful experiences.
                                </p>
                            </div>
                        </motion.div>

                        {/* Vision */}
                        <motion.div
                            {...fadeInUp}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            whileHover="hover"
                            variants={cardHover}
                            className="relative group bg-white/60 backdrop-blur-xl p-10 rounded-[2rem] border border-white/60 shadow-xl shadow-slate-200/50 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 flex flex-col items-center">
                                <motion.div
                                    className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-purple-500/20"
                                    whileHover={{ rotate: -5, scale: 1.1 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Eye className="w-10 h-10 text-white" strokeWidth={1.5} />
                                </motion.div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h3>
                                <p className="text-lg text-slate-600 text-center leading-relaxed">
                                    To be recognized as a leading digital agency that transforms ideas into impactful digital experiences, setting new standards for quality, innovation, and client satisfaction.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. OUR VALUES */}
            <section className="py-24 relative overflow-hidden bg-slate-50">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Our Values</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">The principles that guide everything we do</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    rotateX: 5,
                                    boxShadow: '0 20px 40px -10px rgba(59, 130, 246, 0.15)'
                                }}
                                className="group relative bg-white border border-slate-200 rounded-3xl p-8 hover:border-blue-400 transition-all duration-300 overflow-hidden perspective-1000"
                            >
                                {/* Gradient Border Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-cyan-400/20 to-blue-400/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 bg-${value.color}-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-${value.color}-600 transition-colors duration-300`}>
                                        <value.icon className={`w-7 h-7 text-${value.color}-600 group-hover:text-white transition-colors duration-300`} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                                        {value.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. OUR JOURNEY (Process Style - Dark Theme) */}
            <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            Our Journey
                        </motion.h2>
                        <p className="text-xl text-slate-400">From concept to reality</p>
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        {/* Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 hidden md:block opacity-30" />
                        <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 md:hidden opacity-30" />

                        <div className="space-y-12 md:space-y-24">
                            {journeySteps.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node / Icon Marker */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(59, 130, 246, 0.4)", "0 0 0 20px rgba(59, 130, 246, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-slate-900 border-4 border-blue-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                                            >
                                                <step.icon className="w-6 h-6 text-white" />
                                            </motion.div>
                                        </div>

                                        {/* Content Side with 3D Hover Context */}
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                                            viewport={{ once: false, margin: "-100px" }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                            className={`ml-20 md:ml-0 md:w-[45%] ${isEven ? 'md:text-right' : 'md:text-left'} perspective-1000`}
                                        >
                                            <motion.div
                                                animate={{
                                                    y: [0, -5, 0],
                                                }}
                                                transition={{
                                                    duration: 4,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                    delay: idx * 0.5
                                                }}
                                                whileHover={{
                                                    y: -10,
                                                    scale: 1.02,
                                                    rotateX: 5,
                                                    rotateY: isEven ? -5 : 5,
                                                    boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.4)",
                                                    borderColor: "rgba(59, 130, 246, 0.8)"
                                                }}
                                                className="group p-8 rounded-3xl bg-white/5 border border-white/10 transition-all duration-300 backdrop-blur-sm relative overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-emerald-500/0 group-hover:from-blue-900/40 group-hover:via-purple-900/20 group-hover:to-emerald-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                                                {/* 3. Icon Interaction & Number */}
                                                <div className="relative z-10">
                                                    <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-blue-300 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        {step.year}
                                                    </span>

                                                    <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                        <div className="relative">
                                                            <div className="absolute inset-0 bg-blue-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                                                            <step.icon className="w-8 h-8 text-blue-400 group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />
                                                        </div>

                                                        <div className="relative">
                                                            <h3 className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
                                                                {step.title}
                                                            </h3>
                                                            {/* Title Underline Animation */}
                                                            <span className={`absolute -bottom-1 h-0.5 bg-blue-500 transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
                                                        </div>
                                                    </div>

                                                    <p className="text-slate-400 group-hover:text-slate-200 transition-all duration-300 leading-relaxed transform group-hover:translate-x-1">
                                                        {step.desc}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        </motion.div>

                                        {/* Empty Spacer Side */}
                                        <div className="hidden md:block md:w-[45%]" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. WHAT WE OFFER */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="container mx-auto px-6 max-w-6xl relative z-10">
                    <motion.div {...fadeInUp} className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">What We Offer</h2>
                        <p className="text-xl text-slate-500">Comprehensive solutions for your digital needs</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            { title: "Web Development", icon: Monitor, color: "blue", grad: "from-blue-500 to-cyan-500", desc: "Custom websites and web applications tailored to your needs.", border: "hover:border-blue-500", shadow: "hover:shadow-blue-500/20" },
                            { title: "UI/UX Design", icon: Layout, color: "purple", grad: "from-purple-500 to-pink-500", desc: "User-centered designs that enhance engagement and conversion.", border: "hover:border-purple-500", shadow: "hover:shadow-purple-500/20" },
                            { title: "Digital Strategy", icon: BarChart3, color: "emerald", grad: "from-emerald-500 to-teal-500", desc: "Data-driven strategies to achieve your business objectives.", border: "hover:border-emerald-500", shadow: "hover:shadow-emerald-500/20" },
                            { title: "Brand Identity", icon: PenTool, color: "pink", grad: "from-pink-500 to-rose-500", desc: "Creating memorable brands that resonate with your audience.", border: "hover:border-pink-500", shadow: "hover:shadow-pink-500/20" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.02,
                                    rotateX: 2,
                                    rotateY: 2,
                                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
                                }}
                                className={`group relative p-8 rounded-3xl bg-white border-2 border-slate-100 ${item.border} transition-all duration-300 overflow-hidden preserve-3d perspective-1000`}
                            >
                                {/* Gradient Hover Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-white via-white to-${item.color}-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className={`absolute inset-0 bg-gradient-to-br ${item.grad} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className={`w-16 h-16 rounded-2xl bg-${item.color}-50 flex items-center justify-center mb-6 group-hover:bg-${item.color}-600 transition-all duration-300 shadow-md group-hover:shadow-${item.color}-500/30 group-hover:scale-110`}>
                                        <item.icon className={`w-8 h-8 text-${item.color}-600 group-hover:text-white transition-colors duration-300`} />
                                    </div>

                                    <h3 className={`text-2xl font-bold text-slate-900 mb-3 group-hover:text-${item.color}-600 transition-colors`}>{item.title}</h3>

                                    {/* Animated Underline */}
                                    <div className={`w-12 h-1 bg-gradient-to-r ${item.grad} rounded-full mb-4 group-hover:w-full transition-all duration-500`} />

                                    <p className="text-slate-600 mb-8 leading-relaxed flex-grow">{item.desc}</p>

                                    <Link to="/" className="inline-flex items-center font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-auto">
                                        Learn More
                                        <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                                    </Link>
                                </div>

                                {/* Decorative Corner Gradient */}
                                <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${item.grad} opacity-10 rounded-full blur-2xl group-hover:opacity-20 group-hover:scale-150 transition-all duration-700`} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. CALL TO ACTION */}
            <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                            Get in touch with us today and let's create something amazing together.
                        </p>
                        <a
                            href="/contact"
                            className="inline-block px-10 py-5 bg-white text-blue-700 rounded-full font-bold text-xl shadow-[0_10px_30px_-10px_rgba(255,255,255,0.3)] hover:bg-blue-50 hover:scale-105 transition-all"
                        >
                            Contact Us
                        </a>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default About;
