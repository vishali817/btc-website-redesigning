import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';

const AppDevelopment = () => {
    const content = {
        title: "Mobile App Development",
        description: "Transform your ideas into powerful mobile experiences. We develop native and cross-platform mobile applications that users love, available on iOS and Android.",
        heroImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
        offerings: [
            {
                title: "iOS App Development",
                description: "Native iOS applications built with Swift for maximum performance and deeper ecosystem integration."
            },
            {
                title: "Android App Development",
                description: "Robust Android apps using Kotlin that run smoothly across the fragmented device landscape."
            },
            {
                title: "Cross-Platform Development",
                description: "Cost-effective solutions using Flutter or React Native to deploy to both stores from a single codebase."
            },
            {
                title: "App UI/UX Design",
                description: "User-centric design focusing on touch interactions, gestures, and mobile usability standards."
            }
        ],
        process: [
            {
                title: "Concept & Prototyping",
                description: "Defining the core features and user flow through interactive prototypes."
            },
            {
                title: "Development",
                description: "Agile development sprints with regular builds for feedback and testing."
            },
            {
                title: "Quality Assurance",
                description: "Testing on real devices to ensure compatibility and crash-free experiences."
            },
            {
                title: "Store Submission",
                description: "Handling the complex submission process for the Apple App Store and Google Play Store."
            }
        ],
        technologies: [
            "Swift", "Kotlin", "React Native", "Flutter", "Firebase", "GraphQL", "SQLite", "Jest"
        ],
        useCases: [
            {
                title: "On-Demand Services",
                description: "Apps for booking rides, food delivery, or professional services in real-time."
            },
            {
                title: "Social Networking",
                description: "Community-driven apps with chat, feeds, and multimedia sharing features."
            },
            {
                title: "Health & Fitness",
                description: "Tracking apps with wearable integration and data visualization."
            },
            {
                title: "Enterprise Mobility",
                description: "Secure apps for employees to access business data on the go."
            }
        ]
    };

    return <ServiceLayout {...content} />;
};

export default AppDevelopment;
