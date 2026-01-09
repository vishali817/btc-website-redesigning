import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';

const AIMLDevelopment = () => {
    const content = {
        title: "AI & Machine Learning",
        description: "Harness the power of Artificial Intelligence to automate processes, gain insights, and predict future trends. We build intelligent systems that learn and adapt.",
        heroImage: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1932&auto=format&fit=crop",
        offerings: [
            {
                title: "Predictive Analytics",
                description: "Forecasting future outcomes based on historical data to drive precision decision-making."
            },
            {
                title: "Natural Language Processing (NLP)",
                description: "Chatbots, sentiment analysis, and text summarization tools that understand human language."
            },
            {
                title: "Computer Vision",
                description: "Image and video analysis for object detection, facial recognition, and quality control."
            },
            {
                title: "Recommendation Engines",
                description: "Personalized content and product recommendations to boost user engagement and sales."
            }
        ],
        process: [
            {
                title: "Data Collection",
                description: "Gathering and cleaning relevant datasets to train robust models."
            },
            {
                title: "Model Training",
                description: "Selecting algorithms and training models to find patterns and insights."
            },
            {
                title: "Evaluation",
                description: "Testing model accuracy and optimizing hyperparameters for better performance."
            },
            {
                title: "Integration/Deployment",
                description: "Deploying models as APIs or integrated modules within your applications."
            }
        ],
        technologies: [
            "Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenAI API", "Hugging Face", "Pandas", "Keras"
        ],
        useCases: [
            {
                title: "Customer Support Automation",
                description: "AI-powered chatbots handling routine queries 24/7."
            },
            {
                title: "Fraud Detection",
                description: "Identifying anomalous patterns in financial transactions in real-time."
            },
            {
                title: "Demand Forecasting",
                description: "Predicting inventory needs and sales trends for retail."
            },
            {
                title: "Medical Diagnosis Support",
                description: "Assisting doctors by analyzing medical imaging results."
            }
        ]
    };

    return <ServiceLayout {...content} />;
};

export default AIMLDevelopment;
