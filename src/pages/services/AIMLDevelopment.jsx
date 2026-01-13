import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import {
    Brain,
    LineChart,
    Eye,
    MessageSquare,
    Sparkles,
    Search,
    PenTool,
    FlaskConical,
    Code2,
    Rocket,
    RefreshCw,
    Database,
    Target,
    ShieldCheck,
    Scale,
    ArrowRight,
    Cpu,
    Network,
    Bot,
    Binary
} from 'lucide-react';
import Button from '../../components/Button';

// ---------------- DATA ---------------- //

const services = [
    {
        title: "Predictive Analytics",
        description: "Leverage historical data to predict future outcomes and trends for informed decision-making.",
        icon: LineChart,
        points: ["Forecasting Models", "Trend Analysis", "Pattern Recognition", "Risk Assessment"]
    },
    {
        title: "Computer Vision",
        description: "Enable machines to interpret and understand visual information from images and videos.",
        icon: Eye,
        points: ["Image Recognition", "Object Detection", "Facial Recognition", "Video Analysis"]
    },
    {
        title: "Natural Language Processing",
        description: "Process and analyze human language to extract insights and enable human-computer interaction.",
        icon: MessageSquare,
        points: ["Sentiment Analysis", "Chatbots", "Text Classification", "Language Translation"]
    },
    {
        title: "Recommendation Systems",
        description: "Personalized content and product recommendations to enhance user experience and engagement.",
        icon: Sparkles,
        points: ["Collaborative Filtering", "Content-Based Filtering", "Hybrid Systems", "Real-time Recommendations"]
    }
];

const process = [
    {
        title: "Discovery",
        description: "At this initial stage, our AI experts thoroughly understand your business problems, existing data and processes, and current challenges you face to identify areas of value creation with AI and define use cases along with business opportunities to guide AI development.",
        icon: Search
    },
    {
        title: "Design",
        description: "At this stage, our expert AI developers identify the tech stack to be used and feature set to be developed, including a working prototype for better visualization and further testing to ensure vision alignment.",
        icon: PenTool
    },
    {
        title: "Proof of Concept",
        description: "As a leading artificial intelligence software development company, we prioritize AI model viability through robust testing and efficiently train and tune these advanced algorithms for reliable performance.",
        icon: FlaskConical
    },
    {
        title: "Development",
        description: "We build and implement the complete AI solution, integrating it with your existing systems and ensuring scalability for future needs.",
        icon: Code2
    },
    {
        title: "Deployment",
        description: "We deploy the AI solution into your production environment with proper monitoring and maintenance protocols in place.",
        icon: Rocket
    },
    {
        title: "Optimization",
        description: "Continuous improvement of your AI models with new data and feedback to ensure peak performance and relevance.",
        icon: RefreshCw
    }
];

const whyChooseUs = [
    {
        title: "Data Expertise",
        description: "Deep expertise in data preprocessing, feature engineering, and data pipeline development.",
        icon: Database
    },
    {
        title: "Model Accuracy",
        description: "Focus on building highly accurate models with rigorous validation and testing methodologies.",
        icon: Target
    },
    {
        title: "Ethical AI",
        description: "Commitment to developing fair, transparent, and unbiased AI solutions.",
        icon: ShieldCheck
    },
    {
        title: "Scalable Solutions",
        description: "Building AI systems that can scale with your business growth and evolving needs.",
        icon: Scale
    }
];

