import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Cloud,
    Server,
    Shield,
    Workflow,
    ArrowRight,
    Database,
    Globe,
    Lock,
    Layout,
    CheckCircle2,
    Settings,
    BarChart3,
    Layers,
    Zap,
    Sparkles
} from 'lucide-react';
import Button from '../../components/Button';

// ---------------- DATA ---------------- //

const services = [
    {
        title: "Cloud Migration",
        description: "Seamless transition of your applications and infrastructure to the cloud with minimal disruption.",
        icon: Cloud,
        highlight: "Transition",
        points: ["Workload Assessment", "Migration Planning", "Data Transfer", "Post-Migration Validation"]
    },
    {
        title: "Cloud Infrastructure",
        description: "Design and implementation of scalable, secure, and reliable cloud infrastructure solutions.",
        icon: Server,
        highlight: "Architecture",
        points: ["Network Architecture", "Compute Resources", "Storage Solutions", "Security Configuration"]
    },
    {
        title: "DevOps & Automation",
        description: "Implementation of CI/CD pipelines and infrastructure automation for faster, more reliable deployments.",
        icon: Workflow,
        highlight: "Velocity",
        points: ["CI/CD Pipelines", "Infrastructure as Code", "Automated Testing", "Deployment Automation"]
    },
    {
        title: "Cloud Security",
        description: "Comprehensive security services to protect your cloud environment from threats and vulnerabilities.",
        icon: Shield,
        highlight: "Protection",
        points: ["Security Assessment", "Compliance Management", "Threat Detection", "Identity & Access Management"]
    }
];

const benefits = [
    {
        title: "Cost Efficiency",
        description: "Reduce IT costs with pay-as-you-go pricing and optimized resource utilization.",
        icon: BarChart3,
        color: "blue"
    },
    {
        title: "Scalability",
        description: "Easily scale resources up or down based on demand to handle traffic spikes and business growth.",
        icon: Layers,
        color: "cyan"
    },
    {
        title: "Reliability",
        description: "Achieve high availability and business continuity with built-in redundancy and failover mechanisms.",
        icon: Shield,
        color: "indigo"
    },
    {
        title: "Innovation",
        description: "Access cutting-edge cloud technologies and services to drive innovation and competitive advantage.",
        icon: Zap,
        color: "sky"
    }
];

const process = [
    {
        title: "Assessment & Strategy",
        description: "Evaluating your current infrastructure and readiness for cloud adoption.",
        icon: BarChart3
    },
    {
        title: "Planning & Design",
        description: "Architecting a custom solution that balances cost, performance, and security.",
        icon: Layout
    },
    {
        title: "Migration & Implementation",
        description: "Executing the move or build with minimal downtime and risk.",
        icon: ArrowRight
    },
    {
        title: "Optimization",
        description: "Continuously monitoring and tweaking resources for cost-efficiency.",
        icon: Settings
    },
    {
        title: "Management & Support",
        description: "Ongoing maintenance and support to ensure optimal performance.",
        icon: CheckCircle2
    },
    {
        title: "Innovation",
        description: "Leveraging advanced cloud services for future growth.",
        icon: Sparkles
    }
];

