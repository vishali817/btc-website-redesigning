import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Code2, MessageCircle } from 'lucide-react';
import btcLogo from '../assets/burj_tech_consultancy_logo.png';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-6">
                            <img src={btcLogo} alt="Burj Tech Consultancy" className="h-20 w-auto object-contain" />
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Empowering businesses with cutting-edge IT solutions, from web development to AI-driven strategies. We build the future.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.linkedin.com/company/burj-tech-consultancy/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors"><Linkedin className="w-5 h-5" /></a>
                            <a href="https://x.com/burj_tech7571" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="https://www.instagram.com/burj_tech_consultancy/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="https://api.whatsapp.com/message/64YKOIDQIVZOF1?autoload=1&app_absent=0" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary transition-colors"><MessageCircle className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-slate-400 hover:text-secondary transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-slate-400 hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-slate-400 hover:text-secondary transition-colors">Services</Link></li>
                            <li><Link to="/contact" className="text-slate-400 hover:text-secondary transition-colors">Contact Us</Link></li>
                            <li><Link to="/terms-and-conditions" className="text-slate-400 hover:text-secondary transition-colors">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    {/* Services & Divisions */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Services & Divisions</h3>
                        <ul className="space-y-3">
                            <li><Link to="/services/web-development" className="text-slate-400 hover:text-secondary transition-colors">Web Development</Link></li>
                            <li><Link to="/services/app-development" className="text-slate-400 hover:text-secondary transition-colors">Mobile Apps</Link></li>
                            <li><Link to="/services/game-development" className="text-slate-400 hover:text-secondary transition-colors">Game Development</Link></li>
                            <li><Link to="/services/cloud-services" className="text-slate-400 hover:text-secondary transition-colors">Cloud Solutions</Link></li>
                            <li><Link to="/services/ai-ml-development" className="text-slate-400 hover:text-secondary transition-colors">AI & ML</Link></li>
                            <li className="pt-2 border-t border-slate-800"><Link to="/solutions/btc-linx" className="text-slate-400 hover:text-secondary transition-colors">BTC Linx</Link></li>
                            <li><Link to="/solutions/btc-routes" className="text-slate-400 hover:text-secondary transition-colors">BTC Routes</Link></li>
                            <li><Link to="/solutions/btc-zonet" className="text-slate-400 hover:text-secondary transition-colors">BTC Zonet</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Contact Info</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-slate-400">
                                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                                <span>No. 469 Pavalamalli St, Extn. Narasimhapuram, Kakkalur, Tiruvallur - 602 003, Tamil Nadu, India</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400">
                                <Phone className="w-5 h-5 text-secondary shrink-0" />
                                <span>+91 9444369625</span>
                            </li>
                            <li className="flex items-center space-x-3 text-slate-400">
                                <Mail className="w-5 h-5 text-secondary shrink-0" />
                                <span>burjtechconsultancy@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Burj Tech Consultancy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
