import React from 'react';
import { motion } from 'framer-motion';

const techIcons = [
    {
        name: 'React',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    },
    {
        name: 'Node.js',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    },
    {
        name: 'Python',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    },
    {
        name: 'Flutter',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    },
    {
        name: 'MongoDB',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    },
    {
        name: 'AWS',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', // Using wordmark or simple icon
    },
    {
        name: 'TensorFlow',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
    },
    {
        name: 'Docker',
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    },
];

const TechnologiesSection = () => {
    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden" id="technologies">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-6"
                    >
                        Technologies You Will Master
                    </motion.h2>
                    <p className="text-slate-400">Master the most in-demand tools and frameworks.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
                    {techIcons.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col items-center gap-4 group"
                        >
                            <div className="relative w-24 h-24 flex items-center justify-center">
                                {/* Rotating Aura/Glow */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 rounded-full border border-dashed border-slate-700/50 group-hover:border-white/20"
                                />
                                <div
                                    className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full opacity-50 backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.5)] border border-slate-700 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] transition-all duration-500"
                                />

                                {/* Icon with 3D rotation on hover */}
                                <motion.div
                                    whileHover={{ rotateY: 360 }}
                                    transition={{ duration: 0.8 }}
                                    className="relative z-10 w-12 h-12 flex items-center justify-center"
                                >
                                    <img src={tech.src} alt={tech.name} className="w-full h-full object-contain drop-shadow-lg" />
                                </motion.div>
                            </div>

                            <span className="text-slate-400 font-medium group-hover:text-white transition-colors duration-300">
                                {tech.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechnologiesSection;
