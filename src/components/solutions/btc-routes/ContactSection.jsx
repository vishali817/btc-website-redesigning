import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Zap, Send } from 'lucide-react';

const ContactSection = () => {
    return (
        <section className="relative py-24 bg-slate-950 overflow-hidden" id="contact">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">

                {/* Heading */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                    >
                        Let's Start a Conversation
                    </motion.h2>
                    <p className="text-slate-400 text-lg">
                        Ready to begin your tech journey? Reach out to us and we'll help you get started.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Left: Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Location */}
                        <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                            <div className="p-3 bg-slate-800 rounded-xl text-blue-400 shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-2">Our Location</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    No.469, Pavalamalli Street<br />
                                    Narasimhapuram, Kakkalur<br />
                                    Tiruvallur - 602 003
                                </p>
                            </div>
                        </div>

                        {/* Phone & Email */}
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                                <div className="p-3 bg-slate-800 rounded-xl text-green-400 w-fit">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Phone Number</h3>
                                    <p className="text-slate-400">+91 9444369625</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4 p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                                <div className="p-3 bg-slate-800 rounded-xl text-orange-400 w-fit">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Email Address</h3>
                                    <p className="text-slate-400 text-sm break-all">info.btcroutes@gmail.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Working Hours */}
                        <div className="flex items-start gap-5 p-6 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:bg-slate-800 transition-colors">
                            <div className="p-3 bg-slate-800 rounded-xl text-purple-400 shrink-0">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-bold mb-2">Working Hours</h3>
                                <div className="space-y-1 text-slate-400">
                                    <div className="flex justify-between w-48">
                                        <span>Mon - Fri:</span>
                                        <span>9:00 AM - 6:30 PM</span>
                                    </div>
                                    <div className="flex justify-between w-48">
                                        <span>Sat:</span>
                                        <span>10:00 AM - 4:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Fast Response Card */}
                        <div className="flex items-center gap-4 p-5 rounded-xl bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                            <div className="p-2 bg-blue-500/20 rounded-full text-blue-400 animate-pulse">
                                <Zap size={20} fill="currentColor" />
                            </div>
                            <div>
                                <h3 className="text-blue-100 font-bold text-sm">Fast Response Time</h3>
                                <p className="text-blue-200/60 text-xs">We typically reply within 2 hours during business hours</p>
                            </div>
                        </div>

                    </motion.div>

                    {/* Right: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden"
                    >
                        {/* Decorative Top Bar */}
                        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 to-purple-600" />

                        <h3 className="text-2xl font-bold text-slate-800 mb-6">Send us a message</h3>

                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">First Name</label>
                                    <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-800 placeholder:text-slate-400" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-600">Last Name</label>
                                    <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-800 placeholder:text-slate-400" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600">Email Address</label>
                                <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-800 placeholder:text-slate-400" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600">Phone Number</label>
                                <input type="tel" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-800 placeholder:text-slate-400" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-600">Message</label>
                                <textarea rows="4" placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-slate-800 placeholder:text-slate-400 resize-none"></textarea>
                            </div>

                            <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 group">
                                Send Message
                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;
