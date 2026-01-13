import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SolutionCard = ({ title, description, icon: Icon, to, color = "blue", image, logo, logoClass = "h-16 w-auto" }) => {
    const colorVariants = {
        blue: "from-secondary/10 to-accent/10 hover:from-secondary/20 hover:to-accent/20 border-secondary/20 hover:border-secondary/50 text-secondary",
        purple: "from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 border-purple-200/20 hover:border-purple-400/50 text-purple-400",
        emerald: "from-emerald-500/10 to-teal-500/10 hover:from-emerald-500/20 hover:to-teal-500/20 border-emerald-200/20 hover:border-emerald-400/50 text-emerald-400",
        orange: "from-orange-500/10 to-amber-500/10 hover:from-orange-500/20 hover:to-amber-500/20 border-orange-200/20 hover:border-orange-400/50 text-orange-400",
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`group relative p-8 rounded-2xl border backdrop-blur-sm bg-gradient-to-br transition-all duration-300 overflow-hidden ${colorVariants[color]}`}
        >
            {image && (
                <div className="absolute inset-0 z-0">
                    <img src={image} alt={title} className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 grayscale group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/50" />
                </div>
            )}

            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />

            <div className="relative z-20 flex flex-col h-full">
                <div className="mb-6 p-4 rounded-xl bg-white/5 w-[200px] h-[96px] flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-lg">

                    {logo ? (
                        <img
                            src={logo}
                            alt={title}
                            className={`${logoClass} object-contain`}
                            style={{ transform: title === "BTC Linx" ? "scaleX(1.4)" : "none" }}
                        />

                    ) : (
                        <Icon size={32} className="currentColor" />
                    )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
                    {title}
                </h3>

                <p className="text-gray-300 mb-8 flex-grow leading-relaxed font-light">
                    {description}
                </p>

                <Link
                    to={to}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 group-hover:text-white transition-colors"
                >
                    Explore Solution
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </motion.div>
    );
};

export default SolutionCard;
