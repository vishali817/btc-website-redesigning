import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import btcLinxLogo from '../../assets/images/btc-linx-logo.png';

const BTCLinxHeader = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/solutions/btc-linx' },
        { name: 'Solutions', path: '/solutions/btc-linx/solutions' },
        { name: 'AI Calling', path: '/solutions/btc-linx/ai-calling' },
        { name: 'Industries', path: '/solutions/btc-linx/industries' },
        { name: 'Technology', path: '/solutions/btc-linx/technology' },
        {
            name: 'More',
            path: '#',
            hasDropdown: true,
            subItems: [
                { name: 'About Us', path: '/solutions/btc-linx/about' }
            ]
        },
    ];

    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-slate-100 py-4"
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link to="/solutions/btc-linx" className="flex items-center">
                    <img
                        src={btcLinxLogo}
                        alt="BTC Linx"
                        className="h-10 w-auto object-contain mix-blend-multiply"
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link, idx) => (
                        <div
                            key={idx}
                            className="relative group"
                            onMouseEnter={() => link.hasDropdown && setActiveDropdown(idx)}
                            onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
                        >
                            <Link
                                to={link.path}
                                className="text-sm font-bold flex items-center gap-1 transition-colors text-slate-700 hover:text-blue-700"
                            >
                                {link.name}
                                {link.hasDropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />}
                            </Link>

                            {/* Dropdown */}
                            {link.hasDropdown && (
                                <div className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden transform transition-all duration-200 origin-top-left ${activeDropdown === idx ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                                    {link.subItems.map((sub, sIdx) => (
                                        <Link
                                            key={sIdx}
                                            to={sub.path}
                                            className="block px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors font-medium border-l-2 border-transparent hover:border-blue-600"
                                        >
                                            {sub.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* CTA Buttons */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link to="/solutions/btc-linx/ai-calling-solutions" className="text-sm font-bold hover:text-blue-700 transition-colors text-slate-700">
                        See AI Demo
                    </Link>
                    <Link to="/solutions/btc-linx/solutions-overview" className="px-6 py-2.5 bg-blue-700 text-white text-sm font-bold rounded-full shadow-md hover:bg-blue-800 transition-all">
                        Get Started
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden text-slate-900"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                            {navLinks.map((link, idx) => (
                                <div key={idx}>
                                    <Link
                                        to={link.path}
                                        className="text-slate-900 font-bold text-lg"
                                        onClick={() => !link.hasDropdown && setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                    {link.hasDropdown && (
                                        <div className="pl-4 mt-2 flex flex-col gap-2 border-l-2 border-slate-100">
                                            {link.subItems.map((sub, sIdx) => (
                                                <Link
                                                    key={sIdx}
                                                    to={sub.path}
                                                    className="text-slate-500 hover:text-blue-600"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default BTCLinxHeader;
