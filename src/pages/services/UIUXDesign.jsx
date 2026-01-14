import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Palette,
    Layout,
    Smartphone,
    Eye,
    PenTool,
    CheckCircle2,
    ArrowRight,
    MousePointer2,
    Layers,
    Monitor,
    Zap,
    Move3d
} from 'lucide-react';
import Button from '../../components/Button';

// ---------------- ANIMATION VARIANTS ---------------- //

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1
        }
    }
};

const floatAnimation = {
    animate: {
        y: [0, -10, 0],
        rotate: [0, 2, -2, 0],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

// ---------------- DATA ---------------- //

const processSteps = [
    {
        id: "01",
        title: "Research",
        desc: "Understanding your audience, competitors, and goals.",
        icon: Eye,
        color: "bg-blue-500"
    },
    {
        id: "02",
        title: "Wireframes",
        desc: "Low-fidelity blueprints to map out the experience.",
        icon: Layout,
        color: "bg-purple-500"
    },
    {
        id: "03",
        title: "Design",
        desc: "Crafting pixel-perfect UI that delights users.",
        icon: Palette,
        color: "bg-pink-500"
    },
    {
        id: "04",
        title: "Prototype",
        desc: "Interactive demos to test and refine before launch.",
        icon: MousePointer2,
        color: "bg-cyan-500"
    }
];

const principles = [
    {
        title: "User-Centered Design",
        desc: "We prioritize user needs and behaviors in every design decision, ensuring intuitive and satisfying experiences.",
        icon: Eye,
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "Consistency",
        desc: "Maintaining visual and functional consistency across all screens and interactions for a seamless experience.",
        icon: Layers,
        gradient: "from-purple-500 to-pink-500"
    },
    {
        title: "Accessibility",
        desc: "Designing for all users, regardless of abilities, ensuring compliance with WCAG guidelines.",
        icon: MousePointer2,
        gradient: "from-amber-500 to-orange-500"
    },
    {
        title: "Simplicity",
        desc: "Reducing complexity and eliminating unnecessary elements to create clean, focused interfaces.",
        icon: Zap,
        gradient: "from-emerald-500 to-teal-500"
    }
];

const tools = [
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Adobe XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-line.svg" }, // Using line version as fallback if original not found
    { name: "Sketch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketch/sketch-original.svg" },
    { name: "Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
    { name: "Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-original.svg" }
];

const services = [
    {
        title: "Website UI/UX Design",
        description: "Engaging, conversion-focused websites that delight users",
        icon: Monitor,
        color: "bg-blue-500"
    },
    {
        title: "Mobile App Design",
        description: "Intuitive mobile experiences for iOS and Android",
        icon: Smartphone,
        color: "bg-purple-500"
    },
    {
        title: "Design Systems",
        description: "Scalable design systems for consistent brand experiences",
        icon: Palette,
        color: "bg-pink-500"
    },
    {
        title: "UX Audit & Consulting",
        description: "Expert analysis and recommendations to improve existing products",
        icon: CheckCircle2,
        color: "bg-emerald-500"
    },
    {
        title: "Interaction Design",
        description: "Meaningful animations and micro-interactions that enhance usability",
        icon: MousePointer2,
        color: "bg-orange-500"
    },
    {
        title: "User Research",
        description: "In-depth user insights to inform design decisions",
        icon: Eye,
        color: "bg-cyan-500"
    }
];

const PrincipleNode = ({ item, alignment = "center" }) => {
    return (
        <motion.div
            className={`group relative bg-slate-800/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 lg:p-8 text-${alignment} transition-all duration-500 hover:bg-slate-800/90 hover:border-indigo-400/50 hover:shadow-[0_0_50px_rgba(99,102,241,0.3)] shadow-2xl h-full flex flex-col justify-center`}
        >
            {/* Hover Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 rounded-[2rem] transition-all duration-500 opacity-0 group-hover:opacity-100" />

            {/* Icon */}
            <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.gradient} mb-6 shadow-lg relative overflow-hidden group-hover:shadow-indigo-500/50 transition-all duration-500 ${alignment === 'center' ? 'mx-auto' : alignment === 'right' ? 'ml-auto' : ''}`}>
                <item.icon className="w-8 h-8 text-white relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500" />
                {/* Icon inner glow */}
                <div className="absolute inset-0 bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">
                {item.title}
                <span className={`block h-0.5 bg-indigo-400 max-w-0 group-hover:max-w-full transition-all duration-500 ease-out mt-1 ${alignment === 'center' ? 'mx-auto' : alignment === 'right' ? 'ml-auto' : ''}`} />
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed opacity-80 group-hover:opacity-100 group-hover:text-white transition-all duration-300 relative z-10">
                {item.desc}
            </p>
        </motion.div>
    );
};

const UIUXDesign = () => {
    const targetRef = useRef(null);
    const [hoveredPrinciple, setHoveredPrinciple] = useState(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="bg-slate-50 overflow-hidden">

            {/* ================= HERO SECTION ================= */}
            <section ref={targetRef} className="relative pt-44 pb-32 overflow-hidden bg-slate-900 border-b border-indigo-500/10">
                {/* Animated Gradient Mesh Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/30 rounded-full blur-[120px] pointer-events-none animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[100px] pointer-events-none animate-pulse delay-1000" />
                <div className="absolute top-[30%] left-[40%] w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10 text-white">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Left Content */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={staggerContainer}
                        >
                            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-indigo-300 font-semibold text-sm mb-6 backdrop-blur-sm">
                                <Palette className="w-4 h-4" />
                                <span>Creative Excellence</span>
                            </motion.div>

                            <motion.h1
                                variants={fadeUp}
                                className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-300"
                            >
                                UI/UX Design
                            </motion.h1>

                            <motion.div variants={fadeUp} className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mb-8" />

                            <motion.p
                                variants={fadeUp}
                                className="text-xl text-slate-300 mb-10 leading-relaxed max-w-xl"
                            >
                                We create experiences that are not only beautiful but also intuitive and user-friendly. Our design-first approach ensures your product delights users from the very first interaction.
                            </motion.p>

                            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                                <Button to="/services" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg">
                                    ← Back to Services
                                </Button>
                                <Button to="/contact" variant="primary" className="bg-[#195bac] text-white hover:bg-[#144a8f] px-8 py-4 text-lg shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)]">
                                    Start a Project
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Right Visual - 3D Composition */}
                        <motion.div
                            style={{ y: heroY, opacity: heroOpacity }}
                            initial={{ opacity: 0, scale: 0.8, rotateY: -15, rotateX: 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative perspective-1000 hidden lg:block"
                        >
                            <div className="relative w-full aspect-square max-w-lg mx-auto">
                                {/* Floating UI Panels */}
                                <motion.div
                                    animate={{ y: [0, -15, 0], rotateZ: [0, 1, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-10 left-0 w-3/4 h-3/4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl z-10"
                                >
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-indigo-500/30 flex items-center justify-center">
                                            <Layout className="text-white w-6 h-6" />
                                        </div>
                                        <div className="h-4 w-32 bg-white/10 rounded-full" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="h-32 w-full bg-white/5 rounded-2xl border border-white/5" />
                                        <div className="flex gap-4">
                                            <div className="h-20 w-1/2 bg-white/5 rounded-2xl" />
                                            <div className="h-20 w-1/2 bg-white/5 rounded-2xl" />
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    className="absolute bottom-20 right-0 w-2/3 h-2/3 bg-gradient-to-tl from-indigo-600/80 to-purple-600/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl z-20 border border-white/10"
                                >
                                    <div className="flex justify-between items-center mb-8">
                                        <div className="h-3 w-12 bg-white/30 rounded-full" />
                                        <div className="h-8 w-8 rounded-full bg-white/20" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="h-24 bg-white/10 rounded-xl" />
                                        <div className="h-24 bg-white/10 rounded-xl" />
                                        <div className="h-24 bg-white/10 rounded-xl" />
                                        <div className="h-24 bg-white/10 rounded-xl" />
                                    </div>
                                </motion.div>

                                {/* Decorative Elements */}
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="absolute top-0 right-10 w-20 h-20 bg-cyan-400 blur-[40px] rounded-full z-0"
                                />
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                                    transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                                    className="absolute bottom-0 left-10 w-24 h-24 bg-pink-500 blur-[50px] rounded-full z-0"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================= PROCESS SECTION (TIMELINE) ================= */}
            <section className="py-32 bg-slate-50 overflow-hidden relative">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                        >
                            Our Design Approach
                        </motion.h2>
                        <div className="w-24 h-1.5 bg-indigo-500 mx-auto rounded-full" />
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        {/* Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden md:block opacity-30" />
                        <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 md:hidden opacity-30" />

                        <div className="space-y-12 md:space-y-24">
                            {processSteps.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node / Icon Marker */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(99, 102, 241, 0.4)", "0 0 0 20px rgba(99, 102, 241, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-white border-4 border-indigo-500 flex items-center justify-center relative shadow-lg z-20"
                                            >
                                                <step.icon className="w-6 h-6 text-indigo-600" />

                                                {/* Floating circular badge */}
                                                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center border-2 border-white">
                                                    {idx + 1}
                                                </div>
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
                                                whileHover={{
                                                    y: -10,
                                                    scale: 1.02,
                                                    rotateX: 5,
                                                    rotateY: isEven ? -5 : 5,
                                                    boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.25)",
                                                    borderColor: "rgba(99, 102, 241, 0.6)"
                                                }}
                                                className="group p-8 rounded-3xl bg-white border border-slate-200 shadow-xl transition-all duration-300 relative overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none z-10" />

                                                {/* 3. Content */}
                                                <div className="relative z-20">
                                                    <span className={`text-sm font-bold opacity-40 mb-3 block tracking-widest uppercase group-hover:text-indigo-600 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        {step.title} Phase
                                                    </span>

                                                    <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-indigo-700 transition-colors">
                                                        {step.title}
                                                    </h3>

                                                    {/* Title Underline Animation */}
                                                    <span className={`block h-1 bg-indigo-500 rounded-full mb-4 transition-all duration-500 w-12 group-hover:w-full ${isEven ? 'md:ml-auto' : ''}`} />

                                                    <p className="text-slate-600 group-hover:text-slate-800 transition-all duration-300 leading-relaxed text-lg">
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

            {/* ================= DESIGN PRINCIPLES (RADIAL/DIAMOND LAYOUT) ================= */}
            <section className="py-32 bg-slate-900 relative overflow-hidden">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        className="text-center mb-24 relative"
                    >
                        <div className="inline-block relative">
                            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-400 mb-6 relative z-10">
                                Our Design DNA
                            </h2>
                            {/* Decorative line behind text */}
                            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
                        </div>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto mt-6">
                            The non-negotiable core values that shape every interface we build.
                        </p>
                    </motion.div>

                    {/* Desktop Radial Layout (Cross/Diamond) - STRICT ZERO-OVERLAP POSITIONS */}
                    <div className="hidden lg:block relative h-[1000px] w-full max-w-6xl mx-auto">

                        {/* Connecting Lines (SVG) - Updated to match new card positions */}
                        <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-30">
                            {/* Center to Top Info */}
                            <motion.path
                                d="M576 500 L576 150"
                                stroke="url(#lineGradient)"
                                strokeWidth="2"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ duration: 1.5, ease: "easeInOut" }}
                            />
                            {/* Center to Bottom Info */}
                            <motion.path
                                d="M576 500 L576 850"
                                stroke="url(#lineGradient)"
                                strokeWidth="2"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                            />
                            {/* Center to Left Info */}
                            <motion.path
                                d="M576 500 L180 500"
                                stroke="url(#lineGradient)"
                                strokeWidth="2"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
                            />
                            {/* Center to Right Info */}
                            <motion.path
                                d="M576 500 L972 500"
                                stroke="url(#lineGradient)"
                                strokeWidth="2"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.6 }}
                            />
                            <defs>
                                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0)" />
                                    <stop offset="50%" stopColor="rgba(99, 102, 241, 0.5)" />
                                    <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Central Core - Centered at 500px vertical (half of 1000px) */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1], boxShadow: ["0 0 20px rgba(99,102,241,0.3)", "0 0 50px rgba(99,102,241,0.6)", "0 0 20px rgba(99,102,241,0.3)"] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl relative z-20 cursor-default"
                            >
                                <span className="text-white font-bold text-lg tracking-widest">CORE</span>
                                <div className="absolute inset-0 border border-white/30 rounded-full animate-spin-slow w-[140%] h-[140%] -top-[20%] -left-[20%] border-dashed opacity-50" />
                            </motion.div>
                        </div>

                        {/* Principles Nodes - FIXED POSITIONS */}

                        {/* 1. TOP CENTER - User Centered */}
                        <motion.div
                            className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[340px] perspective-1000"
                            initial={{ y: -50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            style={{
                                zIndex: hoveredPrinciple === 0 ? 50 : 30,
                                opacity: hoveredPrinciple !== null && hoveredPrinciple !== 0 ? 0.4 : 1,
                                scale: hoveredPrinciple !== null && hoveredPrinciple !== 0 ? 0.95 : 1
                            }}
                            onMouseEnter={() => setHoveredPrinciple(0)}
                            onMouseLeave={() => setHoveredPrinciple(null)}
                        >
                            <PrincipleNode item={principles[0]} alignment="center" />
                        </motion.div>

                        {/* 2. LEFT - Consistency (Shifted further left to avoid center) */}
                        <motion.div
                            className="absolute top-1/2 left-[2%] -translate-y-1/2 w-[340px] perspective-1000"
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            style={{
                                zIndex: hoveredPrinciple === 1 ? 50 : 30,
                                opacity: hoveredPrinciple !== null && hoveredPrinciple !== 1 ? 0.4 : 1,
                                scale: hoveredPrinciple !== null && hoveredPrinciple !== 1 ? 0.95 : 1
                            }}
                            onMouseEnter={() => setHoveredPrinciple(1)}
                            onMouseLeave={() => setHoveredPrinciple(null)}
                        >
                            <PrincipleNode item={principles[1]} alignment="right" />
                        </motion.div>

                        {/* 3. RIGHT - Accessibility (Shifted further right) */}
                        <motion.div
                            className="absolute top-1/2 right-[2%] -translate-y-1/2 w-[340px] perspective-1000"
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            style={{
                                zIndex: hoveredPrinciple === 2 ? 50 : 30,
                                opacity: hoveredPrinciple !== null && hoveredPrinciple !== 2 ? 0.4 : 1,
                                scale: hoveredPrinciple !== null && hoveredPrinciple !== 2 ? 0.95 : 1
                            }}
                            onMouseEnter={() => setHoveredPrinciple(2)}
                            onMouseLeave={() => setHoveredPrinciple(null)}
                        >
                            <PrincipleNode item={principles[2]} alignment="left" />
                        </motion.div>

                        {/* 4. BOTTOM CENTER - Simplicity */}
                        <motion.div
                            className="absolute bottom-[-30px] left-1/2 -translate-x-1/2 w-[340px] perspective-1000"
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            style={{
                                zIndex: hoveredPrinciple === 3 ? 50 : 30,
                                opacity: hoveredPrinciple !== null && hoveredPrinciple !== 3 ? 0.4 : 1,
                                scale: hoveredPrinciple !== null && hoveredPrinciple !== 3 ? 0.95 : 1
                            }}
                            onMouseEnter={() => setHoveredPrinciple(3)}
                            onMouseLeave={() => setHoveredPrinciple(null)}
                        >
                            <PrincipleNode item={principles[3]} alignment="center" />
                        </motion.div>

                    </div>

                    {/* Mobile/Tablet Stacked Layout (Fallback) */}
                    <div className="lg:hidden space-y-8 relative">
                        {/* Vertical Connecting Line */}
                        <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-indigo-500/0 via-indigo-500/50 to-indigo-500/0 md:left-1/2" />

                        {principles.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false }}
                                transition={{ delay: idx * 0.1 }}
                                className="relative pl-20 md:pl-0 md:flex md:justify-center md:items-center"
                            >
                                {/* Connector Dot */}
                                <div className="absolute left-[26px] top-8 w-3 h-3 rounded-full bg-indigo-500 md:left-1/2 md:-translate-x-1.5 shadow-[0_0_10px_rgba(99,102,241,0.8)] z-10" />

                                <div className="md:w-96">
                                    <PrincipleNode item={item} alignment="left" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= DESIGN TOOLS ================= */}
            <section className="py-24 bg-slate-50 overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 mb-16"
                    >
                        Design Tools We Love
                    </motion.h2>

                    <div className="flex flex-wrap justify-center gap-12 md:gap-20">
                        {tools.map((tool, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: false }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="flex flex-col items-center gap-4 group"
                            >
                                <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center p-4 border border-slate-100 group-hover:shadow-xl group-hover:border-indigo-200 transition-all duration-300">
                                    <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-slate-600 group-hover:text-indigo-600 transition-colors">{tool.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= UI/UX SERVICES (UPDATED WITH ADVANCED 3D & 6 CARDS) ================= */}
            <section className="py-32 bg-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-indigo-950/20 to-slate-900" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            className="text-4xl md:text-5xl font-bold text-white mb-6"
                        >
                            Our UI/UX Services
                        </motion.h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">Comprehensive design solutions tailored to your business needs</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
                                whileHover={{
                                    y: -10,
                                    rotateX: 5,
                                    rotateY: 5,
                                    scale: 1.02,
                                    boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)"
                                }}
                                className="group relative bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 preserve-3d perspective-1000 overflow-hidden"
                            >
                                {/* Background Gradient Shift */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-500" />

                                {/* Light Sweep Effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none z-0" />

                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300 shadow-lg group-hover:shadow-indigo-500/40">
                                        <service.icon className="w-8 h-8 text-indigo-400 group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700 ease-in-out" />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-indigo-300 transition-colors">
                                        {service.title}
                                    </h3>

                                    {/* Animated Underline */}
                                    <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mb-4 group-hover:w-full transition-all duration-500 ease-out" />

                                    <p className="text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors duration-300 group-hover:-translate-y-1 transform">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ================= CTA SECTION ================= */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-700" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-8">Design that speaks for itself.</h2>
                        <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full mb-8" />
                        <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">
                            Let's work together to create experiences that delight your users.
                        </p>
                        <Button
                            to="/contact"
                            variant="primary"
                            className="bg-[#195bac] text-white hover:bg-[#144a8f] px-12 py-5 text-xl font-bold rounded-full shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300"
                        >
                            Start Your Project
                        </Button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default UIUXDesign;
