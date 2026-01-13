import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import btcLogo from '../../../assets/images/btc-routes-logo.png';

const BTCRoutesFooter = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-900 relative pt-20 pb-10">
            {/* Pre-Footer Quote */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" />

            <div className="container mx-auto px-6">

                {/* Pre-Footer Quote Block */}
                <div className="mb-20 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl -z-10 rounded-full" />
                    <div className="text-center max-w-2xl mx-auto p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                        <div className="text-4xl mb-4">💻</div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                            "Your journey in tech starts with one line of code."
                        </h3>
                    </div>
                </div>

                {/* Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <img src={btcLogo} alt="BTC Routes" className="h-20 w-auto mb-6 opacity-90" />
                        <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
                            Empowering the next generation of tech leaders through industry-focused training, real-world internships, and guaranteed placement support.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 border border-slate-800 hover:border-blue-500">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Home', 'About Us', 'Courses', 'Projects', 'Contact'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors hover:pl-1 block">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Internships */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Internships</h4>
                        <ul className="space-y-3">
                            {['Web Development', 'App Development', 'AI & Data Science', 'Machine Learning'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors hover:pl-1 block">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-3">
                            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'FAQs'].map(link => (
                                <li key={link}>
                                    <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors hover:pl-1 block">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                    <p className="text-slate-500 text-sm">
                        &copy; 2025 BTC Routes. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                        <span>Made with ❤️ for aspiring tech students</span>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default BTCRoutesFooter;
