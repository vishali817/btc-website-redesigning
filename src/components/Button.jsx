import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ children, to, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95 shadow-lg hover:shadow-xl";

    const variants = {
        primary: "bg-[#195bac] text-white hover:bg-[#144a8f] border border-transparent shadow-lg hover:shadow-[#195bac]/20",
        outline: "border-2 border-[#195bac] text-[#195bac] hover:bg-[#195bac] hover:text-white bg-transparent",
        white: "bg-white text-[#195bac] hover:bg-slate-50 shadow-md",
        dark: "bg-slate-900 text-white border border-slate-800 hover:bg-slate-800"
    };

    const content = (
        <>
            {children}
        </>
    );

    if (to) {
        return (
            <Link to={to} className={`${baseStyles} ${variants[variant]} ${className}`}>
                {content}
            </Link>
        );
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {content}
        </motion.button>
    );
};

export default Button;
