import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import Layout from '../components/Layout';
import { Shield, Book, Mail, Cpu, Truck, Calendar, MessageSquare, Database, Share2, Clock, Globe, ArrowRight, CheckCircle2, Layers } from 'lucide-react';

const Products = () => {
    const [activeCategory, setActiveCategory] = useState(0);
    const [expandedProduct, setExpandedProduct] = useState(null);

    const productCategories = [
        {
            title: "Digital Essentials",
            description: "Fundamental tools for modern digital operations.",
            items: [
                {
                    id: "access-kit",
                    name: "Access Kit",
                    icon: Shield,
                    desc: "Enables secure and controlled access to digital services.",
                    details: "A comprehensive identity and access management solution that ensures only authorized personnel can access critical systems. Features include Multi-Factor Authentication (MFA), Single Sign-On (SSO), and role-based access control.",
                    features: ["Zero-Trust Architecture", "Biometric Integration", "Audit Logs"]
                },
                {
                    id: "digital-books",
                    name: "Digital Books",
                    icon: Book,
                    desc: "Centralized platform for managing digital learning resources.",
                    details: "Transform your organization's knowledge base with our intuitive digital library. Support for all major e-book formats, interactive learning modules, and progress tracking for educational institutions and corporate training.",
                    features: ["Interactive Reader", "Cloud Sync", "DRM Protection"]
                },
                {
                    id: "security-tools",
                    name: "Security Tools",
                    icon: Shield,
                    desc: "Protect data, secure accounts, and safeguard resources.",
                    details: "Enterprise-grade security suite designed to detect, prevent, and respond to cyber threats in real-time. Includes firewall management, intrusion detection, and automated threat response protocols.",
                    features: ["Real-time Monitoring", "Threat Intelligence", "Data Encryption"]
                },
                {
                    id: "mail-system",
                    name: "Mail System",
                    icon: Mail,
                    desc: "Complete email solution for efficient communication.",
                    details: "Secure, scalable, and reliable email infrastructure for businesses of all sizes. Features advanced spam filtering, large attachment support, and seamless integration with calendar and contact applications.",
                    features: ["99.9% Uptime", "Spam Protection", "Archiving"]
                },
                {
                    id: "ai-utilities",
                    name: "AI Utilities",
                    icon: Cpu,
                    desc: "AI-powered tools for automation and intelligent assistance.",
                    details: "Leverage the power of Artificial Intelligence to automate repetitive tasks, generate insights from data, and enhance decision-making processes. tailored models for specific business needs.",
                    features: ["Predictive Analytics", "NLP Support", "Automated Workflows"]
                },
            ]
        },
        {
            title: "Transport & Travel",
            description: "Solutions regarding logistics and travel management.",
            items: [
                {
                    id: "transport-mgmt",
                    name: "Transport Management",
                    icon: Truck,
                    desc: "Manage transportation fleets and logistics operations.",
                    details: "End-to-end fleet management software that optimizes routes, reduces fuel consumption, and ensures vehicle maintenance compliance. Real-time tracking and driver performance analytics.",
                    features: ["GPS Tracking", "Route Optimization", "Maintenance Alerts"]
                },
                {
                    id: "booking-system",
                    name: "Booking System",
                    icon: Calendar,
                    desc: "Platform for managing reservations across services.",
                    details: "A versatile booking engine suitable for travel agencies, event organizers, and service providers. supports complex scheduling, inventory management, and secure payment processing.",
                    features: ["Real-time Availability", "Multi-currency", "Instant Confirmation"]
                },
                {
                    id: "b2b-platform",
                    name: "B2B Platform",
                    icon: Globe,
                    desc: "Marketplace for managing partners and vendors.",
                    details: "Streamline your supply chain and partner relationships with our dedicated B2B portal. Facilitate seamless ordering, invoicing, and communication between businesses.",
                    features: ["Vendor Portal", "Automated Invoicing", "Contract Management"]
                },
            ]
        },
        {
            title: "Chat System",
            description: "Real-time communication platforms.",
            items: [
                {
                    id: "chat-app",
                    name: "Chat Application",
                    icon: MessageSquare,
                    desc: "Real-time messaging with text and media support.",
                    details: "Secure, instant messaging solution for teams and communities. Supports file sharing, voice notes, video calls, and end-to-end encryption for privacy.",
                    features: ["E2E Encryption", "File Sharing", "Group Calls"]
                },
            ]
        },
        {
            title: "Utility & Management",
            description: "Business operations and management software.",
            items: [
                {
                    id: "erp-crm",
                    name: "ERP, CRM, POS, SMS",
                    icon: Database,
                    desc: "Integrated suite for operations, sales, and HR.",
                    details: "A unified platform that brings together all core business functions. Manage customer relationships, track sales, handle payroll, and oversee inventory from a single dashboard.",
                    features: ["Unified Dashboard", "Modular Architecture", "Cloud-based"]
                },
                {
                    id: "media-meet",
                    name: "Media & Meet",
                    icon: Share2,
                    desc: "Unified media suite with video playback and meeting tools.",
                    details: "All-in-one solution for media consumption and virtual collaboration. Host high-quality video conferences, manage media libraries, and screen share with ease.",
                    features: ["HD Video Conferencing", "Screen Sharing", "Media Library"]
                },
                {
                    id: "reminder-tools",
                    name: "Reminder & Scheduling",
                    icon: Clock,
                    desc: "Utilities for organizing events and schedules.",
                    details: "Never miss a deadline with our smart scheduling tools. Intelligent reminders, cross-platform sync, and natural language input make time management effortless.",
                    features: ["Smart Notifications", "Cross-platform", "Task Management"]
                },
                {
                    id: "comm-suite",
                    name: "Communication Suite",
                    icon: MessageSquare,
                    desc: "Calling, contacts, messaging, and directory search.",
                    details: "A polished communication hub for professionals. Integrates contact management, VoIP calling, and messaging into one streamlined interface.",
                    features: ["VoIP Calling", "Global Directory", "Unified Inbox"]
                },
            ]
        }
    ];

    return (
        <Layout>
            <div className="relative min-h-screen bg-slate-900 overflow-hidden font-sans selection:bg-secondary/30 selection:text-white pt-32 pb-32">

                {/* Background Ambient Effects */}
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-secondary/10 rounded-full blur-[120px] opacity-30 animate-pulse" />
                    <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-accent/10 rounded-full blur-[100px] opacity-30 animate-pulse delay-1000" />
                    <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[80px] opacity-20" />
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">

                    {/* Hero Section */}
                    <div className="text-center mb-20 max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold tracking-wider mb-6 backdrop-blur-md">
                                ENTERPRISE SOLUTIONS
                            </span>
                            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tight leading-tight">
                                Products that <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-blue-400 to-accent animate-gradient-x">
                                    Redefine Possibilities
                                </span>
                            </h1>
                            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                                Explore a curated ecosystem of advanced digital tools. From security to logistics, we build software that empowers growth.
                            </p>
                        </motion.div>
                    </div>

                    {/* Category Navigation */}
                    <div className="mb-16 sticky top-24 z-40 backdrop-blur-xl bg-slate-900/50 py-4 -mx-6 px-6 border-y border-white/5">
                        <div className="flex overflow-x-auto gap-4 pb-2 md:justify-center scrollbar-hide">
                            {productCategories.map((category, idx) => {
                                const isActive = activeCategory === idx;
                                return (
                                    <button
                                        key={idx}
                                        onClick={() => {
                                            setActiveCategory(idx);
                                            setExpandedProduct(null);
                                        }}
                                        className={`
                                            relative px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300
                                            ${isActive
                                                ? 'text-white bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.1)] border border-white/20'
                                                : 'text-slate-500 hover:text-white hover:bg-white/5 border border-transparent'
                                            }
                                        `}
                                    >
                                        {category.title}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="min-h-[600px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeCategory}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                <LayoutGroup>
                                    {productCategories[activeCategory].items.map((item) => (
                                        <ProductCard
                                            key={item.id}
                                            item={item}
                                            expanded={expandedProduct === item.id}
                                            setExpanded={setExpandedProduct}
                                        />
                                    ))}
                                </LayoutGroup>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

// Extracted Card Component for cleaner code and specialized animations
const ProductCard = ({ item, expanded, setExpanded }) => {
    const Icon = item.icon;
    const isOpen = expanded;

    return (
        <motion.div
            layout
            onClick={() => setExpanded(isOpen ? null : item.id)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(56,189,248,0.15)" }}
            transition={{ layout: { duration: 0.3, type: "spring" } }}
            className={`
                relative cursor-pointer group overflow-hidden rounded-3xl border transition-all duration-500
                ${isOpen
                    ? 'md:col-span-2 lg:col-span-2 bg-slate-800/80 border-secondary/50 shadow-2xl ring-1 ring-secondary/20 z-10'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }
                backdrop-blur-xl
            `}
        >
            {/* Hover Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

            <div className="p-8 h-full flex flex-col">
                <div className="flex items-start justify-between mb-6">
                    <motion.div
                        layout="position"
                        className={`
                            rounded-2xl flex items-center justify-center transition-all duration-500
                            ${isOpen ? 'w-16 h-16 bg-gradient-to-br from-secondary to-accent text-white shadow-lg' : 'w-14 h-14 bg-slate-800 text-secondary group-hover:bg-slate-700'}
                        `}
                    >
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <Icon size={isOpen ? 32 : 28} />
                        </motion.div>
                    </motion.div>

                    <motion.div
                        layout="position"
                        className={`
                            p-2 rounded-full border transition-colors duration-300
                            ${isOpen ? 'bg-secondary/20 border-secondary/30 text-secondary rotate-90' : 'bg-transparent border-white/10 text-slate-500 group-hover:text-white group-hover:border-white/30'}
                        `}
                    >
                        <ArrowRight size={20} />
                    </motion.div>
                </div>

                <motion.div layout="position">
                    <h3 className={`font-bold transition-colors duration-300 ${isOpen ? 'text-3xl text-white mb-2' : 'text-xl text-slate-200 mb-2 group-hover:text-white'}`}>
                        {item.name}
                    </h3>
                    <p className={`text-slate-400 leading-relaxed transition-all duration-300 ${isOpen ? 'text-lg max-w-2xl' : 'text-sm line-clamp-2'}`}>
                        {item.desc}
                    </p>
                </motion.div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mt-8 pt-8 border-t border-white/10"
                        >
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h4 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4 flex items-center">
                                        <Layers size={14} className="mr-2" /> Overview
                                    </h4>
                                    <p className="text-slate-300 leading-relaxed mb-6">
                                        {item.details}
                                    </p>
                                </div>
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                                    <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Key Features</h4>
                                    <ul className="space-y-3">
                                        {item.features?.map((feature, i) => (
                                            <li key={i} className="flex items-center text-slate-300 text-sm">
                                                <CheckCircle2 size={16} className="text-accent mr-3 shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Products;
