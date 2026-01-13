import React from 'react';
import { motion } from 'framer-motion';
import { Target, Flag, Compass, Quote } from 'lucide-react';

const AboutSection = () => {
    return (
        <section className="bg-slate-900 py-24 overflow-hidden relative" id="about">
            {/* Background */}
            <div className="absolute top-0 left-0 w-full h-full bg-slate-900">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">

                {/* About Content & VMG Grid */}
                <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-blue-500 font-bold uppercase tracking-widest mb-3 text-sm">Who We Are</h4>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">About Us</h2>

                        <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                            <p>
                                We are a dynamic IT services company committed to nurturing the next generation of tech talent.
                                BTC Routes is a premier division of Burj Tech Consultancy, dedicated to bridging the gap between academic learning and industry requirements.
                            </p>
                            <p>
                                We provide comprehensive IT training, internship programs, and career guidance to students and professionals.
                                Our curriculum is designed by industry experts to ensure you are ready for the challenges of the modern tech workforce.
                            </p>
                        </div>
                    </motion.div>

                    {/* VMG Cards */}
                    <div className="grid gap-6">
                        {[
                            { title: "Our Vision", text: "To be the globally preferred destination for tech education, fostering innovation and excellence.", icon: Compass, color: "blue" },
                            { title: "Our Mission", text: "To empower individuals with cutting-edge technical skills and practical experience.", icon: Flag, color: "red" },
                            { title: "Our Goal", text: "To transform every student into a confident, job-ready professional.", icon: Target, color: "green" }
                        ].map((card, i) => (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:border-slate-500 transition-all hover:-translate-y-1 hover:shadow-lg group"
                            >
                                <div className="flex items-start gap-5">
                                    <div className={`p-3 rounded-xl bg-slate-800 border border-slate-700 text-${card.color}-400 group-hover:bg-${card.color}-500/10 transition-colors`}>
                                        <card.icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{card.title}</h3>
                                        <p className="text-slate-400 leading-relaxed text-sm">{card.text}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Testimonial / Quote Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center relative"
                >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-slate-800 opacity-50">
                        <Quote size={80} fill="currentColor" />
                    </div>

                    <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight italic relative z-10 mb-6 font-serif">
                        "We turn classroom learners into <br /> industry-ready creators."
                    </h3>

                    <div className="flex items-center justify-center gap-2 text-blue-500 font-medium tracking-wide uppercase text-sm">
                        <span className="w-8 h-[2px] bg-blue-500" />
                        BTC Routes Team
                        <span className="w-8 h-[2px] bg-blue-500" />
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default AboutSection;
