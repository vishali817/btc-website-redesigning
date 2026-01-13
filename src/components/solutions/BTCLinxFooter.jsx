import React from 'react';
import { ArrowRight, CheckCircle, Shield, Play } from 'lucide-react';

const BTCLinxFooter = () => {
    return (
        <footer className="bg-slate-950 pt-16 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-50" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Content */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-6 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" /> Live Available
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                                See <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">BTC Linx</span> in Action
                            </h2>
                            <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-md font-light">
                                Experience how our intelligent connectivity solutions can transform your enterprise infrastructure.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    "Live AI Calling Demo",
                                    "Custom Integration Overview",
                                    "Security Architecture Deep Dive",
                                    "Personalized ROI Report"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-300">
                                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 border border-blue-500/20">
                                            <CheckCircle size={14} />
                                        </div>
                                        <span className="text-sm font-medium tracking-wide">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                                <span>No sales pressure</span>
                                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                                <span>30-minute session</span>
                            </div>
                        </div>

                        {/* Right: Booking Card */}
                        <div className="bg-slate-950/80 rounded-2xl p-8 shadow-2xl border border-white/10 backdrop-blur-md relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[50px]" />

                            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Book Your Demo</h3>
                            <p className="text-slate-400 text-sm mb-8 relative z-10">Get a tailored walkthrough of our platform.</p>

                            <form className="space-y-5 relative z-10">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2 tracking-wider">Business Email</label>
                                    <input
                                        type="email"
                                        placeholder="name@company.com"
                                        className="w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium placeholder:text-slate-600"
                                    />
                                </div>
                                <button className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_10px_20px_rgba(37,99,235,0.2)] hover:shadow-[0_15px_30px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5">
                                    Schedule Demo <ArrowRight size={18} />
                                </button>
                            </form>

                            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4 relative z-10">
                                <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors">
                                    <Play size={16} className="text-cyan-400" /> Watch Video
                                </button>
                                <button className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-white transition-colors justify-end">
                                    View Solutions
                                </button>
                            </div>

                            <div className="mt-6 flex items-center justify-between text-[10px] sm:text-xs text-slate-400 bg-white/5 p-3 rounded-lg border border-white/5">
                                <div className="flex items-center gap-1.5 font-medium">
                                    <Shield size={12} className="text-emerald-400" /> SOC 2
                                </div>
                                <div className="flex items-center gap-1.5 font-medium">
                                    <Shield size={12} className="text-blue-400" /> GDPR
                                </div>
                                <div className="flex items-center gap-1.5 font-medium">
                                    <span className="text-amber-400">★</span> 4.9/5
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>
                        &copy; {new Date().getFullYear()} BTC Linx. All rights reserved.
                    </p>
                    <div className="flex gap-8 mt-4 md:mt-0 font-medium opacity-60 hover:opacity-100 transition-opacity">
                        <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-cyan-400 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default BTCLinxFooter;
