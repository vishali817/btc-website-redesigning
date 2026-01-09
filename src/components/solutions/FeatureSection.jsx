import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const FeatureSection = ({ title, subtitle, description, points = [], image, align = 'left' }) => {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className={`absolute top-1/2 ${align === 'left' ? '-left-64' : '-right-64'} -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none`} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex flex-col lg:flex-row items-center gap-16 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}>

                    {/* Content */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h4 className="text-blue-400 font-semibold tracking-wide uppercase mb-3">{subtitle}</h4>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">{title}</h2>
                            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                {description}
                            </p>

                            <div className="grid gap-4">
                                {points.map((point, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="text-blue-500 mt-1 shrink-0" size={20} />
                                        <span className="text-gray-300">{point}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Connected Lines Visual - if no image provided, we create a code/tech visual */}
                    <div className="flex-1 w-full relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-gray-900/50 backdrop-blur-sm aspect-video flex items-center justify-center group"
                        >
                            {image ? (
                                <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            ) : (
                                // Default Tech Visual Placeholder if no image passed
                                <div className="w-full h-full relative bg-gradient-to-br from-gray-900 to-black p-8">
                                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
                                    <div className="relative z-10 space-y-4">
                                        <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse"></div>
                                        <div className="h-2 w-1/2 bg-white/10 rounded animate-pulse delay-75"></div>
                                        <div className="h-2 w-full bg-white/10 rounded animate-pulse delay-150"></div>
                                        <div className="grid grid-cols-3 gap-2 mt-8">
                                            <div className="h-20 rounded bg-white/5 border border-white/5 mx-auto w-full"></div>
                                            <div className="h-20 rounded bg-blue-500/10 border border-blue-500/20 mx-auto w-full"></div>
                                            <div className="h-20 rounded bg-white/5 border border-white/5 mx-auto w-full"></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
