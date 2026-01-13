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

const aiCapabilities = [
    {
        title: "Machine Learning Models",
        description: "Custom ML models built for prediction, classification, and automation.",
        icon: Brain,
        tags: ["Prediction", "Classification", "Automation"]
    },
    {
        title: "Natural Language Processing",
        description: "Chatbots, sentiment analysis, and language intelligence solutions.",
        icon: MessageSquare,
        tags: ["Chatbots", "Sentiment Analysis", "NLP"]
    },
    {
        title: "Computer Vision",
        description: "Image recognition, object detection, and video analytics.",
        icon: Eye,
        tags: ["Image Recognition", "Object Detection", "Video Analytics"]
    },
    {
        title: "AI Automation",
        description: "Workflow automation powered by intelligent decision systems.",
        icon: Bot,
        tags: ["Workflow Automation", "Decision Systems", "Smart Process"]
    }
];

// ---------------- COMPONENTS ---------------- //

const AIMLDevelopment = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll();

    // Parallax & Hero Animations
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    return (
        <div className="bg-[#e9f4ff] text-slate-900 overflow-hidden font-sans selection:bg-[#195bac]/30">

            {/* ================= HERO SECTION ================= */}
            <section ref={targetRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 bg-[#e9f4ff]">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#195bac]/10 via-[#e9f4ff] to-[#e9f4ff]" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                    {/* Animated Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#195bac0a_1px,transparent_1px),linear-gradient(to_bottom,#195bac0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                </div>

                {/* Animated Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(30)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute bg-[#195bac]/20 rounded-full blur-[1px]"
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
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-[#195bac]/10 border border-[#195bac]/20 text-[#195bac] text-sm font-semibold tracking-wider mb-6 backdrop-blur-md">
                            FUTURE INTELLIGENCE
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight leading-tight">
                            AI & Machine Learning <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#195bac] via-blue-500 to-[#195bac] animate-gradient-x">
                                Solutions
                            </span>
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
                            Empower your business with predictive models, natural language processing, and automated decision-making systems.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <Button href="#contact" variant="primary" className="bg-[#195bac] hover:bg-[#144a8f] text-white px-8 py-4 text-lg shadow-lg hover:shadow-[#195bac]/20">
                                Start Your AI Journey
                            </Button>
                            <Button href="#capabilities" variant="outline" className="border-[#195bac] text-[#195bac] hover:bg-[#195bac] hover:text-white px-8 py-4 text-lg bg-transparent">
                                Our Capabilities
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
                            <div className="relative aspect-square bg-gradient-to-br from-blue-50/80 to-blue-100/80 rounded-full border border-[#195bac]/20 shadow-[0_0_100px_rgba(25,91,172,0.2)] backdrop-blur-sm overflow-hidden flex items-center justify-center group">

                                {/* Scanning Line */}
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#195bac]/10 to-transparent h-[200%] w-full animate-[scan_4s_ease-in-out_infinite]" />

                                {/* Central Brain/AI Icon */}
                                <div className="relative z-10">
                                    <Brain className="w-48 h-48 text-[#195bac]/80 drop-shadow-[0_0_30px_rgba(25,91,172,0.6)]" />

                                    {/* Orbiting Elements */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-4 h-4 bg-blue-400 rounded-full blur-[2px]" />
                                        <div className="absolute bottom-10 right-0 w-3 h-3 bg-blue-500 rounded-full blur-[1px]" />
                                    </motion.div>
                                </div>

                                {/* Data Rings */}
                                <div className="absolute inset-4 border border-[#195bac]/20 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
                                <div className="absolute inset-12 border border-dashed border-blue-500/20 rounded-full animate-[spin_15s_linear_infinite]" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bottom Fade */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#e9f4ff] to-transparent pointer-events-none" />
            </section>

            {/* ================= CAPABILITIES SECTION ================= */}
            <section id="capabilities" className="py-24 relative overflow-hidden bg-white">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Core Capabilities</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">Leveraging cutting-edge algorithms to solve complex business problems.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {aiCapabilities.map((cap, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -10 }}
                                className="group bg-white border border-[#195bac]/10 p-8 rounded-3xl hover:shadow-2xl hover:border-[#195bac]/30 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 text-[#195bac]">
                                        <cap.icon size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-4">{cap.title}</h3>
                                    <p className="text-slate-600 leading-relaxed mb-6">{cap.description}</p>
                                    <ul className="space-y-2">
                                        {cap.tags.map((tag, i) => (
                                            <li key={i} className="flex items-center text-sm text-slate-500">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#195bac]/50 mr-2"></div>
                                                {tag}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= BENEFITS SECTION ================= */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-slate-900 leading-tight">
                                Transform Data into <br />
                                <span className="text-[#195bac]">Predictive Power</span>
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#195bac] shrink-0">
                                        <BrainCircuit size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Intelligent Automation</h3>
                                        <p className="text-slate-600">Reduce manual workload by automating repetitive cognitive tasks with high accuracy.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#195bac] shrink-0">
                                        <TrendingUp size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Predictive Forecasting</h3>
                                        <p className="text-slate-600">Anticipate market trends and consumer behavior with advanced time-series analysis.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#195bac] shrink-0">
                                        <Network size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Hyper-Personalization</h3>
                                        <p className="text-slate-600">Deliver unique user experiences by understanding individual preferences at scale.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#195bac]/20 to-blue-500/20 rounded-3xl blur-3xl transform rotate-3"></div>
                            <div className="bg-[#e9f4ff] border border-[#195bac]/10 rounded-3xl p-8 relative overflow-hidden shadow-xl">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Cpu size={120} className="text-[#195bac]" />
                                </div>
                                {/* Abstract Code Visualization */}
                                <div className="space-y-4 font-mono text-sm text-slate-600">
                                    <div className="flex items-center gap-2 text-[#195bac]">
                                        <span className="w-3 h-3 rounded-full bg-red-400"></span>
                                        <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                                        <span className="w-3 h-3 rounded-full bg-green-400"></span>
                                    </div>
                                    <div className="p-4 bg-white rounded-xl border border-[#195bac]/10">
                                        <p><span className="text-purple-600">model</span> = Sequential()</p>
                                        <p><span className="text-purple-600">model</span>.add(Dense(<span className="text-orange-500">128</span>, activation=<span className="text-green-600">'relu'</span>))</p>
                                        <p><span className="text-purple-600">model</span>.add(Dropout(<span className="text-orange-500">0.2</span>))</p>
                                        <p><span className="text-purple-600">model</span>.compile(optimizer=<span className="text-green-600">'adam'</span>)</p>
                                    </div>
                                    <div className="p-4 bg-[#195bac]/5 rounded-xl border border-[#195bac]/10 text-xs">
                                        <p className="mb-2 uppercase tracking-wider font-bold text-[#195bac]">Training Progress</p>
                                        <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                                            <div className="bg-[#195bac] h-full w-[86%]"></div>
                                        </div>
                                        <div className="flex justify-between mt-1 text-slate-500">
                                            <span>Epoch 50/100</span>
                                            <span>Accuracy: 98.4%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= PROCESS SECTION (TIMELINE) ================= */}
            <section className="py-32 bg-[#e9f4ff] relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay" />
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Our AI Development Process</h2>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Neon Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#195bac] via-blue-500 to-[#195bac] opacity-30 box-shadow-[0_0_15px_rgba(25,91,172,0.5)]" />

                        <div className="space-y-12 md:space-y-24">
                            {process.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node / Icon Marker */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(25, 91, 172, 0.4)", "0 0 0 20px rgba(25, 91, 172, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-white border-4 border-[#195bac] flex items-center justify-center relative shadow-[0_0_20px_rgba(25,91,172,0.4)] z-20"
                                            >
                                                <step.icon className={`w-6 h-6 text-[#195bac]`} />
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
                                                    boxShadow: "0 25px 50px -12px rgba(25, 91, 172, 0.4)",
                                                    borderColor: "rgba(25, 91, 172, 0.8)"
                                                }}
                                                className="bg-white/50 backdrop-blur-sm border border-[#195bac]/10 p-8 rounded-3xl transition-colors duration-300 relative group overflow-hidden transform-gpu preserve-3d"
                                            >
                                                {/* 1. Background Gradient Shift */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-[#195bac]/0 via-blue-500/0 to-blue-600/0 group-hover:from-[#195bac]/40 group-hover:via-blue-900/20 group-hover:to-blue-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                                                {/* 2. Light Sweep Effect */}
                                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                                                {/* 3. Icon Interaction & Number */}
                                                <div className="relative z-10">
                                                    <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-[#195bac] group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                                                        Step 0{idx + 1}
                                                    </span>

                                                    <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                        <div className="relative">
                                                            <div className="absolute inset-0 bg-[#195bac] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                                                            <step.icon className={`w-8 h-8 text-[#195bac] group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110`} />
                                                        </div>

                                                        <div className="relative">
                                                            <h3 className={`text-2xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors`}>
                                                                {step.title}
                                                            </h3>
                                                            {/* Title Underline Animation */}
                                                            <span className={`absolute -bottom-1 h-0.5 bg-[#195bac] transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
                                                        </div>
                                                    </div>

                                                    <p className="text-slate-600 group-hover:text-slate-700 transition-all duration-300 leading-relaxed transform group-hover:translate-x-1">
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
            <section className="py-32 relative overflow-hidden bg-white">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(25,91,172,0.05),transparent_70%)] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Why Choose Our AI/ML Services?</h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">We deliver cutting-edge AI solutions with a focus on practical business value</p>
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
                                <div className="absolute inset-0 bg-gradient-to-br from-[#195bac]/20 to-blue-500/20 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative h-full bg-white border border-slate-200 rounded-2xl p-8 overflow-hidden hover:border-[#195bac]/30 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">

                                    {/* Glowing Icon Orb */}
                                    <div className="relative mb-8">
                                        <div className="absolute inset-0 bg-[#195bac]/20 rounded-full blur-xl group-hover:bg-[#195bac]/40 transition-all duration-500" />
                                        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-white rounded-full border border-[#195bac]/20 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                                            <item.icon className="w-8 h-8 text-[#195bac] group-hover:text-blue-600 transition-colors duration-300" />
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:translate-z-10 transition-transform duration-300">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-600 text-sm leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                                        {item.description}
                                    </p>

                                    {/* Bottom Aesthetic Line */}
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#195bac]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TECHNOLOGIES ================= */}
            <section className="py-24 bg-[#e9f4ff]">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-900">Technologies We Use</h2>

                    <div className="space-y-16">
                        {/* Frameworks */}
                        <div>
                            <h3 className="text-lg font-semibold text-[#195bac] mb-8 tracking-wider uppercase">AI Frameworks</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.frameworks.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -10, rotate: 5 }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 4, repeat: Infinity, delay: idx * 0.5 } }}
                                        className="w-32 h-32 bg-white rounded-2xl flex flex-col items-center justify-center p-4 border border-slate-200 hover:border-[#195bac]/50 hover:shadow-lg transition-all cursor-pointer"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 mb-3 object-contain" />
                                        <span className="text-sm font-medium text-slate-600">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Languages */}
                        <div>
                            <h3 className="text-lg font-semibold text-[#195bac] mb-8 tracking-wider uppercase">Programming Languages</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.languages.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -10, rotate: -5 }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 4, repeat: Infinity, delay: idx * 0.5 + 1 } }}
                                        className="w-32 h-32 bg-white rounded-2xl flex flex-col items-center justify-center p-4 border border-slate-200 hover:border-[#195bac]/50 hover:shadow-lg transition-all cursor-pointer"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-12 h-12 mb-3 object-contain" />
                                        <span className="text-sm font-medium text-slate-600">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-32 relative text-center overflow-hidden">
                <div className="absolute inset-0 bg-[#e9f4ff]" />
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900">Ready to harness the power of AI?</h2>
                        <p className="text-xl text-slate-600 mb-10">Let's work together to build intelligent solutions that transform your business.</p>

                        <Button
                            to="/contact"
                            className="bg-primary text-slate-50 hover:bg-blue-700 px-10 py-5 text-lg font-bold rounded-full shadow-[0_0_30px_-5px_var(--color-primary)] hover:scale-105 transition-transform"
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
