import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Book, FileText, Check, ChevronRight, Upload } from 'lucide-react';

const ApplicationForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', address: '',
        college: '', degree: '', year: '', cgpa: '',
        resume: null
    });

    const handleNext = (e) => {
        e.preventDefault();
        setStep(Math.min(step + 1, 3));
    };

    const handleBack = () => {
        setStep(Math.max(step - 1, 1));
    };

    const steps = [
        { id: 1, title: "Personal Info", icon: User },
        { id: 2, title: "Academic Details", icon: Book },
        { id: 3, title: "Documents", icon: FileText },
    ];

    return (
        <section className="py-24 bg-slate-950 relative" id="apply">
            {/* Background glow */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-orange-900/10 to-transparent pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Apply for Admission</h2>
                    <p className="text-slate-400">Step towards your professional career today.</p>
                </div>

                <div className="max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl">
                    {/* Stepper */}
                    <div className="flex justify-between items-center mb-12 relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10" />
                        <div className="absolute top-1/2 left-0 h-1 bg-orange-500 transition-all duration-500 -z-10"
                            style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }} />

                        {steps.map((s) => (
                            <div key={s.id} className="flex flex-col items-center gap-2 bg-slate-900 px-2">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${step >= s.id ? 'bg-orange-500 border-orange-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-500'
                                    }`}>
                                    {step > s.id ? <Check size={20} /> : <s.icon size={20} />}
                                </div>
                                <span className={`text-xs font-medium ${step >= s.id ? 'text-orange-400' : 'text-slate-600'}`}>{s.title}</span>
                            </div>
                        ))}
                    </div>

                    {/* Form Content */}
                    <form onSubmit={handleNext}>
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key={1}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Full Name</label>
                                            <input type="text" placeholder="John Doe" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Email Address</label>
                                            <input type="email" placeholder="john@example.com" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Phone Number</label>
                                            <input type="tel" placeholder="+91 98765 43210" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Date of Birth</label>
                                            <input type="date" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400">Address</label>
                                        <textarea placeholder="Your permanent address" rows={3} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key={2}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400">College / University</label>
                                        <input type="text" placeholder="University Name" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Degree / Qualification</label>
                                            <input type="text" placeholder="B.E / B.Tech / MCA" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-400">Year of Passing</label>
                                            <input type="text" placeholder="2024" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-400">CGPA / Percentage</label>
                                        <input type="text" placeholder="8.5" className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors" />
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key={3}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8 text-center"
                                >
                                    <div className="border-2 border-dashed border-slate-700 rounded-2xl p-10 hover:border-orange-500/50 hover:bg-slate-800/50 transition-all cursor-pointer group">
                                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500/10 group-hover:text-orange-400 transition-colors">
                                            <Upload size={28} />
                                        </div>
                                        <h4 className="text-lg font-medium text-white mb-2">Upload Resume / CV</h4>
                                        <p className="text-slate-500 text-sm">PDF, DOC, DOCX up to 5MB</p>
                                    </div>

                                    <div className="flex items-center gap-3 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl text-left">
                                        <CheckCircle2 size={24} className="text-orange-500 shrink-0" />
                                        <p className="text-sm text-orange-200">
                                            By submitting this form, you agree to our terms and allow us to contact you regarding your application.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Actions */}
                        <div className="flex justify-between mt-10 pt-6 border-t border-slate-800">
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    className="px-6 py-2 text-slate-400 hover:text-white font-medium transition-colors"
                                >
                                    Back
                                </button>
                            ) : <div></div>}

                            <button
                                type="submit"
                                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl text-white font-bold hover:shadow-lg hover:shadow-orange-500/20 transition-all flex items-center gap-2"
                            >
                                {step === 3 ? 'Submit Application' : 'Next Step'}
                                {step !== 3 && <ChevronRight size={18} />}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

// Helper for the agree checkbox
const CheckCircle2 = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
    </svg>
);

export default ApplicationForm;
