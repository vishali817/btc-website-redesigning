import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

const CyberCard = ({ title, subtitle, description, icon: Icon }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x, { stiffness: 300, damping: 20 });
    const ySpring = useSpring(y, { stiffness: 300, damping: 20 });

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * 32.5;
        const mouseY = (e.clientY - rect.top) * 32.5;

        const rotX = (mouseY / height - 32.5 / 2) * -1;
        const rotY = (mouseX / width - 32.5 / 2);

        x.set(rotX);
        y.set(rotY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            className="relative h-96 w-full rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10 p-6 md:p-8 border border-white/10 group cyber-card hover:bg-white hover:border-white transition-colors duration-500"
        >
            {/* Background Overlay */}
            <div className="absolute inset-0 rounded-xl bg-slate-900/90 backdrop-blur-sm group-hover:bg-slate-50/5 transition-colors duration-500"
                style={{ transform: "translateZ(0px)" }}
            />

            {/* Animated Gradient Border */}
            <div className="absolute -inset-[1px] rounded-xl bg-gradient-to-r from-secondary via-blue-600 to-accent opacity-30 group-hover:opacity-10 transition-opacity duration-500 blur-sm pointer-events-none" />

            {/* Scan line effect */}
            <div className="absolute inset-0 rounded-xl pointer-events-none overflow-hidden mix-blend-overlay opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent w-full h-[50%] animate-scan" style={{ top: '-50%' }} />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 flex flex-col h-full" style={{ transform: "translateZ(50px)" }}>
                <div className="mb-auto">
                    <div className="w-16 h-16 rounded-full bg-slate-800/80 border border-white/10 flex items-center justify-center mb-6 shadow-lg shadow-secondary/10 group-hover:shadow-none group-hover:bg-blue-50 group-hover:border-blue-100 group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-8 h-8 text-secondary group-hover:text-secondary transition-colors duration-300" />
                    </div>

                    <h4 className="text-secondary text-sm font-bold tracking-widest uppercase mb-2 start-text-glow group-hover:text-secondary group-hover:text-shadow-none transition-all duration-300">{subtitle}</h4>
                    <h3 className="text-3xl font-bold text-white mb-4 leading-tight group-hover:text-[#0f172a] transition-colors duration-300">{title}</h3>
                </div>

                <div className="mt-auto">
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed border-l-2 border-secondary/30 pl-4 group-hover:text-slate-700 group-hover:border-secondary/50 group-hover:font-medium transition-all duration-300">
                        {description}
                    </p>
                </div>
            </div>

            {/* Decorative Corners - fading out on hover */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-secondary rounded-full opacity-50 shadow-glow pointer-events-none group-hover:opacity-0 transition-opacity" />
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-accent rounded-full opacity-50 shadow-glow pointer-events-none group-hover:opacity-0 transition-opacity" />

            {/* CSS for Scanline & Glow */}
            <style>{`
            .cyber-card {
                perspective: 1000px;
            }
            @keyframes scan {
                0% { top: -50%; }
                100% { top: 150%; }
            }
            .animate-scan {
                animation: scan 3s linear infinite;
            }
            .shadow-glow {
                box-shadow: 0 0 10px currentColor;
            }
            .start-text-glow {
                text-shadow: 0 0 10px rgba(28, 77, 141, 0.35);
            }
            /* Remove text shadow on hover */
            .group:hover .start-text-glow {
                text-shadow: none;
            }
        `}</style>
        </motion.div>
    );
};

export default CyberCard;
