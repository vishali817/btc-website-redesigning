import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SolutionCard = ({ title, description, icon: Icon, to, color = "blue", image, logo, logoClass = "h-16 w-auto" }) => {
    // Exact style mapping from About.jsx
    const styles = {
        blue: {
            border: "hover:border-blue-500",
            shadow: "hover:shadow-blue-500/20",
            text: "text-blue-600",
            grad: "from-blue-500 to-cyan-500",
            bg: "to-blue-50",

            // Icon specific
            iconBg: "bg-blue-50 hover:bg-blue-600",
            iconText: "text-blue-600 hover:text-white"
        },
        purple: {
            border: "hover:border-purple-500",
            shadow: "hover:shadow-purple-500/20",
            text: "text-purple-600",
            grad: "from-purple-500 to-pink-500",
            bg: "to-purple-50",

            iconBg: "bg-purple-50 hover:bg-purple-600",
            iconText: "text-purple-600 hover:text-white"
        },
        emerald: {
            border: "hover:border-emerald-500",
            shadow: "hover:shadow-emerald-500/20",
            text: "text-emerald-600",
            grad: "from-emerald-500 to-teal-500",
            bg: "to-emerald-50",

            iconBg: "bg-emerald-50 hover:bg-emerald-600",
            iconText: "text-emerald-600 hover:text-white"
        },
        orange: {
            border: "hover:border-orange-500",
            shadow: "hover:shadow-orange-500/20",
            text: "text-orange-600",
            grad: "from-orange-500 to-amber-500",
            bg: "to-orange-50",

            iconBg: "bg-orange-50 hover:bg-orange-600",
            iconText: "text-orange-600 hover:text-white"
        },
    };

    const item = styles[color] || styles.blue;

    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02,
                rotateX: 2,
                rotateY: 2,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
            }}
            className={`group relative p-8 rounded-3xl bg-[#e9f4ff] border-2 border-slate-100 ${item.border} transition-all duration-300 overflow-hidden preserve-3d perspective-1000`}
        >
            {image && (
                <div className="absolute inset-0 z-0">
                    <img src={image} alt={title} className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
                </div>
            )}

            {/* Gradient Hover Glow (Exact match) */}
            <div className={`absolute inset-0 bg-gradient-to-br from-white via-white ${item.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
            <div className={`absolute inset-0 bg-gradient-to-br ${item.grad} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`} />

            <div className="relative z-20 flex flex-col h-full">
                {/* Logo/Icon Container - Adapted for Logo but style matched */}
                <div className={`mb-6 p-4 rounded-2xl bg-white w-[200px] h-[96px] flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    {logo ? (
                        <img
                            src={logo}
                            alt={title}
                            className={`${logoClass} object-contain`}
                            style={{ transform: title === "BTC Linx" ? "scaleX(1.4)" : "none" }}
                        />
                    ) : (
                        <Icon size={32} className={`${item.text}`} />
                    )}
                </div>

                <h3 className={`text-2xl font-bold text-slate-900 mb-3 group-hover:${item.text} transition-colors`}>
                    {title}
                </h3>

                {/* Animated Underline (Added to match About) */}
                <div className={`w-12 h-1 bg-gradient-to-r ${item.grad} rounded-full mb-4 group-hover:w-full transition-all duration-500`} />

                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">
                    {description}
                </p>

                <Link
                    to={to}
                    className={`inline-flex items-center font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-auto`}
                >
                    Explore Solution
                    <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
            </div>

            {/* Decorative Corner Gradient (Exact match) */}
            <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${item.grad} opacity-10 rounded-full blur-2xl group-hover:opacity-20 group-hover:scale-150 transition-all duration-700 pointer-events-none`} />
        </motion.div>
    );
};

export default SolutionCard;
