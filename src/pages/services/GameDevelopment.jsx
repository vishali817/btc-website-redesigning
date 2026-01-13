import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Gamepad2,
    Monitor,
    Smartphone,
    Glasses,
    Globe,
    ChevronRight,
    Boxes,
    Cpu,
    Layers,
    Zap,
    Rocket,
    Crosshair,
    Trophy,
    Users,
    Code2,
    Palette,
    Lightbulb,
    Wifi
} from 'lucide-react';
import Button from '../../components/Button';

import cocos2dIcon from "../../assets/tech/cocos2d.png";

// ---------------- DATA ---------------- //

const platforms = [
    {
        id: "mobile",
        title: "Mobile Games",
        desc: "Engaging games designed for iOS and Android with touch-friendly controls and monetization strategies.",
        icon: Smartphone,
        color: "from-pink-500 to-rose-500",
        features: ["Free-to-play models", "In-app purchases", "Ad integration", "Social features"]
    },
    {
        id: "pc",
        title: "PC & Console Games",
        desc: "Immersive experiences for PC, PlayStation, Xbox, and Nintendo platforms with high-end graphics.",
        icon: Gamepad2,
        color: "from-blue-500 to-indigo-500",
        features: ["High-fidelity graphics", "Controller support", "Achievement systems", "Online multiplayer"]
    },
    {
        id: "vr",
        title: "AR/VR Games",
        desc: "Cutting-edge augmented and virtual reality experiences that blend digital and physical worlds.",
        icon: Glasses,
        color: "from-purple-500 to-violet-500",
        features: ["Immersive environments", "Motion controls", "3D spatial audio", "Room-scale experiences"]
    },
    {
        id: "web",
        title: "Web Games",
        desc: "Browser-based games that run instantly without downloads, perfect for casual and social gaming.",
        icon: Globe,
        color: "from-emerald-500 to-teal-500",
        features: ["Instant play", "Cross-platform", "Social integration", "Progressive Web App support"]
    }
];

const process = [
    {
        title: "Concept & Design",
        description: "We transform your game idea into a detailed design document with mechanics, story, and visual direction.",
        icon: Lightbulb,
        color: "text-amber-400"
    },
    {
        title: "Prototyping",
        description: "Rapid prototyping to test core gameplay mechanics and validate the fun factor before full production.",
        icon: Boxes,
        color: "text-blue-400"
    },
    {
        title: "Art Production",
        description: "Creating stunning visuals, characters, environments, and animations that bring your game world to life.",
        icon: Palette,
        color: "text-pink-400"
    },
    {
        title: "Development",
        description: "Building the game with clean, optimized code using industry-standard engines and frameworks.",
        icon: Code2,
        color: "text-purple-400"
    },
    {
        title: "Testing & QA",
        description: "Comprehensive testing across devices to ensure smooth performance and bug-free gameplay.",
        icon: Crosshair,
        color: "text-red-400"
    },
    {
        title: "Launch & Support",
        description: "Deployment to platforms and ongoing support with updates, content expansions, and community management.",
        icon: Rocket,
        color: "text-emerald-400"
    }
];

const services = [
    {
        title: "Game Design",
        description: "Crafting compelling gameplay mechanics, narratives, and balanced progression systems.",
        icon: Lightbulb,
        highlight: "Core Creative"
    },
    {
        title: "2D/3D Art",
        description: "Creating stunning visuals from concept art to final assets, animations, and VFX.",
        icon: Palette,
        highlight: "Visuals"
    },
    {
        title: "Multiplayer Networking",
        description: "Building seamless online experiences with matchmaking, leaderboards, and real-time sync.",
        icon: Wifi,
        highlight: "Online"
    },
    {
        title: "Porting & Optimization",
        description: "Adapting games for different platforms with performance optimization for various hardware.",
        icon: Zap,
        highlight: "Performance"
    }
];

// Reusing useCases for background images mapping
const useCases = [
    {
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=2070&auto=format" // Design
    },
    {
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format" // Art
    },
    {
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format" // Networking
    },
    {
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format" // Porting/Optimization
    }
];

