import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Globe, FolderGit2 } from 'lucide-react';

const benefits = [
    {
        id: 1,
        title: "Expert Mentorship",
        description: "Get guidance from industry professionals with years of real-world experience.",
        pill: "1:1 Sessions",
        icon: Users
    },
    {
        id: 2,
        title: "Industry Certification",
        description: "Earn recognized certificates that validate your skills to employers.",
        pill: "Verified Certificates",
        icon: Award
    },
    {
        id: 3,
        title: "Real-world Exposure",
        description: "Work on live projects and understand industry workflows.",
        pill: "Live Projects",
        icon: Globe
    },
    {
        id: 4,
        title: "Portfolio Projects",
        description: "Build a strong portfolio of 5+ industry-grade projects.",
        pill: "Git Profile Building",
        icon: FolderGit2
    }
];

const WhyChooseSection = () => {
    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden" id="why-choose">

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        Why Choose Our Programs?
                    </motion.h2>
                    <p className="text-lg text-slate-600">
                        We provide comprehensive benefits to kickstart your tech career and ensure your success
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:shadow-yellow-500/10 transition-all duration-300"
                        >
                            {/* Gradient Top Line */}
                            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-yellow-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            <div className="w-14 h-14 rounded-2xl bg-yellow-100 text-yellow-600 flex items-center justify-center mb-6 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
                                <item.icon size={28} />
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                            <p className="text-slate-500 mb-8 text-sm leading-relaxed">{item.description}</p>

                            <div className="inline-block px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold border border-yellow-100 uppercase tracking-wide">
                                {item.pill}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseSection;
