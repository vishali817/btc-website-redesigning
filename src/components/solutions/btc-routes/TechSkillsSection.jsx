import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Server, Database, Smartphone, Layout, Brain, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';

const courses = [
    {
        id: 1,
        title: "Frontend Development",
        category: "Web Development",
        level: "Beginner",
        description: "Master the art of building beautiful, interactive user interfaces using modern web technologies.",
        stack: ["HTML", "CSS", "JavaScript", "React.js"],
        icon: Layout,
        color: "from-blue-400 to-cyan-400"
    },
    {
        id: 2,
        title: "Backend Development",
        category: "Web Development",
        level: "Intermediate",
        description: "Learn to build robust server-side logic, manage databases, and create scalable APIs.",
        stack: ["Node.js", "Express", "MongoDB", "SQL"],
        icon: Server,
        color: "from-green-400 to-emerald-500"
    },
    {
        id: 3,
        title: "MERN Stack",
        category: "Web Development",
        level: "Advanced",
        description: "Become a Full Stack developer by mastering MongoDB, Express, React, and Node.js.",
        stack: ["MongoDB", "Express", "React", "Node.js"],
        icon: Database,
        color: "from-indigo-400 to-purple-500"
    },
    {
        id: 4,
        title: "Flutter Development",
        category: "Mobile Development",
        level: "Intermediate",
        description: "Build beautiful, natively compiled applications for mobile, web, and desktop from a single codebase.",
        stack: ["Dart", "Flutter", "Firebase", "State Management"],
        icon: Smartphone,
        color: "from-sky-400 to-blue-500"
    },
    {
        id: 5,
        title: "Kotlin App Development", // Updated title to match prompt exact list if needed, prompt said "Kotlin App Development"
        category: "Mobile Development",
        level: "Advanced",
        description: "Master modern Android App Development using Kotlin with industry-standard practices.",
        stack: ["Kotlin", "Android SDK", "Jetpack Compose", "MVVM"],
        icon: Code,
        color: "from-orange-400 to-red-500"
    },
    {
        id: 6,
        title: "AI & Data Science",
        category: "AI & Data Science",
        level: "Advanced",
        description: "Explore the world of artificial intelligence and turn raw data into actionable insights.",
        stack: ["Python", "Pandas", "Scikit-Learn", "Deep Learning"],
        icon: Brain,
        color: "from-violet-400 to-fuchsia-500"
    },
    {
        id: 7,
        title: "ML & Data Analytics",
        category: "AI & Data Science",
        level: "Intermediate",
        description: "Learn to analyze complex data sets and build predictive models using machine learning algorithms.",
        stack: ["Python", "NumPy", "Matplotlib", "Statistics"],
        icon: BarChart3,
        color: "from-teal-400 to-emerald-500"
    },
    {
        id: 8,
        title: "AI & Machine Learning",
        category: "AI & Data Science",
        level: "Advanced",
        description: "Dive deep into neural networks, natural language processing, and computer vision.",
        stack: ["TensorFlow", "Keras", "NLP", "Computer Vision"],
        icon: Brain,
        color: "from-pink-400 to-rose-500"
    }
];

const categories = ["All Courses", "Web Development", "Mobile Development", "AI & Data Science"];

const CourseCard = ({ course }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -10 }}
            className="group relative h-full perspective-1000"
        >
            <div className="relative h-full bg-slate-900 border border-slate-800 rounded-3xl p-6 overflow-hidden transition-all duration-300 group-hover:border-slate-600 group-hover:shadow-2xl group-hover:shadow-blue-500/10">

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} p-[1px]`}>
                        <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center">
                            <course.icon size={28} className="text-white" />
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 border border-slate-700 uppercase tracking-wider ${course.level === 'Beginner' ? 'text-green-400' :
                        course.level === 'Intermediate' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                        {course.level}
                    </span>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-colors">
                    {course.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    {course.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {course.stack.map((tech) => (
                        <span key={tech} className="px-2 py-1 bg-slate-800/50 rounded-md text-xs text-slate-300 border border-slate-700/50">
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Button */}
                <button className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-slate-700 hover:border-slate-600">
                    Enroll Now
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
};

const TechSkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState("All Courses");

    const filteredCourses = activeCategory === "All Courses"
        ? courses
        : courses.filter(course => course.category === activeCategory);

    return (
        <section className="py-24 bg-slate-950 relative overflow-hidden" id="tech-skills">
            {/* Ambient Light */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Master In-Demand Tech Skills
                        </h2>
                    </motion.div>
                    <p className="text-lg text-slate-400">
                        Transform your career with industry-relevant courses, hands-on projects, and expert mentorship designed for real-world success
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 relative ${activeCategory === category
                                ? 'text-white shadow-lg shadow-blue-500/25'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                }`}
                        >
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                                />
                            )}
                            <span className="relative z-10">{category}</span>
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredCourses.map((course) => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Bottom CTA (optional based on previous component style, but prompt didn't strictly require it here. keeping clean.) */}
            </div>
        </section>
    );
};

export default TechSkillsSection;
