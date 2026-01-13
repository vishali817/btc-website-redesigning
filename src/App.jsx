import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

// service pages (we will create these next)
import WebDevelopment from './pages/services/WebDevelopment';
import AppDevelopment from './pages/services/AppDevelopment';
import GameDevelopment from './pages/services/GameDevelopment';
import AIMLDevelopment from './pages/services/AIMLDevelopment';
import CloudServices from './pages/services/CloudServices';
import UIUXDesign from './pages/services/UIUXDesign';

// Solutions Pages
import BTCLinx from './pages/solutions/BTCLinx';
import BTCRoutes from './pages/solutions/BTCRoutes';
import BTCZonet from './pages/solutions/BTCZonet';
import Consultation from './pages/Consultation';
import Products from './pages/Products';
import TermsAndConditions from './pages/TermsAndConditions';

import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();

  React.useEffect(() => {
    const path = location.pathname;
    let title = "Burj Tech Consultancy | IT Services";

    if (path === '/about') title = "About Us | Burj Tech Consultancy";
    else if (path === '/services') title = "Services | Burj Tech Consultancy";
    else if (path === '/contact') title = "Contact Us | Burj Tech Consultancy";
    else if (path === '/careers') title = "Careers | Burj Tech Consultancy";
    else if (path === '/products') title = "Products | Burj Tech Consultancy";
    else if (path === '/consultation') title = "Get Consultation | Burj Tech Consultancy";
    else if (path === '/terms-and-conditions') title = "Terms & Conditions | Burj Tech Consultancy";

    // Services
    else if (path.includes('/web-development')) title = "Web Development | Burj Tech Consultancy";
    else if (path.includes('/app-development')) title = "App Development | Burj Tech Consultancy";
    else if (path.includes('/game-development')) title = "Game Development | Burj Tech Consultancy";
    else if (path.includes('/ai-ml-development')) title = "AI & ML | Burj Tech Consultancy";
    else if (path.includes('/cloud-services')) title = "Cloud Services | Burj Tech Consultancy";
    else if (path.includes('/ui-ux-design')) title = "UI/UX Design | Burj Tech Consultancy";

    // Solutions
    else if (path.includes('/btc-linx')) title = "BTC Linx | Burj Tech Consultancy";
    else if (path.includes('/btc-routes')) title = "BTC Routes | Burj Tech Consultancy";
    else if (path.includes('/btc-zonet')) title = "BTC Zonet | Burj Tech Consultancy";

    document.title = title;
  }, [location]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

        {/* Solutions Pages */}
        <Route path="/solutions/btc-linx" element={<BTCLinx />} />
        <Route path="/solutions/btc-routes" element={<BTCRoutes />} />
        <Route path="/solutions/btc-zonet" element={<BTCZonet />} />

        {/* Service detail pages */}
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/app-development" element={<AppDevelopment />} />
        <Route path="/services/ui-ux-design" element={<UIUXDesign />} />
        <Route path="/services/game-development" element={<GameDevelopment />} />
        <Route path="/services/ai-ml-development" element={<AIMLDevelopment />} />
        <Route path="/services/cloud-services" element={<CloudServices />} />
      </Routes>
    </Layout>
  );
}

export default App;
