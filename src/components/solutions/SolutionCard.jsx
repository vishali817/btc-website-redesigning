import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SolutionCard = ({ title, description, icon: Icon, to, color = "blue", image, logo, logoClass = "h-16 w-auto" }) => {
    // Map colors to gradients/accents for hover effects (matching About.jsx style)
    const accents = {
        blue: { border: "group-hover:border-blue-500", shadow: "group-hover:shadow-blue-500/20", text: "text-blue-600", bg: "bg-blue-50" },
        purple: { border: "group-hover:border-purple-500", shadow: "group-hover:shadow-purple-500/20", text: "text-purple-600", bg: "bg-purple-50" },
        emerald: { border: "group-hover:border-emerald-500", shadow: "group-hover:shadow-emerald-500/20", text: "text-emerald-600", bg: "bg-emerald-50" },
        orange: { border: "group-hover:border-orange-500", shadow: "group-hover:shadow-orange-500/20", text: "text-orange-600", bg: "bg-orange-50" },
    };

    const accent = accents[color] || accents.blue;

    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02,
                rotateX: 2,
                rotateY: 2,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
            }}
            className={`group relative p-8 rounded-2xl bg-[#e9f4ff] border border-slate-200 transition-all duration-300 overflow-hidden preserve-3d perspective-1000 ${accent.border}`}
        >
            {image && (
                <div className="absolute inset-0 z-0">
                    <img src={image} alt={title} className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
                </div>
            )}

            {/* Gradient Hover Glow (from About page style) */}
            <div className={`absolute inset-0 bg-gradient-to-br from-white via-white to-${color}-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

            <div className="relative z-20 flex flex-col h-full">
                <div className={`mb-6 p-4 rounded-xl bg-white w-[200px] h-[96px] flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    {logo ? (
                        <img
                            src={logo}
                            alt={title}
                            className={`${logoClass} object-contain`}
                            style={{ transform: title === "BTC Linx" ? "scaleX(1.4)" : "none" }}
                        />
                    ) : (
                        <Icon size={32} className={accent.text} />
                    )}
                </div>

                <h3 className={`text-2xl font-bold text-slate-900 mb-3 group-hover:${accent.text} transition-colors`}>
                    {title}
                </h3>

                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">
                    {description}
                </p>

                <Link
                    to={to}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors"
                >
                    Explore Solution
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Decorative Corner Gradient (About style) */}
            <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-${color}-400 to-${color}-600 opacity-0 rounded-full blur-2xl group-hover:opacity-10 group-hover:scale-150 transition-all duration-700 pointer-events-none`} />
        </motion.div>
    );
};

export default SolutionCard;