const technologies = {
    frameworks: [
        { name: "TensorFlow", icon: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg" },
        { name: "PyTorch", icon: "https://upload.wikimedia.org/wikipedia/commons/1/10/PyTorch_logo_icon.svg" },
        { name: "Keras", icon: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Keras_logo.svg" },
        { name: "Scikit-learn", icon: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg" }
    ],
    languages: [
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "R", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg" },
        { name: "Julia", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg" },
        { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" }
    ]
};

// ---------------- COMPONENTS ---------------- //

const AIMLDevelopment = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll();

    // Parallax & Hero Animations
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    return (
        <div className="bg-slate-950 text-white overflow-hidden font-sans selection:bg-emerald-500/30">

            {/* ================= HERO SECTION ================= */}
            <section ref={targetRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 bg-[#020617]">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                    {/* Animated Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0596691a_1px,transparent_1px),linear-gradient(to_bottom,#0596691a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                </div>

                {/* Animated Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(30)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute bg-emerald-400/30 rounded-full blur-[1px]"
                            style={{
                                width: Math.random() * 3 + 1 + 'px',
                                height: Math.random() * 3 + 1 + 'px',
                                top: Math.random() * 100 + '%',
                                left: Math.random() * 100 + '%',
                            }}
                            animate={{
                                y: [0, -100, 0],
                                opacity: [0, 0.8, 0],
                                scale: [0, 1.5, 0]
                            }}
                            transition={{
                                duration: Math.random() * 5 + 5,
                                repeat: Infinity,
                                ease: "linear",
                                delay: Math.random() * 5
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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 font-semibold text-sm mb-6 backdrop-blur-md">
                            <Brain className="w-4 h-4" />
                            <span>Intelligent Solutions</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            AI & ML <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">
                                Development
                            </span>
                        </h1>

                        <p className="text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                            We build intelligent systems that learn from data, automate processes, and unlock new opportunities for your business.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button to="/contact" variant="primary" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] border-0">
                                Start a Project
                            </Button>
                            <Button to="/services" variant="outline" className="border-white/10 text-white hover:bg-white/5 px-8 py-4 text-lg">
                                ← Back to Services
                            </Button>
                        </div>
                    </motion.div>

                    {/* 3D Visual - Hologram Effect */}
                    <motion.div
                        style={{ y: heroY, opacity: heroOpacity }}
                        className="relative hidden lg:block perspective-1000"
                    >
                        <motion.div
                            animate={{ rotateY: [0, 5, 0], rotateX: [0, -5, 0], y: [0, -15, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-20 w-full max-w-md mx-auto"
                        >
                            {/* Hologram Base */}
                            <div className="relative aspect-square bg-gradient-to-br from-slate-900/80 to-slate-950/80 rounded-full border border-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.2)] backdrop-blur-sm overflow-hidden flex items-center justify-center group">

                                {/* Scanning Line */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent h-[200%] w-full animate-[scan_4s_ease-in-out_infinite]" />

                                {/* Central Brain/AI Icon */}
                                <div className="relative z-10">
                                    <Brain className="w-48 h-48 text-emerald-400/80 drop-shadow-[0_0_30px_rgba(52,211,153,0.6)]" />

                                    {/* Orbiting Elements */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-4 h-4 bg-teal-400 rounded-full blur-[2px]" />
                                        <div className="absolute bottom-10 right-0 w-3 h-3 bg-cyan-400 rounded-full blur-[1px]" />
                                    </motion.div>
                                </div>

                                {/* Data Rings */}
                                <div className="absolute inset-4 border border-emerald-500/20 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
                                <div className="absolute inset-12 border border-dashed border-teal-500/20 rounded-full animate-[spin_15s_linear_infinite]" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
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
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">AI & ML Services</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Comprehensive artificial intelligence and machine learning solutions tailored to your business needs</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -10, rotateX: 2, rotateY: 2 }}
                                className="group relative perspective-1000"
                            >
                                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-emerald-500/30 hover:shadow-[0_10px_40px_-10px_rgba(16,185,129,0.3)] transition-all duration-300 h-full">
                                    <div className="w-14 h-14 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <service.icon className="w-7 h-7 text-emerald-400" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors">{service.title}</h3>
                                    <p className="text-slate-400 mb-6 leading-relaxed">{service.description}</p>

                                    <ul className="space-y-3">
                                        {service.points.map((point, pIdx) => (
                                            <motion.li
                                                key={pIdx}
                                                initial={{ opacity: 0.8, x: 0 }}
                                                whileHover={{ x: 5, color: "#34d399" }} // emerald-400
                                                className="flex items-center text-sm text-slate-300"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-3" />
                                                {point}
                                            </motion.li>
                                        ))}
                                    </ul>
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
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Our AI Development Process</h2>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Neon Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-teal-500 to-emerald-500 opacity-30 box-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />

                        <div className="space-y-12 md:space-y-24">
                            {process.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node / Icon Marker */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(16, 185, 129, 0.4)", "0 0 0 20px rgba(16, 185, 129, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-slate-900 border-4 border-emerald-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(16,185,129,0.4)] z-20"
                                            >
                                                <step.icon className={`w-6 h-6 text-emerald-400`} />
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
                                                    boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.4)",
                                                    borderColor: "rgba(16, 185, 129, 0.8)"
                                                }}
                                                className="bg-slate-800/50 backdrop-blur-sm border border-white/10 p-8 rounded-3xl transition-colors duration-300 relative group overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-teal-500/0 to-green-500/0 group-hover:from-emerald-900/40 group-hover:via-teal-900/20 group-hover:to-green-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                                                {/* 3. Icon Interaction & Number */}
                                                <div className="relative z-10">
                                                    <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-emerald-300 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        Step 0{idx + 1}
                                                    </span>

                                                    <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                        <div className="relative">
                                                            <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                                                            <step.icon className={`w-8 h-8 text-emerald-400 group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110`} />
                                                        </div>

                                                        <div className="relative">
                                                            <h3 className={`text-2xl font-bold text-white group-hover:text-emerald-100 transition-colors`}>
                                                                {step.title}
                                                            </h3>
                                                            {/* Title Underline Animation */}
                                                            <span className={`absolute -bottom-1 h-0.5 bg-emerald-500 transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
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

            {/* ================= WHY CHOOSE US ================= */}
            <section className="py-32 relative overflow-hidden bg-slate-950">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(16,185,129,0.05),transparent_70%)] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Choose Our AI/ML Services?</h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">We deliver cutting-edge AI solutions with a focus on practical business value</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {whyChooseUs.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.8,
                                    delay: idx * 0.2,
                                    ease: "easeOut"
                                }}
                                whileHover={{
                                    y: -15,
                                    scale: 1.02,
                                }}
                                className={`relative group ${idx % 2 === 0 ? 'lg:mt-12' : 'lg:-mt-12'}`} // Staggered layout on large screens
                            >
                                {/* Expanding Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative h-full bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-8 overflow-hidden hover:border-emerald-500/30 transition-all duration-300 flex flex-col items-center text-center">

                                    {/* Glowing Icon Orb */}
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl group-hover:bg-emerald-500/40 transition-all duration-500" />
                                        <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full border border-white/10 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-2xl">
                                            <item.icon className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:translate-z-10 transition-transform duration-300">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                                        {item.description}
                                    </p>

                                    {/* Bottom Aesthetic Line */}
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TECHNOLOGIES ================= */}
            <section className="py-24 bg-slate-900/30">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16">Technologies We Use</h2>

                    <div className="space-y-16">
                        {/* Frameworks */}
                        <div>
                            <h3 className="text-lg font-semibold text-emerald-400 mb-8 tracking-wider uppercase">AI Frameworks</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.frameworks.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -10, rotate: 5 }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 4, repeat: Infinity, delay: idx * 0.5 } }}
                                        className="w-32 h-32 bg-white/5 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-4 border border-white/10 hover:border-emerald-500/50 hover:bg-white/10 transition-all cursor-pointer"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 mb-3 object-contain" />
                                        <span className="text-sm font-medium text-slate-300">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Languages */}
                        <div>
                            <h3 className="text-lg font-semibold text-emerald-400 mb-8 tracking-wider uppercase">Programming Languages</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.languages.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -10, rotate: -5 }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 4, repeat: Infinity, delay: idx * 0.5 + 1 } }}
                                        className="w-32 h-32 bg-white/5 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-4 border border-white/10 hover:border-emerald-500/50 hover:bg-white/10 transition-all cursor-pointer"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 mb-3 object-contain" />
                                        <span className="text-sm font-medium text-slate-300">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-32 relative text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-emerald-950/30" />
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to harness the power of AI?</h2>
                        <p className="text-xl text-slate-400 mb-10">Let's work together to build intelligent solutions that transform your business.</p>

                        <Button
                            to="/contact"
                            className="bg-emerald-500 text-slate-950 hover:bg-emerald-400 px-10 py-5 text-lg font-bold rounded-full shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] hover:scale-105 transition-transform"
                        >
                            Start Your Project
                        </Button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default AIMLDevelopment;
