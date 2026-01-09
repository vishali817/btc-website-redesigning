import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

const ConsultationForm = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        requirements: '',
        services: [],
        budget: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const services = [
        "BTC Linx Integration",
        "BTC Routes Optimization",
        "BTC Zonet Ecosystem",
        "Cloud Architecture",
        "AI & ML Solutions",
        "Web/App Development",
        "Other"
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleServiceToggle = (service) => {
        setFormData(prev => {
            const newServices = prev.services.includes(service)
                ? prev.services.filter(s => s !== service)
                : [...prev.services, service];
            return { ...prev, services: newServices };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    if (isSuccess) {
        return (
            <div className="text-center p-12 bg-gray-900/50 rounded-2xl border border-white/10 backdrop-blur-xl">
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <CheckCircle size={40} />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4">Request Received!</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Thank you for trusting BTC. Our team will review your requirements and schedule a consultation call within 24 hours.
                </p>
                <button
                    onClick={() => { setIsSuccess(false); setStep(1); setFormData({ name: '', email: '', company: '', requirements: '', services: [], budget: '' }); }}
                    className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium"
                >
                    Start New Request
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}>
                            {s}
                        </div>
                        {s < 3 && (
                            <div className={`w-16 h-1 mx-2 rounded transition-colors duration-300 ${step > s ? 'bg-blue-600' : 'bg-gray-800'}`} />
                        )}
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="bg-gray-900/50 p-8 md:p-10 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl relative overflow-hidden">

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleInputChange}
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                    <input type="email" name="email" required value={formData.email} onChange={handleInputChange}
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="john@company.com" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-400 mb-2">Company / Organization</label>
                                    <input type="text" name="company" value={formData.company} onChange={handleInputChange}
                                        className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Company Name Ltd." />
                                </div>
                            </div>
                            <div className="flex justify-end pt-4">
                                <button type="button" onClick={nextStep} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-blue-500/25">
                                    Next Step <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl font-bold text-white mb-2">Areas of Interest</h3>
                            <p className="text-gray-400 mb-6">Select the services or solutions you are interested in.</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {services.map(service => (
                                    <div
                                        key={service}
                                        onClick={() => handleServiceToggle(service)}
                                        className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${formData.services.includes(service) ? 'bg-blue-600/20 border-blue-500 text-white' : 'bg-black/20 border-white/10 text-gray-400 hover:bg-white/5 hover:border-white/20'}`}
                                    >
                                        <span className="font-medium">{service}</span>
                                        {formData.services.includes(service) && <CheckCircle size={18} className="text-blue-400" />}
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between pt-6">
                                <button type="button" onClick={prevStep} className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-2 transition-colors">
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button type="button" onClick={nextStep} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-blue-500/25">
                                    Next Step <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h3 className="text-2xl font-bold text-white mb-6">Project Details</h3>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Tell us about your requirements</label>
                                <textarea name="requirements" required value={formData.requirements} onChange={handleInputChange} rows={4}
                                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors" placeholder="Briefly describe your project goals, challenges, or questions..." />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Estimated Budget (Optional)</label>
                                <select name="budget" value={formData.budget} onChange={handleInputChange} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors">
                                    <option value="" disabled>Select a range</option>
                                    <option value="<10k">Less than $10,000</option>
                                    <option value="10k-50k">$10,000 - $50,000</option>
                                    <option value="50k-100k">$50,000 - $100,000</option>
                                    <option value="100k+">$100,000+</option>
                                    <option value="Not sure">Not decided yet</option>
                                </select>
                            </div>

                            <div className="flex justify-between pt-6">
                                <button type="button" onClick={prevStep} className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-2 transition-colors">
                                    <ArrowLeft size={18} /> Back
                                </button>
                                <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-10 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Sending...' : 'Request Consultation'}
                                    {!isSubmitting && <Send size={18} />}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </div>
    );
};

export default ConsultationForm;
