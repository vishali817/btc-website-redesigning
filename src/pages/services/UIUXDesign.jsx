import React from 'react';
import ServiceLayout from '../../components/ServiceLayout';
import { Palette, Layout, Smartphone, Eye, PenTool } from 'lucide-react';

const UIUXDesign = () => {
    return (
        <ServiceLayout
            title="UI / UX Design"
            subtitle="Crafting intuitive and engaging digital experiences"
            description="We design user-centric interfaces that are not only visually stunning but also intuitive and accessible. Our design process ensures that every interaction drives user satisfaction and business growth."
            icon={Palette}
            features={[
                {
                    title: "User Research & Analysis",
                    description: "In-depth research to understand user behaviors, needs, and pain points.",
                    icon: Eye
                },
                {
                    title: "Wireframing & Prototyping",
                    description: "Creating low and high-fidelity prototypes to visualize the user journey.",
                    icon: Layout
                },
                {
                    title: "Visual Design Systems",
                    description: "Developing consistent and scalable design systems for your brand.",
                    icon: PenTool
                },
                {
                    title: "Mobile & Responsive Design",
                    description: "Ensuring seamless experiences across all device sizes and platforms.",
                    icon: Smartphone
                }
            ]}
            benefits={[
                "Increased User Engagement",
                "Higher Conversion Rates",
                "Brand Consistency",
                "Reduced Development Costs via Prototyping",
                "Improved Customer Satisfaction"
            ]}
        />
    );
};

export default UIUXDesign;
