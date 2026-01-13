import React from 'react';

// Import New 3D Components
import BTCRoutesHero from '../../components/solutions/btc-routes/BTCRoutesHero';

import TechSkillsSection from '../../components/solutions/btc-routes/TechSkillsSection';
import TechnologiesSection from '../../components/solutions/btc-routes/TechnologiesSection';
import WhyChooseSection from '../../components/solutions/btc-routes/WhyChooseSection';
import InternshipsSection from '../../components/solutions/btc-routes/InternshipsSection';
import ProjectsSection from '../../components/solutions/btc-routes/ProjectsSection';

import AboutSection from '../../components/solutions/btc-routes/AboutSection';
import ContactSection from '../../components/solutions/btc-routes/ContactSection';
import BTCRoutesFooter from '../../components/solutions/btc-routes/BTCRoutesFooter';

import BTCRoutesHeader from '../../components/solutions/btc-routes/BTCRoutesHeader';

const BTCRoutes = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-800">
            <BTCRoutesHeader />
            {/* 1. Hero Section */}
            <BTCRoutesHero />



            {/* 3. Master In-Demand Tech Skills */}
            <TechSkillsSection />

            {/* 3. Internship Programs */}
            <InternshipsSection />

            {/* 4. Technologies */}
            <TechnologiesSection />

            {/* 5. Why Choose Our Programs */}
            <WhyChooseSection />

            {/* 6. Projects Page (Professional Project Development) */}
            <ProjectsSection />



            {/* 6. About Us / Vision / Quote */}
            <AboutSection />

            {/* 7. Contact Page */}
            <ContactSection />

            {/* 8. Footer */}
            <BTCRoutesFooter />
        </div>
    );
};

export default BTCRoutes;

