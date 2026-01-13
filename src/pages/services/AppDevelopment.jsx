import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    Smartphone,
    Globe,
    Layers,
    Code2,
    Rocket,
    ShieldCheck,
    Search,
    PenTool,
    Settings,
    Server,
    Database,
    Cloud,
    GitBranch,
    Box,
    Terminal
} from "lucide-react";
import Button from "../../components/Button";

/* ---------------- ANIMATION CONSTANTS ---------------- */
const floatAnim = {
    animate: {
        y: [0, -15, 0],
        rotate: [0, 1, -1, 0],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

const spinAnim = {
    animate: {
        rotateY: [0, 360],
        transition: {
            duration: 8,
            repeat: Infinity,
            ease: "linear"
        }
    }
};

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

/* ---------------- COMPONENTS ---------------- */

// 3D Tilt Card
const TiltCard = ({ children, className }) => {
    return (
        <motion.div
            className={`relative transform-gpu preserve-3d group ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
            variants={fadeInUp}
            whileHover={{
                rotateX: 5,
                rotateY: -5,
                scale: 1.02,
                z: 50,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            {children}
        </motion.div>
    );
};

/* ---------------- DATA ---------------- */

const appTypes = [
    {
        title: "Native iOS Apps",
        desc: "High-performance applications built specifically for the Apple ecosystem using Swift and SwiftUI.",
        icon: Smartphone,
        color: "from-blue-500 to-indigo-600"
    },
    {
        title: "Native Android Apps",
        desc: "Robust and scalable Android solutions developed with Kotlin for maximum device compatibility.",
        icon: Smartphone,
        color: "from-green-500 to-emerald-600"
    },
    {
        title: "Cross-Platform Apps",
        desc: "Efficient multi-platform apps using Flutter or React Native to reach all users with one codebase.",
        icon: Layers,
        color: "from-purple-500 to-pink-600"
    },
    {
        title: "Progressive Web Apps",
        desc: "Web applications that offer a native-app-like experience with offline capabilities and push notifications.",
        icon: Globe,
        color: "from-orange-500 to-amber-600"
    }
];

const processSteps = [
    { id: 1, title: "Discovery & Strategy", desc: "We analyze your idea, market fit, and technical requirements to build a solid roadmap.", icon: Search },
    { id: 2, title: "UI/UX Design", desc: "Creating intuitive, engaging, and beautiful interfaces that users love to interact with.", icon: PenTool },
    { id: 3, title: "Development", desc: "Writing clean, efficient code using the latest technologies and best practices.", icon: Code2 },
    { id: 4, title: "Testing & QA", desc: "Rigorous testing across devices to ensure bug-free performance and stability.", icon: ShieldCheck },
    { id: 5, title: "Deployment", desc: "Launching your app to the App Store and Play Store with full compliance.", icon: Rocket },
    { id: 6, title: "Maintenance", desc: "Continuous monitoring, updates, and feature enhancements to keep you ahead.", icon: Settings }
];

const capabilities = [
    {
        title: "Scalable Architecture",
        desc: "We build applications that grow with your business using microservices and cloud-native approaches.",
        icon: Box,
        color: "text-blue-400"
    },
    {
        title: "API Development",
        desc: "RESTful and GraphQL APIs that enable seamless integration with other systems and services.",
        icon: Terminal,
        color: "text-green-400"
    },
    {
        title: "Cloud Integration",
        desc: "Deployment and integration with AWS, Google Cloud, Azure, and other cloud platforms.",
        icon: Cloud,
        color: "text-purple-400"
    },
    {
        title: "DevOps & CI/CD",
        desc: "Automated testing, continuous integration, and deployment pipelines for rapid iteration.",
        icon: GitBranch, // Replaced Settings with GitBranch for DevOps/CI/CD relevance
        color: "text-orange-400"
    }
];

const technologies = {
    Mobile: [
        { name: "Swift", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
        { name: "Kotlin", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
        { name: "Flutter", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
        { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" }
    ],
    "Backend & Database": [
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
        { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
        { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" }
    ]
};

const AppDevelopment = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end start"] });
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <>
            {/* ---------------- HERO SECTION ---------------- */}
            <section ref={targetRef} className="relative min-h-[90vh] bg-slate-950 overflow-hidden flex items-center py-20">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

                {/* Floating 3D Orbs */}
                <motion.div
                    animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-20 right-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-20 left-20 w-72 h-72 bg-purple-600/10 rounded-full blur-[80px]"
                />

                <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <div className="inline-block px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-semibold mb-8 backdrop-blur-md">
                            FUTURE-READY APPLICATIONS
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                            App <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Development</span>
                        </h1>
                        <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
                            We build high-performance, scalable applications that transform your ideas into digital solutions users love.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button to="/contact" variant="primary" className="text-lg px-8 py-4 shadow-[0_0_30px_-5px_rgba(99,102,241,0.4)] hover:shadow-[0_0_50px_-5px_rgba(99,102,241,0.6)]">
                                Start a Project
                            </Button>
                            <Button to="/services" variant="outline" className="text-lg px-8 py-4 border-slate-700 text-white hover:bg-white/5">
                                Back to Services
                            </Button>
                        </div>
                    </motion.div>

                    {/* 3D Visual */}
                    <motion.div
                        style={{ y: heroY, opacity: heroOpacity }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative hidden lg:block perspective-1000"
                    >
                        <motion.div
                            variants={floatAnim}
                            animate="animate"
                            className="relative z-10"
                        >
                            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
                                {/* Abstract Mobile Mockups Composition */}
                                <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-gradient-to-br from-slate-800 to-black rounded-[40px] border border-slate-700 shadow-2xl p-4 transform rotate-[-10deg] flex flex-col overflow-hidden">
                                    <div className="w-full h-8 bg-slate-800 rounded-full mb-4 opacity-50" />
                                    <div className="flex-1 bg-indigo-500/10 rounded-2xl border border-white/5 relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 w-3/4 h-3/4 bg-gradient-to-br from-indigo-900/90 to-purple-900/90 backdrop-blur-xl rounded-[40px] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] p-6 transform rotate-[5deg]">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="w-12 h-12 rounded-full bg-white/10" />
                                        <div className="w-24 h-4 rounded-full bg-white/10" />
                                    </div>
                                    <div className="space-y-4">
                                        <div className="w-full h-32 rounded-2xl bg-white/5 animate-pulse" />
                                        <div className="w-full h-4 rounded-full bg-white/5" />
                                        <div className="w-2/3 h-4 rounded-full bg-white/5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* ---------------- APPLICATION TYPES ---------------- */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Application Types We Build</h2>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Tailored solutions for every platform and user base.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {appTypes.map((app, idx) => (
                            <TiltCard key={idx} className="h-full">
                                <div className="bg-white rounded-3xl p-8 h-full border border-slate-100 shadow-lg relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-50 to-slate-100 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />

                                    <motion.div
                                        variants={floatAnim}
                                        animate="animate"
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${app.color} flex items-center justify-center text-white mb-6 relative z-10 shadow-lg`}
                                    >
                                        <app.icon className="w-8 h-8" />
                                    </motion.div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{app.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{app.desc}</p>
                                </div>
                            </TiltCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------- PROCESS SECTION (TIMELINE) ---------------- */}
            <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Development Process</h2>
                        <p className="text-xl text-slate-400">A streamlined journey from concept to launch.</p>
                    </div>

                    <div className="relative max-w-5xl mx-auto">
                        {/* Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 hidden md:block opacity-30" />
                        <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 md:hidden opacity-30" />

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
                                                className="w-14 h-14 rounded-full bg-slate-900 border-4 border-indigo-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(79,70,229,0.5)]"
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
                                                    boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.4)",
                                                    borderColor: "rgba(99, 102, 241, 0.8)"
                                                }}
                                                className="group p-8 rounded-3xl bg-white/5 border border-white/10 transition-all duration-300 backdrop-blur-sm relative overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-indigo-900/40 group-hover:via-purple-900/20 group-hover:to-cyan-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                                                {/* 3. Icon Interaction & Number */}
                                                <div className="relative z-10">
                                                    <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-indigo-300 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        Step 0{idx + 1}
                                                    </span>

                                                    <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                        <div className="relative">
                                                            <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                                                            <step.icon className="w-8 h-8 text-indigo-400 group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />
                                                        </div>

                                                        <div className="relative">
                                                            <h3 className="text-2xl font-bold text-white group-hover:text-indigo-100 transition-colors">
                                                                {step.title}
                                                            </h3>
                                                            {/* Title Underline Animation */}
                                                            <span className={`absolute -bottom-1 h-0.5 bg-indigo-500 transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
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

            {/* ---------------- TECHNICAL CAPABILITIES (ENHANCED) ---------------- */}
            <section className="py-32 relative bg-slate-950 overflow-hidden">
                {/* Dark Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-24">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            className="text-4xl md:text-6xl font-bold text-white mb-6"
                        >
                            Technical Capabilities
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-slate-400 max-w-2xl mx-auto"
                        >
                            Our expertise spans the entire technology stack, ensuring robust and scalable solutions.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {capabilities.map((cap, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    rotateX: 5,
                                    boxShadow: "0 20px 40px -10px rgba(79, 70, 229, 0.3)"
                                }}
                                className="relative group perspective-1000 transform-gpu"
                            >
                                <div className="h-full bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 flex flex-col items-center text-center hover:bg-slate-800/50 transition-colors group-hover:border-indigo-500/50">
                                    {/* Icon Container with continuous float */}
                                    <motion.div
                                        animate={{
                                            y: [0, -8, 0],
                                            rotate: [0, 2, -2, 0]
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: idx * 0.5 // stagger floats
                                        }}
                                        className={`w-20 h-20 rounded-2xl bg-slate-800 flex items-center justify-center mb-8 border border-white/5 shadow-2xl group-hover:shadow-indigo-500/20 group-hover:scale-110 transition-all duration-300`}
                                    >
                                        <cap.icon className={`w-10 h-10 ${cap.color}`} />
                                    </motion.div>

                                    <h3 className="text-2xl font-bold text-white mb-4">{cap.title}</h3>
                                    <p className="text-slate-400 leading-relaxed font-light">{cap.desc}</p>

                                    {/* Decoration */}
                                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------- TECHNOLOGIES ---------------- */}
            <section className="py-32 bg-slate-950 text-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl md:text-6xl font-bold text-center mb-24">Technologies We Use</h2>

                    <div className="grid lg:grid-cols-2 gap-16">
                        {Object.entries(technologies).map(([category, items], idx) => (
                            <div key={idx} className="bg-white/5 rounded-[40px] p-10 border border-white/5 hover:border-white/10 transition-colors">
                                <h3 className="text-2xl font-bold mb-10 text-center flex items-center justify-center gap-3">
                                    {category === 'Mobile' ? <Smartphone className="text-indigo-400" /> : <Database className="text-cyan-400" />}
                                    {category}
                                </h3>
                                <div className="grid grid-cols-2 gap-8">
                                    {items.map((tech, i) => (
                                        <div key={i} className="flex flex-col items-center justify-center p-6 bg-black/20 rounded-2xl group hover:bg-black/40 transition-colors">
                                            <div className="w-16 h-16 relative perspective-1000 mb-4">
                                                <motion.img
                                                    variants={spinAnim}
                                                    animate="animate"
                                                    src={tech.logo}
                                                    alt={tech.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <span className="font-semibold text-slate-300">{tech.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------- CTA SECTION ---------------- */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 animate-gradient-xy" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                    >
                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
                            Ready to build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">amazing?</span>
                        </h2>
                        <p className="text-xl text-indigo-200 mb-12 max-w-2xl mx-auto">
                            Let's turn your vision into a reality with our expert development team.
                        </p>
                        <Button
                            to="/contact"
                            variant="primary"
                            className="bg-white text-indigo-900 hover:bg-indigo-50 px-12 py-5 text-xl font-bold shadow-2xl hover:scale-105 transition-transform"
                        >
                            Start Your Project
                        </Button>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default AppDevelopment;
