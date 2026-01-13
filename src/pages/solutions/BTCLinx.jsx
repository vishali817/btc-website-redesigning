
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Cpu, Play, ArrowRight, Shield, Network, CheckCircle, Star,
    Phone, Building, Wifi, Activity, Book, ShoppingBag,
    Lock, Globe
} from 'lucide-react';
import BTCLinxHeader from '../../components/solutions/BTCLinxHeader';
import BTCLinxFooter from '../../components/solutions/BTCLinxFooter';

// --- Hero Image ---
// --- Hero Image ---
import heroImage from '../../assets/images/enterprise-architecture.png';

// --- Industry Images ---
// --- Industry Images ---
import imgBPO from '../../assets/images/solutions/bpo.png';
import imgFinance from '../../assets/images/solutions/finance.png';
import imgTelecom from '../../assets/images/solutions/telecom.png';
import imgHealthcare from '../../assets/images/solutions/healthcare.jpg';
import imgEducation from '../../assets/images/solutions/education.jpg';
import imgEcommerce from '../../assets/images/solutions/ecommerce.jpg';


// --- Trusted By Logos (Partners) ---
import logoTechCorp from '../../assets/images/techcorp.png';
import logoGlobalFinance from '../../assets/images/global-finance.png';
import logoHealthcarePlus from '../../assets/images/healthcare-plus.png';
import logoEduTech from '../../assets/images/edutech.png';
import logoRetailMax from '../../assets/images/retailmax.png';
import logoTeleConnect from '../../assets/images/teleconnect.png';

// --- Tech Stack Logos ---
import logoAWS from '../../assets/tech/aws.png';
import logoAzure from '../../assets/tech/azure.png';
import logoCisco from '../../assets/tech/cisco.png';
import logoOpenAI from '../../assets/tech/openai.png';
import logoTwilio from '../../assets/tech/twilio.png';


