import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SolutionCard = ({ title, description, icon: Icon, to, color = "blue", image, logo, logoClass = "h-16 w-auto" }) => {
    // Exact mapping from About.jsx "What We Offer"
    const styles = {
        blue: {
            border: "group-hover:border-blue-500",
            shadow: "group-hover:shadow-blue-500/20",
            text: "text-blue-600",
            bg: "to-blue-50",
            grad: "from-blue-500 to-cyan-500",
            iconBg: "bg-blue-50 group-hover:bg-blue-600",
            iconText: "text-blue-600 group-hover:text-white"
        },
        purple: {
            border: "group-hover:border-purple-500",
            shadow: "group-hover:shadow-purple-500/20",
            text: "text-purple-600",
            bg: "to-purple-50",
            grad: "from-purple-500 to-pink-500",
            iconBg: "bg-purple-50 group-hover:bg-purple-600",
            iconText: "text-purple-600 group-hover:text-white"
        },
        emerald: {
            border: "group-hover:border-emerald-500",
            shadow: "group-hover:shadow-emerald-500/20",
            text: "text-emerald-600",
            bg: "to-emerald-50",
            grad: "from-emerald-500 to-teal-500",
            iconBg: "bg-emerald-50 group-hover:bg-emerald-600",
            iconText: "text-emerald-600 group-hover:text-white"
        },
        orange: {
            border: "group-hover:border-orange-500",
            shadow: "group-hover:shadow-orange-500/20",
            text: "text-orange-600",
            bg: "to-orange-50",
            grad: "from-orange-500 to-amber-500",
            iconBg: "bg-orange-50 group-hover:bg-orange-600",
            iconText: "text-orange-600 group-hover:text-white"
        },
    };

    const style = styles[color] || styles.blue;

    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02,
                rotateX: 2,
                rotateY: 2,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
            }}
            className={`group relative p-8 rounded-2xl bg-[#e9f4ff] border border-slate-200 transition-all duration-300 overflow-hidden preserve-3d perspective-1000 ${style.border}`}
        >
            {image && (
                <div className="absolute inset-0 z-0">
                    <img src={image} alt={title} className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
                </div>
            )}

            {/* Gradient Hover Glow (Exact match from About.jsx) */}
            <div className={`absolute inset-0 bg-gradient-to-br from-white via-white ${style.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
            <div className={`absolute inset-0 bg-gradient-to-br ${style.grad} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`} />

            <div className="relative z-20 flex flex-col h-full">
                {/* Logo/Icon Container */}
                <div className={`mb-6 p-4 rounded-xl bg-white w-[200px] h-[96px] flex items-center justify-center border border-slate-100 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                    {logo ? (
                        <img
                            src={logo}
                            alt={title}
                            className={`${logoClass} object-contain`}
                            style={{ transform: title === "BTC Linx" ? "scaleX(1.4)" : "none" }}
                        />
                    ) : (
                        <Icon size={32} className={style.text} />
                    )}
                </div>

                <h3 className={`text-2xl font-bold text-slate-900 mb-3 group-hover:${style.text.replace('text-', 'text-')} transition-colors`}>
                    {title}
                </h3>

                <p className="text-slate-600 mb-8 flex-grow leading-relaxed font-light">
                    {description}
                </p>

                <Link
                    to={to}
                    className={`inline-flex items-center gap-2 text-sm font-semibold text-slate-800 group-hover:${style.text.replace('text-', 'text-')} transition-colors`}
                >
                    Explore Solution
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Decorative Corner Gradient (Exact match from About.jsx) */}
            <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${style.grad} opacity-10 rounded-full blur-2xl group-hover:opacity-20 group-hover:scale-150 transition-all duration-700 pointer-events-none`} />
        </motion.div>
    );
};

export default SolutionCard;
