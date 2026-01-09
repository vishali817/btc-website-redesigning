import React from 'react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const slideInLeft = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const slideInRight = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const iconPulse = {
        animate: {
            scale: [1, 1.1, 1],
            opacity: [1, 0.8, 1],
            transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }
    };

    return (
        <Layout>
            <section className="relative py-24 bg-slate-50 overflow-hidden min-h-screen">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
                    <motion.div
                        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-20 left-10 w-4 h-4 bg-secondary/20 rounded-full"
                    />
                    <motion.div
                        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-40 right-20 w-6 h-6 bg-accent/20 rounded-full"
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, margin: "-50px" }}
                        variants={fadeInUp}
                        className="text-center mb-20"
                    >
                        <div className="inline-block relative">
                            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900">
                                Get In Touch
                            </h1>
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-secondary to-accent rounded-full opacity-80"
                            />
                        </div>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto mt-6 leading-relaxed">
                            Have a project in mind? We'd love to hear from you. Send us a message and we'll get back to you shortly.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto items-start">
                        {/* Contact Info Card */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, margin: "-50px" }}
                            variants={slideInLeft}
                            className="bg-slate-900/95 backdrop-blur-xl text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-bl-full -mr-10 -mt-10 transition-all duration-500 group-hover:bg-secondary/20" />
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-tr-full -ml-8 -mb-8 transition-all duration-500 group-hover:bg-accent/20" />

                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                                <p className="text-slate-400 mb-12 leading-relaxed text-lg">
                                    Fill out the form or contact us directly using the information below. We are always ready to start a conversation.
                                </p>

                                <div className="space-y-10">
                                    {[
                                        { icon: MapPin, title: "Our Office", content: "No. 469 Pavalamalli St, Extn. Narasimhapuram, Kakkalur, Tiruvallur - 602 003, Tamil Nadu, India" },
                                        { icon: Phone, title: "Phone", content: "+91 94443 69625" },
                                        { icon: Mail, title: "Email", content: "burjtechconsultancy@gmail.com" }
                                    ].map((item, index) => (
                                        <motion.div
                                            key={index}
                                            className="flex items-start space-x-6 group/item"
                                            whileHover={{ x: 5 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <motion.div
                                                variants={iconPulse}
                                                className="w-14 h-14 bg-slate-800/80 rounded-2xl flex items-center justify-center text-secondary shrink-0 border border-slate-700/50 group-hover/item:border-secondary/50 group-hover/item:shadow-lg transition-all duration-300"
                                            >
                                                <item.icon className="w-7 h-7" />
                                            </motion.div>
                                            <div>
                                                <h4 className="text-xl font-semibold mb-2 group-hover/item:text-secondary transition-colors">{item.title}</h4>
                                                <p className="text-slate-400 leading-relaxed max-w-xs">{item.content}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, margin: "-50px" }}
                            variants={slideInRight}
                            className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-xl border border-white/50 relative"
                        >
                            <form className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-slate-700 ml-1">First Name</label>
                                        <motion.input
                                            whileFocus={{ scale: 1.01, borderColor: "#38bdf8" }}
                                            type="text"
                                            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-secondary/10 outline-none transition-all duration-200"
                                            placeholder="John"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-semibold text-slate-700 ml-1">Last Name</label>
                                        <motion.input
                                            whileFocus={{ scale: 1.01, borderColor: "#38bdf8" }}
                                            type="text"
                                            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-secondary/10 outline-none transition-all duration-200"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                                    <motion.input
                                        whileFocus={{ scale: 1.01, borderColor: "#38bdf8" }}
                                        type="email"
                                        className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-secondary/10 outline-none transition-all duration-200"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700 ml-1">Service Interest</label>
                                    <motion.div whileFocus={{ scale: 1.01 }} className="relative">
                                        <select className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-secondary/10 focus:border-secondary outline-none transition-all duration-200 appearance-none cursor-pointer">
                                            <option>Web Development</option>
                                            <option>Mobile App Development</option>
                                            <option>Game Development</option>
                                            <option>AI & Machine Learning</option>
                                            <option>Cloud Services</option>
                                            <option>Other</option>
                                        </select>
                                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-slate-700 ml-1">Message</label>
                                    <motion.textarea
                                        whileFocus={{ scale: 1.01, borderColor: "#38bdf8" }}
                                        rows="4"
                                        className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-secondary/10 outline-none transition-all duration-200 resize-none"
                                        placeholder="Tell us about your project or inquiry..."
                                    ></motion.textarea>
                                </div>

                                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Button variant="primary" className="w-full text-lg py-4 shadow-xl hover:shadow-2xl shadow-secondary/20 flex items-center justify-center gap-2 group">
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                                    </Button>
                                </motion.div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </Layout >
    );
};

export default Contact;
