import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    CheckCircle2,
    ArrowRight,
    MessageSquare,
    Calendar,
    Clock,
    ShieldCheck,
    Target,
    BarChart3,
    Code2,
    Rocket,
    Lightbulb,
    Cpu,
    Mail,
    Phone,
    Building,
    User,
    Send,
    Sparkles
} from 'lucide-react';
import Button from '../components/Button';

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
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const Consultation = () => {
    // Scroll driven header animation
    const { scrollYProgress } = useScroll();
    const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);

    const benefits = [
        {
            title: "Requirement Analysis",
            desc: "We analyze your business goals and technical needs to define a clear scope.",
            icon: Target,
            color: "blue"
        },
        {
            title: "Technical Architecture",
            desc: "Get expert advice on the best tech stack and architecture for your project.",
            icon: Cpu,
            color: "purple"
        },
        {
            title: "Cost & Timeline",
            desc: "Receive a detailed breakdown of costs and realistic timeline estimates.",
            icon: Calendar,
            color: "emerald"
        },
        {
            title: "Strategy Roadmap",
            desc: "A step-by-step roadmap to guide your project from concept to launch.",
            icon: BarChart3,
            color: "pink"
        },
        {
            title: "Scalability Planning",
            desc: "Ensure your solution is built to grow with your business needs.",
            icon: Rocket,
            color: "orange"
        },
        {
            title: "Security Assessment",
            desc: "Identify potential risks and implement industry-standard security measures.",
            icon: ShieldCheck,
            color: "cyan"
        }
    ];

    return (
        <div className="min-h-screen bg-[#e9f4ff] font-sans selection:bg-indigo-100/50">

            {/* 1. HERO SECTION */}
            <section className="relative pt-40 pb-24 overflow-hidden bg-[#e9f4ff] border-b border-white/50">
                {/* Advanced Animated Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#195bac]/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#195bac]/5 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                        className="max-w-4xl mx-auto"
                    >
                        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#195bac]/10 border border-[#195bac]/20 text-[#195bac] font-semibold text-sm mb-8 backdrop-blur-sm">
                            <Sparkles className="w-4 h-4" />
                            <span>Transform Your Business Today</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeUp}
                            className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight"
                        >
                            Get Expert <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#195bac] to-blue-600">Consultation</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUp}
                            className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto"
                        >
                            Discuss your ideas with our experts and get a tailored solution for your business. We help you navigate complex challenges with confidence.
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
                            <Button href="#consultation-form" variant="primary" className="bg-[#195bac] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#144a8f] transition-all shadow-lg hover:scale-105">
                                Book Free Consultation
                            </Button>
                            <Button href="tel:+1234567890" variant="outline" className="border-[#195bac] text-[#195bac] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#195bac] hover:text-white transition-all bg-transparent">
                                Talk to an Expert
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* 2. BENEFITS SECTION */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Why Consult With Us?</h2>
                        <p className="text-xl text-slate-500">Comprehensive guidance for every stage of your journey</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{
                                    y: -8,
                                    rotateX: 2,
                                    rotateY: 2,
                                    borderColor: "rgba(99, 102, 241, 0.5)",
                                    boxShadow: "0 20px 40px -10px rgba(99, 102, 241, 0.2)"
                                }}
                                className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-all duration-300 relative overflow-hidden preserve-3d perspective-1000"
                            >
                                {/* Hover Gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-white via-white to-${item.color}-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                <div className="relative z-10">
                                    <div className={`w-14 h-14 rounded-2xl bg-${item.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                        <item.icon className={`w-7 h-7 text-${item.color}-600`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. PROCESS FLOW */}
            <section className="py-24 bg-[#e9f4ff] overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-slate-900 mb-16"
                    >
                        How It Works
                    </motion.h2>

                    <div className="grid md:grid-cols-4 gap-8 relative max-w-6xl mx-auto">
                        {/* Connecting Line */}
                        <div className="absolute top-12 left-0 w-full h-0.5 bg-slate-200 hidden md:block -z-0" />

                        {[
                            { step: "01", title: "Submit Request", icon: Send },
                            { step: "02", title: "Discussion", icon: MessageSquare },
                            { step: "03", title: "Expert Analysis", icon: Lightbulb },
                            { step: "04", title: "Proposal", icon: CheckCircle2 }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                whileHover={{ y: -5 }}
                                className="relative z-10 bg-[#e9f4ff] p-4"
                            >
                                <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center mx-auto mb-6 shadow-lg group hover:border-blue-500 transition-colors duration-300">
                                    <item.icon className="w-10 h-10 text-slate-400 group-hover:text-blue-600 transition-colors" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                                <p className="text-sm text-slate-500 font-semibold tracking-wider uppercase mt-1">Step {item.step}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. CONSULTATION FORM */}
            <section id="consultation-form" className="py-24 bg-white relative">
                <div className="absolute inset-0 bg-slate-900/5 skew-y-3 transform origin-bottom-left scale-110 pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10 max-w-6xl">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">

                        {/* Trust & Assurance */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">Let's Discuss Your Vision</h2>
                            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                                Fill out the form below to schedule a free consultation with our experts. We'll get back to you within 24 hours.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { text: "No obligation consultation", icon: CheckCircle2 },
                                    { text: "Free initial discussion", icon: MessageSquare },
                                    { text: "Strict confidentiality and NDA", icon: ShieldCheck },
                                    { text: "Experienced senior consultants", icon: User }
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <span className="font-semibold text-slate-800">{item.text}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100"
                        >
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                            <input type="text" placeholder="John Doe" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                            <input type="email" placeholder="john@company.com" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                            <input type="tel" placeholder="+1 (555) 000-0000" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Company Name</label>
                                        <div className="relative">
                                            <Building className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                            <input type="text" placeholder="Your Company" className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Service Interested In</label>
                                    <div className="relative">
                                        <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none text-slate-600">
                                            <option>Web Development</option>
                                            <option>App Development</option>
                                            <option>UI/UX Design</option>
                                            <option>AI & ML Solutions</option>
                                            <option>Cloud Services</option>
                                            <option>Game Development</option>
                                            <option>Other</option>
                                        </select>
                                        <div className="absolute right-4 top-4 pointer-events-none">
                                            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Project Description</label>
                                    <textarea rows="4" placeholder="Tell us about your project requirements..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"></textarea>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-4 bg-[#195bac] text-white font-bold rounded-xl shadow-lg hover:bg-[#144a8f] hover:shadow-[#195bac]/30 transition-all text-lg flex items-center justify-center gap-2"
                                >
                                    <Send className="w-5 h-5" />
                                    Request Consultation
                                </motion.button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Consultation;
