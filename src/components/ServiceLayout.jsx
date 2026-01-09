import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from './Button';

const ServiceLayout = ({
    title,
    description,
    heroImage,
    offerings = [],
    process = [],
    technologies = [],
    useCases = [],
}) => {
    return (
        <div className="pt-24 pb-20">
            {/* Hero Section */}
            <section className="container mx-auto px-6 mb-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex-1"
                    >
                        <div className="inline-block px-4 py-1.5 mb-6 bg-secondary/10 text-secondary font-semibold rounded-full text-sm">
                            Services
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                            {title}
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            {description}
                        </p>
                        <Button to="/contact" variant="primary" className="px-8 py-3 text-lg">
                            Start Your Project
                        </Button>
                    </motion.div>
                    {heroImage && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex-1"
                        >
                            <img
                                src={heroImage}
                                alt={title}
                                className="rounded-2xl shadow-2xl w-full object-cover aspect-video"
                            />
                        </motion.div>
                    )}
                </div>
            </section>

            {/* What We Offer */}
            {offerings.length > 0 && (
                <section className="bg-slate-50 py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">What We Offer</h2>
                            <p className="text-slate-600">Comprehensive solutions tailored to your business needs.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {offerings.map((offer, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow overflow-hidden"
                                >
                                    {offer.image && (
                                        <div className="mb-6 -mx-8 -mt-8 h-48 overflow-hidden">
                                            <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                                        </div>
                                    )}
                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{offer.title}</h3>
                                    <p className="text-slate-600">{offer.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Process Workflow */}
            {process.length > 0 && (
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Process</h2>
                            <p className="text-slate-600">A proven workflow to deliver excellence.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {process.map((step, index) => (
                                <div key={index} className="relative">
                                    <div className="bg-white p-6 rounded-xl border border-slate-200 h-full flex flex-col">
                                        <div className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-lg mb-4 shrink-0">
                                            {index + 1}
                                        </div>
                                        {step.image && (
                                            <div className="mb-4 h-40 rounded-lg overflow-hidden">
                                                <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                                        <p className="text-sm text-slate-600 flex-grow">{step.description}</p>
                                    </div>
                                    {index < process.length - 1 && (
                                        <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-slate-200 -z-10 -ml-4" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Technologies & Tools */}
            {technologies.length > 0 && (
                <section className="bg-slate-900 py-20 text-white">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold mb-4">Technologies We Use</h2>
                            <p className="text-slate-400">Cutting-edge tools for robust solutions.</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4">
                            {technologies.map((tech, index) => (
                                <div
                                    key={index}
                                    className="px-6 py-3 bg-white/10 rounded-full border border-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm"
                                >
                                    <span className="font-medium">{tech}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Use Cases / Industries */}
            {useCases.length > 0 && (
                <section className="py-20">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Industries & Use Cases</h2>
                            <p className="text-slate-600">Solving real-world problems across domains.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {useCases.map((useCase, index) => (
                                <div key={index} className="flex gap-4 p-6 bg-slate-50 rounded-xl">
                                    <div className="mt-1 shrink-0">
                                        <CheckCircle2 className="w-6 h-6 text-secondary" />
                                    </div>
                                    <div>
                                        {useCase.image && (
                                            <div className="mb-4 h-48 rounded-lg overflow-hidden w-full">
                                                <img src={useCase.image} alt={useCase.title} className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                        <h3 className="text-lg font-bold text-slate-900 mb-2">{useCase.title}</h3>
                                        <p className="text-slate-600">{useCase.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Final CTA */}
            <section className="container mx-auto px-6 mt-12 mb-12">
                <div className="bg-gradient-to-r from-secondary to-accent rounded-3xl p-12 text-center text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your business?</h2>
                        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                            Let's discuss how our {title} services can help you achieve your goals.
                        </p>
                        <Button to="/contact" className="bg-white text-secondary hover:bg-slate-100 px-8 py-3 text-lg font-bold border-none">
                            Get in Touch <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
            </section>
        </div>
    );
};

export default ServiceLayout;
