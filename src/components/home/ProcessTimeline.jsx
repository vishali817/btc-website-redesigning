import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, PenTool, Layout, Code2, TestTube, Rocket, Settings } from 'lucide-react';

const ProcessTimeline = () => {
    const steps = [
        { icon: ClipboardList, title: "Requirement Analysis", desc: "Understanding business goals and technical feasibility." },
        { icon: PenTool, title: "Scope & Prototyping", desc: "Defining the roadmap and visualizing core features." },
        { icon: Layout, title: "UI/UX Design", desc: "Crafting intuitive and engaging user interfaces." },
        { icon: Code2, title: "Development", desc: "Building robust, scalable code using modern stacks." },
        { icon: TestTube, title: "Testing", desc: "Rigorous QA to ensure bug-free performance." },
        { icon: Rocket, title: "Launch", desc: "Seamless deployment to production environments." },
        { icon: Settings, title: "Maintenance", desc: "Continuous support, updates, and optimization." }
    ];

    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">Our Process</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">How We Deliver Excellence</h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />
                    <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 md:hidden" />

                    <div className="space-y-12">
                        {steps.map((step, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Icon Marker */}
                                    <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full border-4 border-slate-50 shadow-lg z-10 flex items-center justify-center">
                                        <step.icon className="w-6 h-6 text-secondary" />
                                    </div>

                                    {/* Content Card */}
                                    <div className={`ml-20 md:ml-0 md:w-[45%] ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                                        <motion.div
                                            whileHover={{
                                                y: -5,
                                                scale: 1.02,
                                                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                                            }}
                                            transition={{ duration: 0.3 }}
                                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-secondary/50 transition-all"
                                        >
                                            <span className="text-xs font-bold text-slate-400 mb-2 block uppercase tracking-wide">Step 0{index + 1}</span>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                                            <p className="text-slate-600 text-sm">{step.desc}</p>
                                        </motion.div>
                                    </div>

                                    {/* Empty spacer for the other side on desktop */}
                                    <div className="hidden md:block md:w-[45%]" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
