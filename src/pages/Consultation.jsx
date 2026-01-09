import React from 'react';
import ConsultationForm from '../components/consultation/ConsultationForm';
import { motion } from 'framer-motion';

const Consultation = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-20 relative overflow-x-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Extraordinary</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto"
                    >
                        Tell us about your vision. Whether you need BTC Linx connectivity, BTC Routes optimization, or a custom solution, our experts are ready to help.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <ConsultationForm />
                </motion.div>

                {/* Trust Indicators */}
                <div className="mt-20 pt-10 border-t border-white/5 grid md:grid-cols-3 gap-8 text-center text-gray-500 text-sm">
                    <div>
                        <p className="font-semibold text-white mb-2">confidentiality Guaranteed</p>
                        <p>Your ideas and data are safe with us. We sign NDAs upon request.</p>
                    </div>
                    <div>
                        <p className="font-semibold text-white mb-2">Expert Team</p>
                        <p>Access to senior engineers and solution architects.</p>
                    </div>
                    <div>
                        <p className="font-semibold text-white mb-2">Rapid Response</p>
                        <p>We aim to respond to all consultation requests within 24 hours.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Consultation;
