import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2,
  ShoppingCart,
  Smartphone,
  Server,
  CheckCircle2,
  ArrowRight,
  Layers,
  Database,
  Globe,
  Zap,
  Shield,
  Search,
  Cpu,
  Monitor,
  Settings,
  LayoutTemplate,
  Rocket
} from "lucide-react";

import Button from "../../components/Button";

/* ---------------- ANIMATION VARIANTS ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// Continuous complex float animation for "Alive" feel
const floatComplex = {
  animate: {
    y: [0, -10, 0, 5, 0],
    rotate: [0, 2, -2, 1, 0],
    scale: [1, 1.05, 1, 0.98, 1],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Continuous Rotation for Technologies: Right -> Left (0 to -360)
const spinningIcon = {
  animate: {
    rotateY: [0, 360],
    transition: {
      repeat: Infinity,
      duration: 10,
      ease: "linear"
    }
  }
};

// 3D Tilt Card Component with Glassmorphism
const Card3D = ({ children, className }) => {
  return (
    <motion.div
      className={`relative transform-gpu preserve-3d h-full ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.15 }}
      variants={fadeUp}
      whileHover={{
        y: -15,
        rotateX: 4,
        rotateY: -4,
        scale: 1.02,
        boxShadow: "0 30px 60px -12px rgba(0, 0, 0, 0.3)"
      }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      {children}
    </motion.div>
  );
};

/* ---------------- DATA ---------------- */

const services = [
  {
    title: "Custom Web Applications",
    desc: "Tailor-made web solutions built from scratch to meet your specific business requirements.",
    icon: Monitor,
    points: ["Responsive Design", "User Authentication", "API Integration", "Admin Dashboard"],
    gradient: "from-blue-500 to-cyan-400",
    shadow: "shadow-blue-500/30"
  },
  {
    title: "E-Commerce Solutions",
    desc: "Complete online stores with shopping carts, payment gateways, and inventory management.",
    icon: ShoppingCart,
    points: ["Product Management", "Payment Processing", "Order Tracking", "Inventory System"],
    gradient: "from-emerald-500 to-teal-400",
    shadow: "shadow-emerald-500/30"
  },
  {
    title: "Progressive Web Apps",
    desc: "Web applications that work offline and feel like native mobile apps.",
    icon: Smartphone,
    points: ["Offline Functionality", "Push Notifications", "App-like Experience", "Fast Loading"],
    gradient: "from-purple-500 to-pink-400",
    shadow: "shadow-purple-500/30"
  },
  {
    title: "API Development",
    desc: "RESTful and GraphQL APIs that enable seamless integration with other systems.",
    icon: Server,
    points: ["REST / GraphQL APIs", "Third-party Integrations", "Webhook Support", "Documentation"],
    gradient: "from-orange-500 to-amber-400",
    shadow: "shadow-orange-500/30"
  }
];

const processSteps = [
  { id: "01", title: "Discovery & Planning", desc: "We analyze your business goals, target audience, and technical requirements to build a clear development roadmap.", icon: Search, color: "bg-blue-500" },
  { id: "02", title: "UI / UX Design", desc: "Designing intuitive, visually engaging interfaces that deliver excellent user experiences across all devices.", icon: LayoutTemplate, color: "bg-purple-500" },
  { id: "03", title: "Frontend Development", desc: "Developing fast, responsive, and interactive user interfaces using modern frameworks and best practices.", icon: Code2, color: "bg-cyan-500" },
  { id: "04", title: "Backend Development", desc: "Building robust server-side systems, APIs, and database architectures that power your application.", icon: Server, color: "bg-emerald-500" },
  { id: "05", title: "Testing & QA", desc: "Conducting thorough testing across browsers and devices to ensure performance, stability, and security.", icon: Shield, color: "bg-orange-500" },
  { id: "06", title: "Deployment & Maintenance", desc: "Launching the application into production and providing continuous support, updates, and maintenance.", icon: Rocket, color: "bg-rose-500" }
];

const benefits = [
  { title: "Performance Optimization", desc: "We deliver lightning-fast websites using optimized code and efficient architecture.", icon: Zap, gradient: "from-yellow-400 to-orange-500" },
  { title: "SEO-Friendly", desc: "Our websites are structured to rank effectively on search engines from day one.", icon: Search, gradient: "from-blue-400 to-indigo-500" },
  { title: "Security First", desc: "We implement industry-standard security practices to safeguard data and users.", icon: Shield, gradient: "from-emerald-400 to-green-600" },
  { title: "Scalable Architecture", desc: "Our solutions grow with your business and handle increasing traffic effortlessly.", icon: Cpu, gradient: "from-purple-400 to-violet-600" }
];

