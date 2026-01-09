import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Linkedin, Twitter, Instagram, MessageCircle } from 'lucide-react';
import Button from '../Button';

const ContactSection = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">
                        Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">
                        Let's Start a Conversation
                    </h2>
                    <p className="text-lg text-slate-600">
                        Have a project in mind? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                    >
                        <h3 className="text-2xl font-bold text-slate-900 mb-8">Contact Information</h3>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0 text-secondary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Our Office</h4>
                                    <p className="text-slate-600 leading-relaxed">
                                        No. 469 Pavalamalli St, Extn. Narasimhapuram,<br />
                                        Kakkalur, Tiruvallur - 602 003,<br />
                                        Tamil Nadu, India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0 text-secondary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Email Us</h4>
                                    <a href="mailto:burjtechconsultancy@gmail.com" className="text-slate-600 hover:text-secondary transition-colors">
                                        burjtechconsultancy@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0 text-secondary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 mb-1">Call Us</h4>
                                    <a href="tel:+919444369625" className="text-slate-600 hover:text-secondary transition-colors">
                                        +91 9444369625
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h4 className="font-bold text-slate-900 mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                <a href="https://www.linkedin.com/company/burj-tech-consultancy/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#0077b5] hover:text-white transition-all">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href="https://x.com/burj_tech7571" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="https://www.instagram.com/burj_tech_consultancy/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#E1306C] hover:text-white transition-all">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="https://api.whatsapp.com/message/64YKOIDQIVZOF1?autoload=1&app_absent=0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#25D366] hover:text-white transition-all">
                                    <MessageCircle className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm hover:border-secondary/50 transition-all duration-300"
                    >
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="Doe" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <Button variant="primary" className="w-full py-4 text-lg">
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
