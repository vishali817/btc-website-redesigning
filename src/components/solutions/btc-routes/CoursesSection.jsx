import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Rocket, Target, ArrowRight } from 'lucide-react';

const coursesOverview = [
    {
        id: 1,
        title: "Courses",
        description: "Master in-demand skills from industry experts",
        icon: BookOpen,
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: 2,
        title: "Internships",
        description: "Gain hands-on experience with real projects",
        icon: Briefcase,
        color: "from-purple-500 to-pink-500"
    },
    {
        id: 3,
        title: "Projects",
        description: "Build real-world solutions to strengthen your portfolio",
        icon: Rocket,
        color: "from-orange-500 to-red-500"
    },
    {
        id: 4,
        title: "Placement",
        description: "Get guided to your dream job with expert mentorship",
        icon: Target,
        color: "from-emerald-500 to-green-500"
    }
];

const CoursesSection = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-slate-50/50" />

            <div className="container mx-auto px-6 relative z-10">

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coursesOverview.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative h-full perspective-1000"
                        >
                            <div className="relative h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 backdrop-blur-xl overflow-hidden transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-blue-500/10">

                                {/* Gradient Border Effect on Hover */}
                                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />

                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} p-4 text-white mb-6 shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
                                    <item.icon className="w-full h-full" />
                                </div>

                                {/* Content */}
                                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-slate-500 leading-relaxed mb-6">
                                    {item.description}
                                </p>

                                {/* Arrow */}
                                <div className="absolute top-8 right-8 text-slate-300 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100">
                                    <ArrowRight size={24} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoursesSection;