const technologies = {
  Frontend: [
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Vue.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
    { name: "Angular", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
    { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" }
  ],
  Backend: [
    { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg", invert: true },
    { name: "Django", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", invert: true }
  ],
  database: [
    { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", invert: true },
    { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" }
  ]
};

const WebDevelopment = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      {/* ================= HERO SECTION (Updated Text) ================= */}
      <section ref={targetRef} className="relative pb-36 overflow-hidden bg-slate-50">

        {/* Advanced Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/50" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/3 translate-x-1/3 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/3 animate-pulse" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm tracking-wide">
                PREMIUM DEVELOPMENT SOLUTIONS
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight"
              >
                Web Development
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg"
              >
                We create responsive, modern, and scalable websites that deliver measurable results and exceptional user experiences.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                <Button to="/contact" variant="primary" className="text-lg px-8 py-4 shadow-xl hover:shadow-secondary/30 transition-all hover:-translate-y-1">
                  Start Your Project
                </Button>
                <Button to="/services" variant="outline" className="text-lg px-8 py-4 bg-white hover:bg-slate-50 transition-all hover:-translate-y-1">
                  Back to Services
                </Button>
              </motion.div>
            </motion.div>

            {/* Right Visual - High Res, Parallax, No Badges */}
            <motion.div
              style={{ y: heroY, opacity: heroOpacity }}
              initial={{ opacity: 0, scale: 0.9, rotateY: -15, rotateX: 5 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0, rotateX: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative perspective-2000 hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/50 bg-white p-3 ring-1 ring-slate-900/5">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                  alt="High Tech Analytics Dashboard"
                  className="w-full h-auto rounded-xl object-cover shadow-inner"
                />

                {/* Glass Overlay Reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
              </div>

              {/* Back Glow */}
              <div className="absolute -inset-10 bg-gradient-to-r from-secondary/30 to-accent/30 blur-3xl -z-10 rounded-full opacity-60" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES INTRO & CARDS ================= */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-6">

          {/* New Service Intro Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-20 max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              Web Development Services
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Comprehensive web solutions tailored to your business needs and goals.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 intro-grid"
          >
            {services.map((service, i) => (
              <Card3D key={i} className="h-full">
                <div className="h-full bg-white p-8 rounded-3xl border border-slate-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:border-secondary/30 relative overflow-hidden group transition-all duration-500 flex flex-col">

                  {/* Colorful Icon Container with Continuous Motion */}
                  <div className="mb-6 relative">
                    <motion.div
                      variants={floatComplex}
                      animate="animate"
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center ${service.shadow} shadow-lg text-white`}
                    >
                      <service.icon className="w-8 h-8" />
                    </motion.div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="space-y-3 mt-auto">
                    {service.points.map((point, idx) => (
                      <li key={idx} className="flex items-start text-xs font-semibold text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Glass Gradient Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </Card3D>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= PROCESS SECTION (TIMELINE) ================= */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Web Development Process</h2>
            <p className="text-xl text-slate-400">A structured approach to delivering excellence at every stage.</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 hidden md:block opacity-30" />
            <div className="absolute left-[28px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 md:hidden opacity-30" />

            <div className="space-y-12 md:space-y-24">
              {processSteps.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                    {/* Center Node / Icon Marker */}
                    <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 z-10">
                      <motion.div
                        animate={{
                          boxShadow: ["0 0 0 0px rgba(59, 130, 246, 0.4)", "0 0 0 20px rgba(59, 130, 246, 0)"],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-14 h-14 rounded-full bg-slate-900 border-4 border-blue-500 flex items-center justify-center relative shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                      >
                        <step.icon className="w-6 h-6 text-white" />
                      </motion.div>
                    </div>

                    {/* Content Side with 3D Hover Context */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: false, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className={`ml-20 md:ml-0 md:w-[45%] ${isEven ? 'md:text-right' : 'md:text-left'} perspective-1000`}
                    >
                      <motion.div
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: idx * 0.5
                        }}
                        whileHover={{
                          y: -10,
                          scale: 1.02,
                          rotateX: 5,
                          rotateY: isEven ? -5 : 5,
                          boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.4)",
                          borderColor: "rgba(59, 130, 246, 0.8)"
                        }}
                        className="group p-8 rounded-3xl bg-white/5 border border-white/10 transition-all duration-300 backdrop-blur-sm relative overflow-hidden transform-gpu preserve-3d"
                      >
                        {/* 1. Background Gradient Shift */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-emerald-500/0 group-hover:from-blue-900/40 group-hover:via-purple-900/20 group-hover:to-emerald-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

                        {/* 2. Light Sweep Effect */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:animate-shimmer pointer-events-none" />

                        {/* 3. Icon Interaction & Number */}
                        <div className="relative z-10">
                          <span className={`text-sm font-bold opacity-50 mb-4 block tracking-widest uppercase group-hover:text-blue-300 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 ${isEven ? 'md:ml-auto' : 'md:mr-auto'}`}>
                            Step 0{idx + 1}
                          </span>

                          <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                            <div className="relative">
                              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-full" />
                              <step.icon className="w-8 h-8 text-blue-400 group-hover:text-white relative z-10 transform transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />
                            </div>

                            <div className="relative">
                              <h3 className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
                                {step.title}
                              </h3>
                              {/* Title Underline Animation */}
                              <span className={`absolute -bottom-1 h-0.5 bg-blue-500 transition-all duration-500 w-0 group-hover:w-full ${isEven ? 'right-0' : 'left-0'}`} />
                            </div>
                          </div>

                          <p className="text-slate-400 group-hover:text-slate-200 transition-all duration-300 leading-relaxed transform group-hover:translate-x-1">
                            {step.desc}
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Empty Spacer Side */}
                    <div className="hidden md:block md:w-[45%]" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US (DISTINCT DARK THEME) ================= */}
      <section className="py-32 bg-indigo-950 relative overflow-hidden text-white">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              className="lg:w-1/3"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Why Choose Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Web Services?</span>
              </h2>
              <p className="text-indigo-200 text-lg leading-relaxed">
                We deliver exceptional value through our expertise and commitment to quality, ensuring your digital presence stands out.
              </p>
            </motion.div>

            {/* Staggered Grid Layout */}
            <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className={`p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg hover:bg-white/10 transition-all duration-300 relative overflow-hidden group ${i % 2 === 1 ? 'md:translate-y-12' : ''}`}
                >
                  <motion.div
                    variants={floatComplex}
                    animate="animate"
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <benefit.icon className="w-6 h-6 text-white" />
                  </motion.div>

                  <h4 className="font-bold text-xl mb-2">{benefit.title}</h4>
                  <p className="text-sm text-indigo-200">{benefit.desc}</p>

                  {/* Hover Glow */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES (CONTINUOUS ROTATION) ================= */}
      <section className="py-32 bg-slate-950 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-4xl md:text-6xl font-bold text-center mb-24 tracking-tight"
          >
            Technologies We Use
          </motion.h2>

          <div className="space-y-24">
            {Object.entries(technologies).map(([category, techs], groupIdx) => (
              <div key={groupIdx} className="relative">
                <motion.h3
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400 mb-12 capitalize inline-block"
                >
                  {category}
                </motion.h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {techs.map((tech, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: false }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white/5 rounded-3xl p-8 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all flex flex-col items-center group backdrop-blur-sm"
                    >
                      <div className="w-24 h-24 perspective-1000 relative flex items-center justify-center mb-6">
                        <motion.img
                          src={tech.logo}
                          alt={tech.name}
                          variants={spinningIcon}
                          animate="animate"
                          className={`w-16 h-16 object-contain ${tech.invert ? 'brightness-0 invert' : ''}`}
                        />
                      </div>
                      <span className="text-slate-300 font-semibold text-lg group-hover:text-white transition-colors">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA (PREMIUM GLOW) ================= */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900 border-t border-white/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
              Ready to build your <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">next web project?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Let’s work together to create a website that drives your business forward.
            </p>
            <Button
              to="/contact"
              variant="primary"
              className="bg-white text-slate-900 hover:bg-blue-50 text-xl px-12 py-5 shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_70px_-10px_rgba(255,255,255,0.5)] hover:scale-105 transition-all duration-300 font-bold"
            >
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default WebDevelopment;
