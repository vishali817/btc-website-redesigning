import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';

const CloudServices = () => {
    const content = {
        title: "Cloud Services",
        description: "Modernize your infrastructure with secure, scalable, and cost-efficient cloud solutions. We help you migrate, manage, and optimize your cloud presence.",
        heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
        offerings: [
            {
                title: "Cloud Migration",
                description: "Seamlessly moving your legacy on-premise systems to increased flexibility in the cloud."
            },
            {
                title: "DevOps & CI/CD",
                description: "Automating build and deployment pipelines to accelerate delivery and ensure reliability."
            },
            {
                title: "Serverless Architecture",
                description: "Building applications that scale automatically without managing server infrastructure."
            },
            {
                title: "Cloud Security",
                description: "Implementing best practices, IAM policies, and encryption to protect your data."
            }
        ],
        process: [
            {
                title: "Assessment",
                description: "Evaluating your current infrastructure and readiness for cloud adoption."
            },
            {
                title: "Planning & Design",
                description: "Architecting a custom solution that balances cost, performance, and security."
            },
            {
                title: "Migration/Implementation",
                description: "Executing the move or build with minimal downtime and risk."
            },
            {
                title: "Optimization",
                description: "Continuously monitoring and tweaking resources for cost-efficiency."
            }
        ],
        technologies: [
            "AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Ansible", "Jenkins"
        ],
        useCases: [
            {
                title: "Disaster Recovery",
                description: "Robust backup and recovery solutions to ensure business continuity."
            },
            {
                title: "Global Content Delivery",
                description: "Using CDNs to deliver content to users worldwide with low latency."
            },
            {
                title: "Big Data Processing",
                description: "Leveraging cloud compute power to analyze massive datasets."
            },
            {
                title: "Scalable Web Hosting",
                description: "Hosting high-traffic websites that handle load spikes automatically."
            }
        ]
    };

    return <ServiceLayout {...content} />;
};

export default CloudServices;
