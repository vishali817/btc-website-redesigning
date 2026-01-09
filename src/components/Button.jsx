import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({ children, to, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95 shadow-lg hover:shadow-xl";

    const variants = {
        primary: "bg-gradient-to-r from-secondary to-accent text-white hover:brightness-110 border border-transparent",
        outline: "border-2 border-secondary text-secondary hover:bg-secondary/10",
        white: "bg-white text-primary hover:bg-gray-50",
        dark: "bg-primary text-white border border-slate-700 hover:bg-slate-800"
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
