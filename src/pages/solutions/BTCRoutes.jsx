import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Briefcase, Award, Users, ArrowRight, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureSection from '../../components/solutions/FeatureSection';

const BTCRoutes = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-white pt-20">
            {/* Hero Section */}
            <section className="relative min-h-[70vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 via-slate-900 to-slate-900" />
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-6 font-medium">
                            <GraduationCap size={18} />
                            <span>Professional IT Training & Internships</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                            Bridge the Gap Between <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Learning & Industry</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                            BTC Routes offers professional courses, industry-grade internships, and career placement assistance to mold the next generation of tech leaders.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/consultation" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors flex items-center gap-2">
                                Join a Course <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Offerings Grid */}
            <section className="py-24 bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Programs</h2>
                        <p className="text-gray-400">Comprehensive training designed by industry experts.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: BookOpen, title: "Professional Courses", desc: "In-depth curriculum covering Full Stack Web Development, Mobile Apps, AI/ML, and Cloud Computing." },
                            { icon: Briefcase, title: "Industry Internships", desc: "Hands-on experience with live projects. Gain exposure to real-world development workflows." },
                            { icon: Award, title: "Skill Development", desc: "Specialized workshops and mentorship programs to enhance technical and soft skills." },
                            { icon: Users, title: "Placement Assistance", desc: "Dedicated career support, resume building, and interview preparation for top IT roles." },
                            { icon: Code, title: "Mentorship & Guidance", desc: "One-on-one guidance from senior developers and solution architects." },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-orange-500/30 transition-all group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
                                    <item.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Section */}
            <FeatureSection
                title="Real-World Project Experience"
                subtitle="Learn by Doing"
                description="Documentation differs from reality. At BTC Routes, you work on live production code, collaborate in teams, and deploy real applications."
                points={["Live Production Environments", "Agile Methodologies", "Code Review Sessions"]}
                align="left"
                image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2670&auto=format&fit=crop"
            />

            <section className="py-24 relative overflow-hidden text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl font-bold mb-8">Start Your Tech Career Today</h2>
                    <p className="text-xl text-gray-400 mb-10">Whether you are a student or looking to upskill, BTC Routes has the right path for you.</p>
                    <Link to="/consultation" className="inline-block border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
                        Enquire for Admission
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default BTCRoutes;
