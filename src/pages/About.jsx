import React from 'react';
import Layout from '../components/Layout';
import { Target, Eye, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <Layout>
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Innovating for a Digital Future</h1>
                        <p className="text-xl text-slate-600 leading-relaxed">
                            At Burj Tech Consultancy, we believe in the power of technology to transform businesses. Located in Tiruvallur, we are a team of passionate developers, designers, and strategists dedicated to delivering world-class IT solutions.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
                        {[
                            { icon: Target, title: "Our Mission", desc: "To empower businesses with scalable, efficient, and innovative technology solutions that drive real growth." },
                            { icon: Eye, title: "Our Vision", desc: "To be a global leader in IT consultancy, recognized for our commitment to quality, integrity, and client success." },
                            { icon: Users, title: "Our Values", desc: "We prioritize transparency, collaboration, and continuous learning in every project we undertake." }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center"
                            >
                                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary">
                                    <item.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                                <p className="text-slate-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Journey</h2>
                            <div className="space-y-4 text-slate-600 leading-relaxed">
                                <p>
                                    Established with a vision to bridge the gap between complex technology and business needs, Burj Tech Consultancy has grown from a small team of enthusiasts to a full-service IT firm.
                                </p>
                                <p>
                                    We specialize in understanding the unique challenges of our clients and crafting bespoke solutions. Whether it's a simple website or a complex enterprise application, we bring the same level of dedication and expertise to the table.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-secondary to-accent rounded-2xl transform rotate-3 opacity-20"></div>
                            <div className="bg-slate-900 p-8 rounded-2xl shadow-xl relative z-10 text-white">
                                <h3 className="text-2xl font-bold mb-4">Why We Are Different</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                                        <span>Local presence in Tiruvallur with global standards</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                                        <span>Agile development methodology</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                                        <span>Focus on long-term partnerships</span>
                                    </li>
                                    <li className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                                        <span>Cost-effective without compromising quality</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default About;
