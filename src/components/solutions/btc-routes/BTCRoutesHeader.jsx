import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import btcLogo from '../../../assets/images/btc-routes-logo.png';

const BTCRoutesHeader = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/solutions/btc-routes#about' },
        { name: 'Courses', path: '/solutions/btc-routes#courses' },
        { name: 'Internship', path: '/solutions/btc-routes#internships' },
        { name: 'Projects', path: '/solutions/btc-routes#projects' },
        { name: 'Hire With Us', path: '/contact' },
        { name: 'Apply', path: '/solutions/btc-routes#apply', isCta: true },
        { name: 'Contact', path: '/solutions/btc-routes#contact' },
    ];

    const scrollToSection = (id) => {
        setMobileMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${scrolled
                ? 'shadow-md py-3'
                : 'py-5'
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link to="/solutions/btc-routes" className="flex items-center gap-3 group">
                    <img src={btcLogo} alt="BTC Routes" className="h-16 w-auto object-contain" />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <div key={link.name} className="relative group">
                            {link.isCta ? (
                                <Link
                                    to={link.path} // Or use onClick for scroll
                                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300"
                                >
                                    {link.name}
                                </Link>
                            ) : (
                                <a
                                    href={link.path}
                                    className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                                </a>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden text-slate-900 p-2"
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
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
                        <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`text-base font-medium py-2 border-b border-slate-50 last:border-0 ${link.isCta ? 'text-blue-600 font-bold' : 'text-slate-700'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default BTCRoutesHeader;
