import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

const TermsAndConditions = () => {
    return (
        <div className="pt-28 pb-20 min-h-screen bg-slate-50">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Terms & Conditions</h1>
                        <span className="inline-block bg-white px-4 py-1.5 rounded-full text-sm font-semibold text-slate-500 shadow-sm border border-slate-200">
                            Last Updated: January 2026
                        </span>
                    </div>

                    <motion.div
                        className="space-y-8"
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                        initial="hidden"
                        animate="show"
                    >
                        {/* 1. Agreement */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-blue-50 text-blue-600 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                </div>
                                1. Agreement to Terms
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-14">
                                These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Burj Tech Consultancy ("we," "us," or "our"), concerning your access to and use of our website and services.
                            </p>
                        </motion.div>

                        {/* 2. IP Rights */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-purple-50 text-purple-600 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                2. Intellectual Property Rights
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-14">
                                Unless otherwise indicated, the Site and our services are our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                            </p>
                        </motion.div>

                        {/* 3. User Reps */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-green-50 text-green-600 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                3. User Representations
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-14">
                                By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Use; (4) you are not a minor in the jurisdiction in which you reside.
                            </p>
                        </motion.div>

                        {/* 4. Services */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-orange-50 text-orange-600 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                4. Services
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-14">
                                The services provided by Burj Tech Consultancy including Web Development, App Development, Game Development, AI & ML, and Cloud Services are subject to specific service agreements signed by the client. The information provided on this website is for general informational purposes.
                            </p>
                        </motion.div>

                        {/* 5. Liability */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-red-50 text-red-600 w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                </div>
                                5. Limitation of Liability
                            </h3>
                            <p className="text-slate-600 leading-relaxed pl-14">
                                In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site or our services.
                            </p>
                        </motion.div>

                        {/* 6. Contact */}
                        <motion.div
                            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                <div className="bg-secondary/10 text-secondary w-10 h-10 rounded-lg flex items-center justify-center mr-4">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                6. Contact Us
                            </h3>
                            <p className="text-slate-600 leading-relaxed mb-6 pl-14">
                                In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                            </p>
                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 ml-14">
                                <ul className="not-prose space-y-3 text-slate-700 font-medium">
                                    <li className="text-xl text-slate-900 font-bold mb-4">Burj Tech Consultancy</li>
                                    <li className="flex items-start">
                                        <span className="mr-3 text-secondary">📍</span>
                                        <span>No. 469 Pavalamalli St, Extn. Narasimhapuram, Kakkalur, Tiruvallur - 602 003, Tamil Nadu, India</span>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="mr-3 text-secondary">📧</span>
                                        <a href="mailto:burjtechconsultancy@gmail.com" className="hover:text-secondary transition-colors">burjtechconsultancy@gmail.com</a>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="mr-3 text-secondary">📱</span>
                                        <a href="tel:+919444369625" className="hover:text-secondary transition-colors">+91 9444369625</a>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </motion.div>

                    <div className="mt-12 text-center">
                        <p className="text-slate-500 mb-6">Need more clarity? Our team is here to help.</p>
                        <Button to="/contact" variant="primary" className="px-8 py-3 shadow-lg shadow-secondary/20 hover:shadow-secondary/30">
                            Contact Support
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default TermsAndConditions;
