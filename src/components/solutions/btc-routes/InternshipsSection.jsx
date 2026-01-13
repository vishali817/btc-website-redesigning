import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Briefcase, Award, ArrowUpRight, Clock } from 'lucide-react';

const internships = [
    {
        id: 1,
        title: "Web Development Internship",
        duration: "1 Month",
        type: "Short Term",
        description: "Intensive training on HTML, CSS, JS, and React basics with a mini-project.",
        tags: ["Frontend", "React", "Live Project"],
        color: "from-blue-500 to-indigo-500"
    },
    {
        id: 2,
        title: "Full Stack Internship",
        duration: "3 Months",
        type: "Professional",
        description: "Complete MERN stack journey. Build a full-fledged e-commerce or social media app.",
        tags: ["MERN Stack", "Database", "API Integration"],
        color: "from-purple-500 to-pink-500"
    },
    {
        id: 3,
        title: "Mobile App Internship",
        duration: "1 Month",
        type: "Short Term",
        description: "Get started with Flutter or React Native and build your first Android/iOS app.",
        tags: ["Flutter", "Dart", "Mobile UI"],
        color: "from-cyan-500 to-blue-500"
    },
    {
        id: 4,
        title: "AI & ML Internship",
        duration: "6 Months",
        type: "Advanced",
        description: "Deep dive into algorithms, model training, and deployment. Industry-standard research projects.",
        tags: ["Python", "TensorFlow", "Research"],
        color: "from-emerald-500 to-teal-500"
    },
    {
        id: 5,
        title: "UI/UX Design Internship",
        duration: "3 Months",
        type: "Professional",
        description: "Master Figma, wireframing, and prototyping. Design user-centric interfaces.",
        tags: ["Figma", "Prototyping", "Design Systems"],
        color: "from-orange-500 to-red-500"
    },
    {
        id: 6,
        title: "Backend Engineering",
        duration: "6 Months",
        type: "Advanced",
        description: "Focus on system architecture, scalability, and cloud deployment (AWS/Azure).",
        tags: ["Node.js", "Docker", "AWS"],
        color: "from-indigo-500 to-violet-500"
    }
];

const filters = ["All Programs", "1 Month", "3 Months", "6 Months"];

const InternshipsSection = () => {
    const [filter, setFilter] = useState("All Programs");

    const filteredInternships = filter === "All Programs"
        ? internships
        : internships.filter(item => item.duration === filter);

    return (
        <section className="py-24 bg-[#e9f4ff] relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#195bac]/5 -skew-x-12 opacity-50" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h4 className="text-orange-600 font-semibold tracking-wider uppercase mb-2">Kickstart Your Career</h4>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Internship Programs</h2>
                        <p className="text-slate-600 text-lg">
                            Gain real-world experience. Our internships are designed to bridge the gap between academic learning and industry requirements.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === f
                                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredInternships.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl blur-sm opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10" />

                                <div className={`h-full bg-white border border-slate-200 rounded-2xl p-8 hover:border-[#195bac]/30 transition-colors duration-300 relative overflow-hidden flex flex-col shadow-lg`}>
                                    {/* Top Line */}
                                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${item.color}`} />

                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`p-3 rounded-lg bg-gradient-to-br ${item.color} bg-opacity-10 bg-clip-border`}>
                                            <Briefcase className="text-white" size={24} />
                                        </div>
                                        <span className="flex items-center gap-1 text-slate-500 text-xs font-semibold bg-slate-100 border border-slate-200 px-3 py-1 rounded-full">
                                            <Clock size={12} /> {item.duration}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                                        {item.title}
                                    </h3>

                                    <p className="text-slate-600 text-sm mb-6 flex-grow">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {item.tags.map(tag => (
                                            <span key={tag} className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded border border-slate-200">
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>

                                    <button className="w-full py-3 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-[#195bac] hover:text-white hover:border-[#195bac] transition-all flex items-center justify-center gap-2 group/btn">
                                        Apply Now <ArrowUpRight size={18} className="group-hover/btn:rotate-45 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default InternshipsSection;