const technologies = {
    engines: [
        { name: "Unity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg" },
        { name: "Unreal Engine", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unrealengine/unrealengine-original.svg" },
        { name: "Godot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/godot/godot-original.svg" },
        { name: "Cocos2d", icon: cocos2dIcon }
    ],
    programming: [
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
        { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" }
    ]
};

// ---------------- COMPONENTS ---------------- //

const GameDevelopment = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div className="bg-slate-950 text-white overflow-hidden font-sans selection:bg-purple-500/30">

            {/* ================= HERO SECTION ================= */}
            <section ref={targetRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 bg-[#0B0F19]">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
                    <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
                    <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse delay-1000" />
                </div>

                {/* Animated Particles (CSS based for performance) */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute bg-white/20 rounded-full"
                            style={{
                                width: Math.random() * 4 + 1 + 'px',
                                height: Math.random() * 4 + 1 + 'px',
                                top: Math.random() * 100 + '%',
                                left: Math.random() * 100 + '%',
                            }}
                            animate={{
                                y: [0, -100, 0],
                                opacity: [0, 1, 0],
                                scale: [0, 1.5, 0]
                            }}
                            transition={{
                                duration: Math.random() * 5 + 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: Math.random() * 2
                            }}
                        />
                    ))}
                </div>

                <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 font-semibold text-sm mb-6 backdrop-blur-md">
                            <Gamepad2 className="w-4 h-4" />
                            <span>Interactive Entertainment</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Game <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                                Development
                            </span>
                        </h1>

                        <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                            Creating immersive, engaging, and high-performance games for mobile, PC, and web. We blend creativity with technical expertise to bring extraordinary worlds to life.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button to="/contact" variant="primary" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg shadow-[0_0_20px_-5px_rgba(147,51,234,0.5)] border-0">
                                Start Your Project
                            </Button>
                            <Button to="/services" variant="outline" className="border-white/10 text-white hover:bg-white/5 px-8 py-4 text-lg">
                                ← Back to Services
                            </Button>
                        </div>
                    </motion.div>

                    {/* 3D Visual */}
                    <motion.div
                        style={{ y: heroY, opacity: heroOpacity }}
                        className="relative hidden lg:block perspective-1000"
                    >
                        {/* Floating Game Elements */}
                        <motion.div
                            animate={{ rotateY: [0, 10, 0], rotateX: [0, -5, 0], y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-20 w-full max-w-md mx-auto"
                        >
                            {/* Abstract Controller Shape */}
                            <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] border border-white/10 shadow-2xl p-8 backdrop-blur-xl overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-50" />

                                {/* Screen Glow */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-indigo-500/20 rounded-2xl blur-xl animate-pulse" />

                                {/* UI Elements inside */}
                                <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-4">
                                    <Gamepad2 className="w-24 h-24 text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                                    <div className="h-2 w-32 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            animate={{ width: ["0%", "100%"] }}
                                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                                        />
                                    </div>
                                    <div className="text-xs font-mono text-purple-300">LOADING ASSETS...</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Particles / Cubes */}
                        <motion.div
                            animate={{ y: [0, 30, 0], rotate: [0, 45, 0] }}
                            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                            className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl opacity-80 blur-md"
                        />
                        <motion.div
                            animate={{ y: [0, -40, 0], rotate: [0, -45, 0] }}
                            transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                            className="absolute bottom-10 -left-10 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full opacity-60 blur-md"
                        />
                    </motion.div>
                </div>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
            </section>

            {/* ================= PLATFORMS SECTION ================= */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Game Platforms We Develop For</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {platforms.map((platform, idx) => (
                            <motion.div
                                key={platform.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -15, rotateX: 5, zIndex: 10 }}
                                className="group relative perspective-1000"
                            >
                                <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 group-hover:bg-slate-900 group-hover:border-purple-500/30 group-hover:shadow-[0_0_50px_rgba(139,92,246,0.15)] overflow-hidden">
                                    {/* Hover Gradient BG */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    <div className="relative z-10">
                                        <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                                            <platform.icon className="w-8 h-8 text-white" />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-3">{platform.title}</h3>
                                        <p className="text-slate-400 text-sm mb-6 leading-relaxed group-hover:text-white/90 transition-colors">
                                            {platform.desc}
                                        </p>

                                        <ul className="space-y-2">
                                            {platform.features.map((feature, i) => (
                                                <li key={i} className="flex items-center text-xs font-semibold text-slate-500 group-hover:text-white transition-colors">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-2" />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= PROCESS SECTION (TIMELINE) ================= */}
            <section className="py-32 bg-slate-900/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay" />
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Game Development Process</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">From concept to launch, we follow a rigorous pipeline to ensure quality and performance.</p>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Neon Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-blue-500 to-purple-500 opacity-30 box-shadow-[0_0_15px_rgba(168,85,247,0.5)]" />

                        <div className="space-y-12 md:space-y-24">
                            {process.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node / Icon Marker */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(168, 85, 247, 0.4)", "0 0 0 20px rgba(168, 85, 247, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-slate-900 border-4 border-purple-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(168,85,247,0.4)] z-20"
                                            >
                                                <step.icon className={`w-6 h-6 ${step.color}`} />
                                            </motion.div>
                                        </div>

                                        {/* Content Side with 3D Hover Context */}
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                                            viewport={{ once: false, margin: "-100px" }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                            className={`ml-24 md:ml-0 md:w-[42%] ${isEven ? 'md:text-right' : 'md:text-left'} perspective-1000`}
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
                                                    boxShadow: "0 25px 50px -12px rgba(168, 85, 247, 0.4)",
                                                    borderColor: "rgba(168, 85, 247, 0.8)"
                                                }}
                                                className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl transition-colors duration-300 relative group overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-blue-500/0 to-pink-500/0 group-hover:from-purple-900/40 group-hover:via-blue-900/20 group-hover:to-pink-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                                                {/* 3. Icon Interaction & Number */}
                                                <div className="relative z-10">
                                                    <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-purple-300 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        Step 0{idx + 1}
                                                    </span>

                                                    <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                        <div className="relative">
                                                            <div className="absolute inset-0 bg-purple-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                                                            <step.icon className={`w-8 h-8 ${step.color} group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110`} />
                                                        </div>

                                                        <div className="relative">
                                                            <h3 className={`text-2xl font-bold text-white group-hover:text-purple-100 transition-colors`}>
                                                                {step.title}
                                                            </h3>
                                                            {/* Title Underline Animation */}
                                                            <span className={`absolute -bottom-1 h-0.5 bg-purple-500 transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
                                                        </div>
                                                    </div>

                                                    <p className="text-slate-400 group-hover:text-slate-200 transition-all duration-300 leading-relaxed transform group-hover:translate-x-1">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        </motion.div>

                                        <div className="hidden md:block md:w-[42%]" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= SERVICES SECTION ================= */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Game Development Services</h2>
                        <p className="text-slate-400">Specialized expertise ensuring your game stands out in a crowded market.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                className="group relative bg-slate-900 border border-white/10 rounded-3xl p-8 overflow-hidden hover:border-purple-500/50 transition-colors duration-300"
                            >
                                {/* Background Image with Overlay */}
                                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent z-10" />
                                    {/* Use diverse images based on index if available, or fallbacks */}
                                    <img
                                        src={useCases[idx]?.image || "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format"}
                                        alt=""
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                                    />
                                </div>

                                <div className="relative z-20">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold mb-4 border border-purple-500/20">
                                        <Trophy className="w-3 h-3" />
                                        {service.highlight}
                                    </div>

                                    <div className="mb-6 w-14 h-14 bg-slate-800/80 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-purple-600 group-hover:border-purple-500 transition-colors duration-300 shadow-lg">
                                        <service.icon className="w-7 h-7 text-white" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-300 leading-relaxed max-w-md">
                                        {service.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TECHNOLOGIES SECTION ================= */}
            <section className="py-24 relative overflow-hidden bg-slate-900/30">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Technologies We Use</h2>
                        <p className="text-slate-400">Industry-standard engines and tools for AAA quality.</p>
                    </motion.div>

                    {/* Game Engines Subsection */}
                    <div className="mb-16">
                        <h3 className="text-2xl font-bold text-white mb-8 inline-block border-b-2 border-purple-500 pb-2">Game Engines</h3>
                        <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
                            {technologies.engines.map((tech, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ y: -10 }}
                                    className="group relative"
                                >
                                    <div className="w-28 h-28 bg-slate-800/40 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-slate-800 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all duration-300 p-4">
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 object-contain filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] group-hover:brightness-110 transition-all" />
                                        <span className="text-sm font-semibold text-slate-300 group-hover:text-white">{tech.name}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Programming Subsection */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-8 inline-block border-b-2 border-blue-500 pb-2">Programming</h3>
                        <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
                            {technologies.programming.map((tech, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    whileHover={{ y: -10 }}
                                    className="group relative"
                                >
                                    <div className="w-28 h-28 bg-slate-800/40 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-slate-800 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-300 p-4">
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 object-contain filter drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] group-hover:brightness-110 transition-all" />
                                        <span className="text-sm font-semibold text-slate-300 group-hover:text-white">{tech.name}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-32 relative overflow-hidden flex items-center justify-center">
                {/* Visual Effects */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-purple-900/20" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-white/10 p-12 rounded-[3rem] shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Create an Amazing Game?</h2>
                        <p className="text-xl text-slate-300 mb-10 leading-relaxed">
                            Let's build something extraordinary together. From concept to launch, we are your partners in game development.
                        </p>

                        <Button
                            to="/contact"
                            variant="primary"
                            className="bg-white text-purple-900 hover:bg-purple-50 px-10 py-5 text-lg font-bold shadow-xl hover:scale-105 transition-transform duration-300"
                        >
                            Start Your Game Project
                        </Button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default GameDevelopment;
