import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
    const technologies = [
        { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
        { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
        { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
        { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
        { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
        { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
        { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
        { name: "Anaconda", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg" },
        { name: "Jupyter Notebook", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" }
    ];

    return (
        <section className="py-24 bg-slate-900 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            <div className="container mx-auto px-6 text-center relative z-10">
                <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-6 block">Powering Innovation</span>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-16">Technologies We Master</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 max-w-7xl mx-auto">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -5, scale: 1.05 }}
                            className="group flex flex-col items-center justify-center p-4 bg-slate-800/30 rounded-2xl hover:bg-slate-800/80 transition-all duration-300 border border-transparent hover:border-secondary/20 hover:shadow-[0_0_20px_rgba(56,189,248,0.15)]"
                        >
                            <div className="w-16 h-16 mb-4 flex items-center justify-center -ml-2">
                                <motion.img
                                    src={tech.icon}
                                    alt={tech.name}
                                    animate={{ rotateY: 360 }}
                                    transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                                    whileHover={{ filter: "drop-shadow(0 0 10px rgba(56,189,248,0.6))" }}
                                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 transform-style-3d"
                                />
                            </div>
                            <span className="text-slate-400 font-medium text-sm group-hover:text-white transition-colors">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechStack;
