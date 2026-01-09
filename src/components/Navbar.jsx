import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2, ChevronDown } from 'lucide-react';
import btcLogo from '../assets/burj_tech_consultancy_logo.jpg';
import Button from './Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
        setMobileServicesOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        {
            name: 'Services',
            path: '/services',
            dropdown: [
                { name: 'Web Development', path: '/services/web-development' },
                { name: 'App Development', path: '/services/app-development' },
                { name: 'UI / UX Design', path: '/services/ui-ux-design' },
                { name: 'Game Development', path: '/services/game-development' },
                { name: 'AI & ML', path: '/services/ai-ml-development' },
                { name: 'Cloud Services', path: '/services/cloud-services' },
            ]
        },
        {
            name: 'Divisions',
            path: '/divisions',
            dropdown: [
                { name: 'BTC Linx', path: '/solutions/btc-linx' },
                { name: 'BTC Routes', path: '/solutions/btc-routes' },
                { name: 'BTC Zonet', path: '/solutions/btc-zonet' },
            ]
        },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const isServiceActive = location.pathname.startsWith('/services') || location.pathname.startsWith('/solutions');

    return (
        <nav className="fixed w-full z-50 transition-all duration-300 bg-white shadow-md py-4">
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                {/* Logo */}
                <Link to="/" className="flex items-center relative z-50 py-2 ml-8">
                    <img src={btcLogo} alt="Burj Tech Consultancy" className="h-32 w-auto object-contain transition-transform duration-300 hover:scale-105" />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8 mr-32">
                    {navLinks.map((link) => {
                        if (link.dropdown) {
                            return (
                                <div key={link.name} className="relative group">
                                    <Link
                                        to={link.path}
                                        className={`flex items-center font-medium transition-colors hover:text-secondary py-2 ${location.pathname.startsWith(link.path) ? 'text-secondary' : 'text-slate-600'
                                            }`}
                                    >
                                        {link.name}
                                        <ChevronDown className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-200" />
                                    </Link>

                                    {/* Dropdown */}
                                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2 w-56">
                                        <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden p-2">
                                            {link.dropdown.map((subItem) => (
                                                <Link
                                                    key={subItem.name}
                                                    to={subItem.path}
                                                    className={`block px-4 py-2 rounded-lg text-sm hover:bg-slate-50 hover:text-secondary transition-colors ${location.pathname === subItem.path ? 'text-secondary font-semibold bg-slate-50' : 'text-slate-600'
                                                        }`}
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`font-medium transition-colors hover:text-secondary ${location.pathname === link.path ? 'text-secondary' : 'text-slate-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                    <a href="https://www.burjtechconsultancy.com/consultation" className="py-2 px-5 hidden lg:inline-flex bg-secondary hover:bg-secondary/90 text-white font-medium rounded-lg transition-colors">
                        Get Consultation
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-slate-800 focus:outline-none relative z-50"
                    onClick={() => {
                        setIsOpen(!isOpen);
                        if (isOpen) setMobileServicesOpen(false);
                    }}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden fixed inset-0 bg-white z-40 pt-24 px-6 overflow-y-auto">
                    <div className="flex flex-col space-y-2">
                        {navLinks.map((link) => {
                            if (link.dropdown) {
                                return (
                                    <div key={link.name} className="border-b border-slate-100 last:border-0">
                                        <button
                                            onClick={() => setMobileServicesOpen(mobileServicesOpen === link.name ? null : link.name)}
                                            className={`flex items-center justify-between w-full text-lg font-medium py-4 ${location.pathname.startsWith(link.path) ? 'text-secondary' : 'text-slate-600'
                                                }`}
                                        >
                                            {link.name}
                                            <ChevronDown className={`w-5 h-5 transition-transform ${mobileServicesOpen === link.name ? 'rotate-180' : ''}`} />
                                        </button>

                                        <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen === link.name ? 'max-h-96 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
                                            <div className="flex flex-col space-y-3 pl-4 border-l-2 border-slate-100 ml-1">
                                                {link.dropdown.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        to={subItem.path}
                                                        className={`text-base ${location.pathname === subItem.path ? 'text-secondary font-medium' : 'text-slate-500'
                                                            }`}
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            }
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-lg font-medium py-4 border-b border-slate-100 last:border-0 ${location.pathname === link.path ? 'text-secondary' : 'text-slate-600'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        <div className="pt-6">
                            <a href="https://www.burjtechconsultancy.com/consultation" className="w-full flex justify-center py-3 bg-secondary hover:bg-secondary/90 text-white font-medium rounded-lg transition-colors">
                                Get Consultation
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
