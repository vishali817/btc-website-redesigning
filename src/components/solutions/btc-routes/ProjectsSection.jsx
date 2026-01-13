import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Code2, FileText, Rocket } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: "Project Planning",
        description: "We define the scope, requirements, and architecture of the project to ensure a solid foundation.",
        icon: ClipboardList,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        id: 2,
        title: "Development",
        description: "Our developers write clean, efficient, and scalable code to bring the project ideas to life.",
        icon: Code2,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20"
    },
    {
        id: 3,
        title: "Documentation",
        description: "Comprehensive documentation is created to make future maintenance and updates seamless.",
        icon: FileText,
        color: "text-teal-400",
        bg: "bg-teal-500/10",
        border: "border-teal-500/20"
    },
    {
        id: 4,
        title: "Deployment",
        description: "We deploy the application to live servers, ensuring it is secure, fast, and accessible.",
        icon: Rocket,
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    }
];

const ProjectsSection = () => {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] mask-gradient-to-b" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h4 className="text-blue-500 font-semibold tracking-widest uppercase text-sm mb-3">Our Services</h4>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Professional Project Development</h2>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-8">
                        We specialize in guiding students through their final year projects with industry expertise, modern technologies, and comprehensive support.
                    </p>
                    {/* Technologies Pills */}
                    <div className="flex flex-wrap justify-center gap-2 mb-12">
                        {["React", "Node.js", "Python", "Flutter", "MongoDB", "AWS", "TensorFlow", "Docker"].map(tech => (
                            <span key={tech} className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400 border border-slate-700">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative"
                        >
                            {/* Connecting Line (Desktop) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-[2px] bg-gradient-to-r from-slate-800 to-slate-900 -z-10 group-even:from-slate-800" />
                            )}

                            <div className="h-full bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-2xl hover:border-slate-600 hover:bg-slate-800/80 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                                <div className={`w-16 h-16 rounded-2xl ${step.bg} ${step.border} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <step.icon className={`${step.color}`} size={32} />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                    {step.description}
                                </p>

                                <div className={`h-1 w-12 rounded bg-gradient-to-r ${step.color.replace('text-', 'from-').replace('-400', '-500')} to-transparent`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <div className="inline-block">
                        <p className="text-slate-400 mb-4 font-medium uppercase tracking-wide text-sm">Start Your Project Today</p>
                        <div className="p-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500">
                            <a href="/consultation" className="block px-12 py-4 bg-slate-950 rounded-full text-white font-bold hover:bg-slate-900 transition-colors">
                                Get Started
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;