const technologies = {
    platforms: [
        { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
        { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
        { name: "Google Cloud", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
        { name: "DigitalOcean", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg" }
    ],
    tools: [
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
        { name: "Terraform", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
        { name: "Ansible", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg" }
    ]
};


// ---------------- COMPONENTS ---------------- //

const CloudServices = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll();

    // Parallax
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const cloud1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const cloud2Y = useTransform(scrollYProgress, [0, 1], [0, -80]);

    // Failsafe check
    if (!services || !process) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="bg-[#e9f4ff] text-slate-900 overflow-hidden font-sans selection:bg-cyan-200">

            {/* ================= HERO SECTION ================= */}
            <section ref={targetRef} className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-500 to-sky-400">

                {/* Background Patterns */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
                <div className="absolute inset-0 bg-white/10" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }} />

                {/* Animated Particles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute bg-white/20 rounded-full blur-md"
                            style={{
                                width: Math.random() * 100 + 50 + 'px',
                                height: Math.random() * 100 + 50 + 'px',
                                top: Math.random() * 100 + '%',
                                left: Math.random() * 100 + '%',
                            }}
                            animate={{
                                y: [0, -100, 0],
                                x: [0, 50, 0],
                                opacity: [0, 0.4, 0],
                            }}
                            transition={{
                                duration: Math.random() * 10 + 10,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />
                    ))}
                </div>

                <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-white"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/20 backdrop-blur-md text-sm font-semibold mb-6"
                        >
                            <Cloud className="w-4 h-4" />
                            <span>Enterprise Cloud Solutions</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight drop-shadow-sm">
                            Cloud <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-100 filter drop-shadow-sm">
                                Services
                            </span>
                        </h1>

                        <p className="text-xl text-blue-50 mb-8 leading-relaxed max-w-xl font-medium">
                            We design, migrate, and manage cloud infrastructure that scales with your business, enhances agility, and reduces costs.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Button to="/contact" variant="primary" className="bg-[#0f3465] text-white hover:bg-[#195bac] px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-none">
                                Get Consultation
                            </Button>
                            <Button to="/services" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg backdrop-blur-sm">
                                ← Back to Services
                            </Button>
                        </div>
                    </motion.div>

                    {/* 3D Cloud Visualization */}
                    <div className="relative h-[600px] hidden lg:block perspective-1000">
                        {/* Main Cloud Cluster */}
                        <motion.div
                            style={{ y: cloud1Y }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]"
                        >
                            {/* Central Server/Core */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                            >
                                <div className="w-40 h-40 bg-white/10 backdrop-blur-xl border border-white/40 rounded-3xl shadow-[0_0_60px_rgba(255,255,255,0.3)] flex items-center justify-center transform rotate-12">
                                    <Server className="w-20 h-20 text-white" />
                                </div>
                            </motion.div>

                            {/* Orbiting Elements */}
                            {[Cloud, Database, Lock, Globe].map((Icon, idx) => (
                                <motion.div
                                    key={idx}
                                    className="absolute w-20 h-20 bg-white shadow-xl rounded-2xl flex items-center justify-center text-blue-500"
                                    style={{
                                        top: '50%',
                                        left: '50%',
                                        marginLeft: '-2.5rem',
                                        marginTop: '-2.5rem',
                                    }}
                                    animate={{
                                        x: Math.cos(idx * Math.PI / 2) * 180,
                                        y: Math.sin(idx * Math.PI / 2) * 180,
                                        rotate: [0, 10, -10, 0]
                                    }}
                                    transition={{
                                        x: { duration: 20, repeat: Infinity, ease: "linear", repeatType: "mirror" }, // Simple orbit sim
                                        y: { duration: 25, repeat: Infinity, ease: "linear", repeatType: "mirror" }
                                    }}
                                >
                                    <Icon className="w-10 h-10" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================= SERVICES SECTION ================= */}
            <section className="py-24 relative overflow-hidden bg-[#e9f4ff]">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Our Cloud Services</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">End-to-end cloud solutions tailored to your business needs and objectives</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, idx) => (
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
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                                            <service.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                                            {service.highlight}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-slate-600 mb-8 leading-relaxed">
                                        {service.description}
                                    </p>

                                    <ul className="space-y-3">
                                        {service.points.map((point, pIdx) => (
                                            <motion.li
                                                key={pIdx}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.2 + (pIdx * 0.1) }}
                                                className="flex items-center text-slate-700 font-medium"
                                            >
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3" />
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

            {/* ================= BENEFITS SECTION ================= */}
            <section className="py-24 relative overflow-hidden bg-white">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Benefits of Cloud Adoption</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">Transform your business with the power of cloud computing</p>
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-10">
                        {benefits.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, type: "spring" }}
                                whileHover={{ y: -15, scale: 1.05 }}
                                className="w-64 h-64 bg-slate-50 rounded-full border border-slate-100 flex flex-col items-center justify-center p-6 text-center hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.3)] hover:border-blue-200 transition-all duration-300 relative group cursor-pointer"
                            >
                                <div className={`w-16 h-16 rounded-full bg-${benefit.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <benefit.icon className={`w-8 h-8 text-${benefit.color}-600`} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed px-2">{benefit.description}</p>
                                <div className={`absolute inset-0 rounded-full border-2 border-${benefit.color}-500/0 group-hover:border-${benefit.color}-500/20 transition-all duration-300 scale-110`} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= PROCESS SECTION (TIMELINE) ================= */}
            <section className="py-32 bg-[#e9f4ff] relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">Our Cloud Adoption Process</h2>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto">
                        {/* Center Line */}
                        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-500 opacity-30" />

                        <div className="space-y-12 md:space-y-24">
                            {process.map((step, idx) => {
                                const isEven = idx % 2 === 0;
                                return (
                                    <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                        {/* Center Node */}
                                        <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                                            <motion.div
                                                animate={{
                                                    boxShadow: ["0 0 0 0px rgba(59, 130, 246, 0.4)", "0 0 0 10px rgba(59, 130, 246, 0)"],
                                                }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-14 h-14 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center relative shadow-lg z-20"
                                            >
                                                <step.icon className="w-6 h-6 text-blue-600" />
                                            </motion.div>
                                        </div>

                                        {/* Content Card */}
                                        <motion.div
                                            initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                                            viewport={{ once: false, margin: "-100px" }}
                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                            className={`ml-24 md:ml-0 md:w-[42%] ${isEven ? 'md:text-right' : 'md:text-left'} perspective-1000`}
                                        >
                                            <motion.div
                                                whileHover={{
                                                    y: -10,
                                                    scale: 1.02,
                                                    rotateX: 5,
                                                    rotateY: isEven ? -5 : 5,
                                                    boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.2)",
                                                    borderColor: "rgba(59, 130, 246, 0.5)"
                                                }}
                                                className="bg-white border border-slate-200 p-8 rounded-3xl transition-all duration-300 relative group overflow-hidden shadow-sm hover:shadow-xl"
                                            >
                                                {/* Light Sweep */}
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />

                                                <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                                                    <span className="text-4xl font-bold text-blue-100 group-hover:text-blue-500 transition-colors duration-300">
                                                        0{idx + 1}
                                                    </span>
                                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                        {step.title}
                                                    </h3>
                                                </div>

                                                <p className="text-slate-600 leading-relaxed text-sm">
                                                    {step.description}
                                                </p>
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

            {/* ================= TECHNOLOGIES ================= */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-900">Cloud Technologies We Work With</h2>

                    <div className="space-y-16">
                        {/* Platforms */}
                        <div>
                            <h3 className="text-lg font-semibold text-blue-600 mb-8 tracking-wider uppercase">Cloud Platforms</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.platforms.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -5, scale: 1.08, boxShadow: "0 0 25px rgba(59, 130, 246, 0.4)" }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 3, repeat: Infinity, delay: idx * 0.5 }, scale: { duration: 0.2 } }}
                                        className="w-40 h-32 bg-white rounded-2xl flex flex-col items-center justify-center p-6 border border-slate-100 hover:border-blue-400 transition-colors cursor-pointer group"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-16 h-16 mb-3 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />
                                        <span className="text-sm font-medium text-slate-500 group-hover:text-slate-900">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Tools */}
                        <div>
                            <h3 className="text-lg font-semibold text-cyan-600 mb-8 tracking-wider uppercase">Infrastructure Tools</h3>
                            <div className="flex flex-wrap justify-center gap-8">
                                {technologies.tools.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ y: -5, scale: 1.08, boxShadow: "0 0 25px rgba(6, 182, 212, 0.4)" }}
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ y: { duration: 3, repeat: Infinity, delay: idx * 0.5 + 1 }, scale: { duration: 0.2 } }}
                                        className="w-40 h-32 bg-white rounded-2xl flex flex-col items-center justify-center p-6 border border-slate-100 hover:border-cyan-400 transition-colors cursor-pointer group"
                                    >
                                        <img src={tech.icon} alt={tech.name} className="w-16 h-16 mb-3 object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />
                                        <span className="text-sm font-medium text-slate-500 group-hover:text-slate-900">{tech.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-32 relative text-center overflow-hidden bg-[#195bac] text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-[#195bac] via-[#144a8f] to-[#0f3465] opacity-50" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to transform your business with cloud?</h2>
                        <p className="text-xl text-blue-200 mb-10">Let's work together to build a cloud strategy that drives growth and innovation.</p>

                        <Button
                            to="/contact"
                            className="bg-[#0f3465] text-white hover:bg-slate-900 px-12 py-5 text-xl font-bold rounded-full shadow-[0_0_40px_-10px_rgba(255,255,255,0.6)] hover:scale-105 transition-transform"
                        >
                            Start Your Project
                        </Button>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default CloudServices;
