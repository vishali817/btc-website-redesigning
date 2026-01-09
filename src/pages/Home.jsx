import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, Gamepad2, ChevronRight, Network, Waypoints, Layers, Cpu } from 'lucide-react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import SolutionCardComponent from '../components/solutions/SolutionCard';

import btcLinxLogo from '../assets/images/btc-linx-logo.png';
import btcRoutesLogo from '../assets/images/btc-routes-logo.jpg';
import btcZonetLogo from '../assets/images/btc-zonet-logo.jpeg';

// New Strict Components
import WhoWeAre from '../components/home/WhoWeAre';
import ProcessTimeline from '../components/home/ProcessTimeline';
import IndustriesSection from '../components/home/IndustriesSection';
import TechStack from '../components/home/TechStack';
import ContactSection from '../components/home/ContactSection';

const Home = () => {
    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false, amount: 0.3 },
        transition: { duration: 0.6 }
    };

    const services = [
        {
            icon: Code,
            title: "Web Development",
            description: "Custom, responsive websites built with modern technologies like React, Next.js, and Node.js to drive your business forward.",
            link: "/services/web-development",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
        },
        {
            icon: Smartphone,
            title: "App Development",
            description: "Native and cross-platform mobile applications for iOS and Android that deliver seamless user experiences.",
            link: "/services/app-development",
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop"
        },
        {
            icon: Gamepad2,
            title: "Game Development",
            description: "Immersive 2D and 3D gaming experiences developed using Unity and Unreal Engine for mobile and PC.",
            link: "/services/game-development",
            image: "https://images.unsplash.com/photo-1556438050-9bbc43c84cf6?q=80&w=2070&auto=format&fit=crop"
        },
        {
            icon: Cpu,
            title: "AI & ML",
            description: "Intelligent automation, predictive analytics, and natural language processing solutions tailored for enterprise growth.",
            link: "/services/ai-ml-development",
            image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1932&auto=format&fit=crop"
        }
    ];

    return (
        <Layout>
            {/* 1. Hero Section */}
            <section className="relative overflow-hidden bg-slate-50 pt-44 pb-32 lg:pt-52 lg:pb-40">
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-50"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-left">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.8 }}
                                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
                            >
                                Building reliable IT solutions for your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                                    digital growth
                                </span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                            >
                                We are a premier IT consultancy in Tiruvallur, delivering cutting-edge software solutions, mobile apps, and game development services.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                            >
                                <Button to="/contact" variant="primary" className="w-full sm:w-auto text-lg px-8 py-4">
                                    Start Your Project
                                </Button>
                                <Button to="/services" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 bg-white hover:bg-slate-50">
                                    Explore Services
                                </Button>
                            </motion.div>
                        </div>

                        {/* Right Side Visual */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#1e1e1e] aspect-square max-h-[500px] flex flex-col font-mono">
                                {/* Window Control Bar */}
                                <div className="h-8 bg-[#252526] border-b border-[#1e1e1e] flex items-center px-4 space-x-2 shrink-0">
                                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                                    <div className="ml-4 text-xs text-gray-400 font-medium">src/solutions.js <span className="text-xs text-gray-500 ml-1">(Modified)</span></div>
                                </div>
                                {/* Code Area */}
                                <div className="flex-1 p-6 text-sm md:text-base leading-relaxed overflow-hidden text-[#d4d4d4]">
                                    <div className="text-[#6a9955] mb-2">// Our Divisions Portfolio</div>
                                    <div><span className="text-[#569cd6]">const</span> <span className="text-[#9cdcfe]">division</span> <span className="text-[#d4d4d4]">=</span> <span className="text-[#ffd700]">{`{`}</span></div>

                                    <div className="pl-4">
                                        <span className="text-[#9cdcfe]">linx</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ffd700]">{`{`}</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">aiTelecalling</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"intelligent"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">networkAuto</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"automated"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">dataCenter</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"optimized"</span>
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-[#ffd700]">{`}`}</span><span className="text-[#d4d4d4]">,</span>
                                    </div>

                                    <div className="pl-4">
                                        <span className="text-[#9cdcfe]">routes</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ffd700]">{`{`}</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">courses</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"industry-ready"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">internship</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"hands-on"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">placement</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"guaranteed"</span>
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-[#ffd700]">{`}`}</span><span className="text-[#d4d4d4]">,</span>
                                    </div>

                                    <div className="pl-4">
                                        <span className="text-[#9cdcfe]">zonet</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ffd700]">{`{`}</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">blindSole</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"wearable-navigation"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">smartAutomation</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"home-office"</span><span className="text-[#d4d4d4]">,</span>
                                    </div>
                                    <div className="pl-8">
                                        <span className="text-[#9cdcfe]">hardwareSolutions</span><span className="text-[#d4d4d4]">:</span> <span className="text-[#ce9178]">"iot-devices"</span>
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-[#ffd700]">{`}`}</span>
                                    </div>
                                    <div><span className="text-[#ffd700]">{`}`}</span></div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. Divisions Section - Exact Restoration */}
            <section className="py-24 bg-slate-900 border-y border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-900 opacity-50 pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10">
                    <motion.div {...fadeInUp} className="text-center mb-16">
                        <span className="text-secondary font-semibold uppercase tracking-wider text-sm mb-2 block">Our Divisions</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Specialized Ecosystems</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                            Three powerful divisions working in harmony to deliver connectivity, routing, and scalable infrastructure.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false, amount: 0.2 }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2
                                }
                            }
                        }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        <motion.div variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                        }}>
                            <SolutionCardComponent
                                title="BTC Linx"
                                description="Next-gen enterprise connectivity with AI-driven automation and secure integration."
                                icon={Network}
                                to="/solutions/btc-linx"
                                color="blue"
                                logo={btcLinxLogo}
                                logoClass="h-16 w-[200px]"
                            />
                        </motion.div>

                        <motion.div variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                        }}>
                            <SolutionCardComponent
                                title="BTC Routes"
                                description="Intelligent routing optimization for workflows, calls, and data streams."
                                icon={Waypoints}
                                to="/solutions/btc-routes"
                                color="orange"
                                logo={btcRoutesLogo}
                                logoClass="h-16 w-[200px]"
                            />
                        </motion.div>

                        <motion.div variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                        }}>
                            <SolutionCardComponent
                                title="BTC Zonet"
                                description="A future-ready modular ecosystem for scaling digital innovation."
                                icon={Layers}
                                to="/solutions/btc-zonet"
                                color="purple"
                                logo={btcZonetLogo}
                                logoClass="h-16 w-[200px]"
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* 3. Who We Are */}
            <WhoWeAre />

            {/* 4. Our Process */}
            <ProcessTimeline />

            {/* 5. Industries We Serve (Interactive) */}
            <IndustriesSection />

            {/* 6. Why Choose Us (Original Stats + Cards) */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div {...fadeInUp}>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Why Partner with Burj Tech?</h2>
                            <p className="text-slate-400 text-xl mb-12 leading-relaxed">
                                We blend technical expertise with business acumen to deliver solutions that are not just functional, but transformative.
                            </p>

                            <div className="grid grid-cols-2 gap-8 mb-12">
                                <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-secondary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-secondary mb-2">100%</h3>
                                    <p className="text-slate-400 font-medium">Client Satisfaction</p>
                                </div>
                                <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700 hover:border-accent/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <h3 className="text-4xl font-bold text-accent mb-2">24/7</h3>
                                    <p className="text-slate-400 font-medium">Support Availability</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { title: "Expert Team", desc: "Skilled developers passionate about technology." },
                                    { title: "Cutting-Edge Technology", desc: "We use the latest stacks like React, Node, and AI models." },
                                    { title: "Client-Centric Approach", desc: "Tailored solutions for your specific business goals." },
                                    { title: "Proven Methodology", desc: "Agile, transparent, and quality-driven delivery." },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start">
                                        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mr-4 text-secondary border border-slate-700">
                                            <span className="font-bold text-lg">{idx + 1}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                                            <p className="text-slate-400">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative min-h-[500px] bg-slate-800 rounded-3xl p-8 border border-slate-700 flex flex-col justify-center items-center text-center overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-accent/10 opacity-50" />
                            <div className="relative z-10 p-4 rounded-full bg-white/10 backdrop-blur-md mb-6 border border-white/20">
                                <Cpu className="w-20 h-20 text-white" />
                            </div>
                            <h3 className="relative z-10 text-3xl font-bold text-white mb-2">Technical Mastery</h3>
                            <p className="relative z-10 text-slate-300">20+ Projects Completed Successfully</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 7. Technologies We Use */}
            <TechStack />

            {/* 8. Final CTA */}
            <section className="py-24 bg-gradient-to-br from-secondary to-accent relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <div className="container mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, margin: "-50px" }} // Triggers reverse on scroll up
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h2 className="text-3xl md:text-6xl font-bold text-white mb-8">
                            Ready to Experience the Difference?
                        </h2>
                        <p className="text-white/95 text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed">
                            Join the roster of satisfied clients scaling their business with Burj Tech's reliable IT solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Button to="/contact" variant="white" className="text-lg px-10 py-4 shadow-xl text-secondary font-bold hover:scale-105 transition-transform duration-300">
                                Start a Project
                            </Button>
                            <Button to="/services" variant="outline" className="text-lg px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-secondary font-bold hover:scale-105 transition-transform duration-300">
                                View All Services
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 9. Contact Section */}
            <ContactSection />
        </Layout>
    );
};

export default Home;