const BTCLinx = () => {
    const [activeIndustry, setActiveIndustry] = useState(0);

    // ---------------- DATA ---------------- //

    const industries = [
        {
            id: 'bpo',
            icon: Phone,
            title: "BPO & Call Centers",
            desc: "Transform customer interactions with AI-powered calling solutions that reduce costs by up to 60% while improving customer satisfaction.",
            color: "text-blue-600",
            bg: "bg-blue-50",
            image: imgBPO,
            stats: [
                { val: "60%", label: "Cost Reduction", sub: "Efficiency Gain" },
                { val: "$2M+", label: "Annual Savings", sub: "Value Delivered" },
                { val: "30-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        },
        {
            id: 'finance',
            icon: Building,
            title: "Financial Services",
            desc: "Secure, compliant automation solutions for banking, insurance, and fintech companies with enterprise-grade security.",
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            image: imgFinance,
            stats: [
                { val: "45%", label: "Faster Processing", sub: "Efficiency Gain" },
                { val: "99.9%", label: "Security Score", sub: "Value Delivered" },
                { val: "45-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        },
        {
            id: 'telecom',
            icon: Wifi,
            title: "Telecommunications",
            desc: "Network automation and infrastructure management solutions that scale with your growing telecommunications business.",
            color: "text-violet-600",
            bg: "bg-violet-50",
            image: imgTelecom,
            stats: [
                { val: "70%", label: "Network Efficiency", sub: "Efficiency Gain" },
                { val: "40%", label: "OpEx Reduction", sub: "Value Delivered" },
                { val: "60-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        },
        {
            id: 'health',
            icon: Activity,
            title: "Healthcare",
            desc: "HIPAA-compliant automation solutions for patient communication, appointment scheduling, and administrative workflows.",
            color: "text-cyan-600",
            bg: "bg-cyan-50",
            image: imgHealthcare,
            stats: [
                { val: "50%", label: "Admin Reduction", sub: "Efficiency Gain" },
                { val: "HIPAA", label: "Compliant", sub: "Value Delivered" },
                { val: "90-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        },
        {
            id: 'education',
            icon: Book,
            title: "Education",
            desc: "Student engagement and administrative automation solutions for universities, schools, and online learning platforms.",
            color: "text-amber-600",
            bg: "bg-amber-50",
            image: imgEducation,
            stats: [
                { val: "35%", label: "Engagement Boost", sub: "Efficiency Gain" },
                { val: "25%", label: "Cost Savings", sub: "Value Delivered" },
                { val: "45-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        },
        {
            id: 'ecommerce',
            icon: ShoppingBag,
            title: "E-commerce",
            desc: "Customer support automation and inventory management solutions that scale with your online business growth.",
            color: "text-rose-600",
            bg: "bg-rose-50",
            image: imgEcommerce,
            stats: [
                { val: "80%", label: "Query Resolution", sub: "Efficiency Gain" },
                { val: "24/7", label: "Availability", sub: "Value Delivered" },
                { val: "21-Day", label: "Setup", sub: "Go-Live Time" }
            ]
        }
    ];

    const trustedPartners = [
        { name: "TechCorp Solutions", logo: logoTechCorp },
        { name: "Global Finance Inc", logo: logoGlobalFinance },
        { name: "Healthcare Plus", logo: logoHealthcarePlus },
        { name: "EduTech Systems", logo: logoEduTech },
        { name: "RetailMax Group", logo: logoRetailMax },
        { name: "TeleConnect Pro", logo: logoTeleConnect }
    ];

    const techPartners = [
        { name: "AWS", logo: logoAWS },
        { name: "Microsoft Azure", logo: logoAzure },
        { name: "Cisco", logo: logoCisco },
        { name: "OpenAI", logo: logoOpenAI },
        { name: "Twilio", logo: logoTwilio }
    ];

    const securityFeatures = [
        { title: "SOC 2 Type II", desc: "Audited security controls and compliance standards", icon: Shield },
        { title: "ISO 27001", desc: "Information security management system certification", icon: Lock },
        { title: "GDPR Compliant", desc: "European data protection regulation compliance", icon: Globe },
        { title: "HIPAA Ready", desc: "Healthcare information privacy and security standards", icon: Activity }
    ];

    // ---------------- VARIANTS ---------------- //

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="bg-slate-950 font-sans text-slate-100 overflow-hidden min-h-screen selection:bg-cyan-500/30">
            <BTCLinxHeader />

            {/* ================= HERO SECTION ================= */}
            <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden perspective-2000">

                {/* GLOBAL 3D BACKGROUND SYSTEM */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950" />
                    <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] mix-blend-screen" />
                    {/* Animated Grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#818cf810_1px,transparent_1px),linear-gradient(to_bottom,#818cf810_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
                </div>

                <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Content Layer */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="max-w-2xl relative z-20"
                    >
                        {/* 3D Floating Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-cyan-300 text-sm font-semibold mb-8 shadow-[0_0_20px_rgba(34,211,238,0.1)] hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] transition-shadow cursor-default">
                            <Cpu size={14} className="animate-pulse" />
                            <span>Enterprise AI Infrastructure</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight text-white drop-shadow-2xl">
                            Intelligent Automation <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 animate-gradient-x" style={{ textShadow: '0 0 40px rgba(34,211,238,0.2)' }}>
                                That Adapts to You
                            </span>
                        </h1>

                        <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-lg font-light tracking-wide border-l-2 border-blue-500/50 pl-6">
                            Where AI meets infrastructure to create competitive advantage. Transform your enterprise with intelligent connectivity solutions that learn, evolve, and deliver measurable results.
                        </p>

                        <div className="flex flex-wrap gap-5 mb-16">
                            <Link to="/solutions/btc-linx/ai-calling-solutions" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.5)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 relative overflow-hidden group">
                                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                <span className="relative flex items-center gap-2"><Play size={18} fill="currentColor" /> See AI Demo</span>
                            </Link>
                            <Link to="/solutions/btc-linx/solutions-overview" className="px-8 py-4 rounded-lg font-bold text-slate-300 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white hover:border-white/30 backdrop-blur-sm transition-all flex items-center gap-2 shadow-lg">
                                Explore Solutions <ArrowRight size={18} />
                            </Link>
                        </div>

                        {/* Floating Stats - Glass Panels */}
                        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
                            {[
                                { val: "99.99%", label: "Uptime" },
                                { val: "98.7%", label: "Success" },
                                { val: "500+", label: "Clients" }
                            ].map((s, i) => (
                                <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors">
                                    <div className="text-xl md:text-2xl font-bold text-white mb-1">{s.val}</div>
                                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: 3D Visual Layer */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, rotateY: 10 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="relative hidden lg:block perspective-1000"
                    >
                        {/* Main Glass Container */}
                        <motion.div
                            className="relative z-10 w-full aspect-[4/3] max-w-[650px] mx-auto rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-1 group"
                            whileHover={{ rotateY: -2, rotateX: 2, scale: 1.01 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 opacity-50 group-hover:opacity-100 transition-opacity" />

                            <img
                                src={heroImage}
                                alt="Enterprise Architecture"
                                className="w-full h-full object-cover rounded-xl opacity-90 mix-blend-overlay group-hover:mix-blend-normal transition-all duration-700 pointer-events-none"
                            />

                            {/* Reflection */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 opacity-0 group-hover:animate-shine pointer-events-none" />

                            {/* Floating 3D Elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-8 right-8 bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl skew-y-1"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                                        <Shield size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">Secure Net</div>
                                        <div className="text-[10px] text-emerald-400 font-mono">ENCRYPTED</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-8 left-8 bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl -skew-y-1"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                        <Network size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">Traffic Node</div>
                                        <div className="text-[10px] text-blue-400 font-mono">OPTIMIZED</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Ambient Glow Behind Image */}
                        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] -z-10 transform scale-90 translate-y-10" />
                    </motion.div>
                </div>
            </section>

            {/* ================= TAILORED SOLUTIONS (3D GLASS BLOCKS) ================= */}
            <section className="py-32 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-24 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -z-10" />
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-xl">Tailored Solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Every Industry</span></h2>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed font-light">
                            Discover how BTC Linx transforms businesses across sectors with intelligent automation solutions designed for your specific industry needs.
                        </p>
                    </div>

                    <div className="flex flex-col gap-20">
                        {industries.map((ind, idx) => (
                            <motion.div
                                key={ind.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={`relative group perspective-1000`}
                            >
                                <div className={`flex flex-col lg:flex-row gap-12 items-center bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 md:p-12 hover:bg-slate-900/60 transition-colors duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.3)] ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                                    {/* Visual Side (3D Depth Frame) */}
                                    <div className="w-full lg:w-1/2">
                                        <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group-hover:scale-[1.02] transition-transform duration-700 ease-out preserve-3d">
                                            <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-10" />
                                            <img
                                                src={ind.image}
                                                alt={ind.title}
                                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                            {/* Reflection */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                                            {/* Floating Badge */}
                                            <div className="absolute top-6 left-6 z-20 bg-slate-900/90 backdrop-blur-md px-5 py-3 rounded-xl border border-white/10 shadow-xl flex items-center gap-3 transform translate-z-10 group-hover:translate-z-20 transition-transform">
                                                {React.createElement(ind.icon, { size: 20, className: "text-cyan-400" })}
                                                <span className="text-sm font-bold text-white tracking-wide">{ind.title}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="w-full lg:w-1/2">
                                        <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-cyan-400 transition-colors">{ind.title}</h3>
                                        <p className="text-lg text-slate-400 leading-relaxed mb-10 font-light border-l border-white/10 pl-6">
                                            {ind.desc}
                                        </p>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-2 gap-6 mb-10">
                                            {ind.stats.slice(0, 2).map((stat, sIdx) => (
                                                <div key={sIdx} className="bg-white/5 rounded-xl p-4 border border-white/5 group-hover:border-white/10 transition-colors">
                                                    <div className="text-2xl font-bold text-white mb-1 tracking-tight">{stat.val}</div>
                                                    <div className="text-sm font-medium text-slate-400 uppercase tracking-widest text-[10px]">{stat.label}</div>
                                                </div>
                                            ))}
                                        </div>

                                        <Link to="/solutions/btc-linx/industries-we-serve" className="inline-flex items-center gap-3 text-cyan-400 font-bold hover:text-cyan-300 transition-colors group/link">
                                            <span>Learn More</span>
                                            <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div >
            </section >

            {/* ================= PROVEN RESULTS ================= */}
            <section className="py-24 relative overflow-hidden text-center z-10">
                {/* Background Depth */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
                <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">Proven Results Across Industries</h2>
                        <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
                            Our clients achieve measurable business transformation through intelligent automation solutions that deliver real ROI.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { val: "60%", title: "Cost Reduction", sub: "Clients see significant operational cost savings within the first quarter" },
                            { val: "4.2x", title: "Efficiency Improvement", sub: "Automated processes deliver exponential productivity gains" },
                            { val: "99.9%", title: "System Uptime", sub: "Enterprise-grade reliability with minimal downtime" },
                            { val: "340%", title: "Average ROI", sub: "Return on investment achieved within 12 months" }
                        ].map((stat, idx) => (
                            <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 group">
                                <div className="text-5xl font-bold text-white mb-4 tracking-tighter group-hover:scale-110 transition-transform duration-500 origin-left">{stat.val}</div>
                                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4 group-hover:text-cyan-300">{stat.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{stat.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TESTIMONIALS (DARK GLASS) ================= */}
            <section className="py-24 bg-slate-950 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-20">
                    <div className="max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 md:p-16 shadow-2xl border border-white/10 flex flex-col lg:flex-row gap-16 items-center hover:border-white/20 transition-all duration-500">
                        <div className="lg:w-1/2">
                            <div className="flex gap-1 text-amber-400 mb-8 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                            </div>
                            <blockquote className="text-2xl font-medium text-white leading-relaxed mb-10 tracking-wide">
                                "BTC Linx transformed our customer service operations completely. We've seen a 65% reduction in response times and our customer satisfaction scores have never been higher. The AI calling solution pays for itself."
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="p-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                                    <img
                                        src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
                                        alt="Michael Chen"
                                        className="w-12 h-12 rounded-full object-cover grayscale border-2 border-slate-900"
                                    />
                                </div>
                                <div>
                                    <div className="font-bold text-white">Michael Chen</div>
                                    <div className="text-sm text-slate-400">CTO, TechCorp Solutions</div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative w-full h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                            <div className="absolute inset-0 bg-blue-500/20 mix-blend-overlay z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=800&auto=format&fit=crop"
                                alt="Office Team"
                                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= TRUSTED BY (3D TILES) ================= */}
            <section className="py-20 bg-slate-950 border-t border-white/5 relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-12">Trusted by Leading Enterprises Worldwide</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                        {trustedPartners.map((partner, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                                className="bg-white/5 rounded-xl border border-white/5 p-8 flex items-center justify-center transition-colors cursor-default backdrop-blur-sm"
                            >
                                <img
                                    src={partner.logo}
                                    alt={partner.name}
                                    className="h-8 w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= SECURITY & COMPLIANCE (3D SHIELDS) ================= */}
            <section className="py-32 bg-slate-950 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom,_#1e1b4b_0%,_transparent_70%)]" />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6">
                            <Shield size={14} />
                            <span>Bank-Grade Security</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 drop-shadow-xl">Enterprise-Grade Trust</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                            Built on industry-leading partnerships and certified security standards that enterprise customers demand.
                        </p>
                    </div>

                    {/* Technology Partners (3D Tiles) */}
                    <div className="mb-24">
                        <p className="text-center font-bold text-slate-500 mb-10 text-lg">Technology Partners</p>
                        <div className="flex flex-wrap justify-center gap-8 items-center">
                            {techPartners.map((p, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-slate-900 p-8 rounded-2xl border border-white/10 flex items-center justify-center w-56 h-32 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all shadow-xl"
                                >
                                    <img src={p.logo} alt={p.name} className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100" />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mb-12">
                        <h3 className="text-2xl font-bold text-white">Security & Compliance</h3>
                    </div>

                    {/* Security Cards - 3D Glass */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {securityFeatures.map((item, idx) => (
                            <div key={idx} className="bg-slate-900/50 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all group hover:bg-slate-900 shadow-xl">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:text-blue-300 group-hover:bg-blue-500/20 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                                        <item.icon size={24} />
                                    </div>
                                    <h3 className="font-bold text-white">{item.title}</h3>
                                </div>
                                <p className="text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4 group-hover:text-slate-300 transition-colors">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Final CTA - 3D Floating Panel */}
                    <div className="mt-32 relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-2xl opacity-20 transform translate-y-4" />
                        <div className="relative bg-slate-900 rounded-3xl p-12 md:p-20 text-center text-white border border-white/10 shadow-2xl overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />
                            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />

                            <div className="relative z-10">
                                <Shield size={56} className="mx-auto text-cyan-400 mb-8 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                                <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ready to Transform Your Enterprise?</h3>
                                <p className="text-slate-300 max-w-xl mx-auto mb-12 text-xl font-light">
                                    Join over 500+ enterprises leveraging BTC Linx for intelligent automation.
                                </p>
                                <div className="flex flex-wrap justify-center gap-6">
                                    <Link to="/contact" className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all text-lg">
                                        Get Started
                                    </Link>
                                    <Link to="/solutions/btc-linx/solutions" className="px-10 py-4 bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold rounded-xl transition-colors text-lg">
                                        View Solutions
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <BTCLinxFooter />
        </div>
    );
};

export default BTCLinx;
