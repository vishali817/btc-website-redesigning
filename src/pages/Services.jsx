import React from 'react';

import { motion } from 'framer-motion';
import { Code, Smartphone, Layout, Gamepad2, Cloud, Shield, Brain, Database, Globe } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
    const services = [
        {
            icon: Code,
            title: "Web Development",
            description: "From landing pages to complex web applications, we build fast, secure, and SEO-friendly websites using React, Node.js, and modern frameworks.",
            link: "/services/web-development"
        },
        {
            icon: Smartphone,
            title: "Mobile App Development",
            description: "Native (iOS/Android) and Hybrid mobile apps that offer seamless performance and intuitive user interfaces.",
            link: "/services/app-development"
        },
        {
            icon: Layout,
            title: "UI/UX Design",
            description: "User-centric UI/UX design solutions focused on usability, accessibility, and seamless digital experiences.",
            link: "/services/ui-ux-design"
        },
        {
            icon: Gamepad2,
            title: "Game Development",
            description: "Engaging 2D and 3D games for mobile and PC platforms using Unity and Unreal Engine. We bring stories to life.",
            link: "/services/game-development"
        },
        {
            icon: Brain,
            title: "AI & Machine Learning",
            description: "Leverage the power of AI to automate processes, gain insights from data, and build intelligent applications.",
            link: "/services/ai-ml-development"
        },
        {
            icon: Cloud,
            title: "Cloud Solutions",
            description: "Scalable cloud infrastructure setup, migration, and management on AWS, Azure, and Google Cloud Platform.",
            link: "/services/cloud-services"
        },
        {
            icon: Shield,
            title: "Cybersecurity",
            description: "Protect your digital assets with our comprehensive security audits, penetration testing, and vulnerability assessments."
        },
        {
            icon: Database,
            title: "Data Analytics",
            description: "Turn your raw data into actionable business insights with our advanced analytics and visualization services."
        },
        {
            icon: Globe,
            title: "Digital Marketing",
            description: "Boost your online presence with SEO, social media marketing, and content strategies that drive traffic and conversions."
        }
    ];

    return (
        <>
            <section className="bg-slate-900 text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Our Services
                    </motion.h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        We offer a comprehensive suite of IT services designed to help your business grow in the digital age.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8">Need a Custom Solution?</h2>
                    <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
                        Not sure what you need? We can help you identify the right technology stack and strategy for your specific business requirements.
                    </p>
                </div>
            </section>
        </>
    );
};

export default Services;
