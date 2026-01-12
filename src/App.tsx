import React from 'react';
// Updated import to include future flag support
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// --- MAIN PAGES ---
import HomePage from './pages/Index';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import ServicesPage from './pages/Services';
import PortfolioPage from './pages/Portfolio';
import BlogPage from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import AuditReportPage from './pages/AuditReport';

// --- COMPANY & LEGAL PAGES ---
import CareersPage from './pages/Careers';
import PartnershipsPage from './pages/Partnerships';
import SitemapPage from './pages/Sitemap';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsOfService from './pages/legal/TermsOfService';
import CookiePolicy from './pages/legal/CookiePolicy';
import AccessibilityPage from './pages/legal/Accessibility';

// --- SERVICE PAGES ---
import WebDevelopmentPage from './pages/services/web-development';
import SeoPage from './pages/services/digital-marketing/seo';
import PpcPage from './pages/services/digital-marketing/ppc';
import SmoPage from './pages/services/digital-marketing/smo';
import EmailMarketingPage from './pages/services/digital-marketing/email-marketing';
import GraphicsDesignPage from './pages/services/digital-marketing/graphics-design';
import Digital360MarketingPage from './pages/services/digital-marketing/360-digital-marketing';
import AppDevelopmentPage from './pages/services/app-development';
import EcommercePage from './pages/services/e-commerce';
import AWSPage from './pages/services/aws';
import DevOpsPage from './pages/services/devops';
import LegalSolutionPage from './pages/services/legal-solution';
import GstTaxationPage from './pages/services/gst-taxation';
import LeadGenerationPage from './pages/services/lead-generation';
import CampaignManagementPage from './pages/services/celebrity-political-campaign';

// --- LOCATION PAGES ---
import MainLocationsPage from './pages/Locations';
import USALocationPage from './pages/locations/usa';
import UKLocationPage from './pages/locations/uk';
import AustraliaLocationPage from './pages/locations/australia';
import CanadaLocationPage from './pages/locations/canada';
import GermanyLocationPage from './pages/locations/germany';
import SingaporeLocationPage from './pages/locations/singapore';
import IndiaLocationPage from './pages/locations/india';
import UAELocationPage from './pages/locations/uae';
import IndonesiaLocationPage from './pages/locations/indonesia';
import BangladeshLocationPage from './pages/locations/bangladesh';
import SriLankaLocationPage from './pages/locations/sri-lanka';
import NepalLocationPage from './pages/locations/nepal';

// --- ADMIN PAGES ---
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminLogin from './pages/Admin/Login';
import BlogManagement from './pages/Admin/BlogManagement';
import CreateBlog from './pages/Admin/CreateBlog';
import EditBlog from './pages/Admin/EditBlog';
import AuditManagement from './pages/Admin/AuditManagement';
import MessageManagement from './pages/Admin/MessageManagement';

// Dynamic Fallback for Locations
const LocationsPage = () => {
  const { country } = useParams<{ country?: string }>();
  return (
    <div className="min-h-screen pt-[112px] flex items-center justify-center text-4xl text-primary animate-fade-in-up">
      Global Presence: {country ? country.toUpperCase() : 'Select a Country'}
    </div>
  );
};

const App: React.FC = () => {
  return (
    /* 
       FIXED: Added future flags to resolve the React Router console warnings. 
       This prepares your app for the transition to React Router v7.
    */
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />

      <Header />
      <main>
        <div className="pt-[112px] min-h-screen bg-background">
          <Routes>
            {/* --- CORE ROUTES --- */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-in-touch" element={<ContactPage />} />
            <Route path="/audit-report" element={<AuditReportPage />} />

            {/* --- COMPANY & LEGAL ROUTES --- */}
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/partnerships" element={<PartnershipsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/sitemap" element={<SitemapPage />} />
            <Route path="/sitemap.xml" element={<SitemapPage />} />

            {/* --- BLOG ROUTES --- */}
            <Route path="/blog" element={<BlogPage />} />
            {/* This matches the slug generated by your backend */}
            <Route path="/blog/:slug" element={<BlogPostDetail />} />

            {/* --- SERVICE ROUTES --- */}
            <Route path="/services/web-development" element={<WebDevelopmentPage />} />
            <Route path="/services/app-development" element={<AppDevelopmentPage />} />
            <Route path="/services/e-commerce" element={<EcommercePage />} />
            <Route path="/services/aws" element={<AWSPage />} />
            <Route path="/services/devops" element={<DevOpsPage />} />
            <Route path="/services/legal-solution" element={<LegalSolutionPage />} />
            <Route path="/services/gst-taxation" element={<GstTaxationPage />} />
            <Route path="/services/lead-generation" element={<LeadGenerationPage />} />
            <Route path="/services/celebrity-political-campaign" element={<CampaignManagementPage />} />

            {/* --- DIGITAL MARKETING HUB --- */}
            <Route path="/services/digital-marketing/seo" element={<SeoPage />} />
            <Route path="/services/digital-marketing/ppc" element={<PpcPage />} />
            <Route path="/services/digital-marketing/smo" element={<SmoPage />} />
            <Route path="/services/digital-marketing/email-marketing" element={<EmailMarketingPage />} />
            <Route path="/services/digital-marketing/graphics-design" element={<GraphicsDesignPage />} />
            <Route path="/services/digital-marketing/360-digital-marketing" element={<Digital360MarketingPage />} />

            {/* --- LOCATION ROUTES --- */}
            <Route path="/locations" element={<MainLocationsPage />} />
            <Route path="/locations/usa" element={<USALocationPage />} />
            <Route path="/locations/uk" element={<UKLocationPage />} />
            <Route path="/locations/australia" element={<AustraliaLocationPage />} />
            <Route path="/locations/canada" element={<CanadaLocationPage />} />
            <Route path="/locations/germany" element={<GermanyLocationPage />} />
            <Route path="/locations/singapore" element={<SingaporeLocationPage />} />
            <Route path="/locations/india" element={<IndiaLocationPage />} />
            <Route path="/locations/uae" element={<UAELocationPage />} />
            <Route path="/locations/indonesia" element={<IndonesiaLocationPage />} />
            <Route path="/locations/bangladesh" element={<BangladeshLocationPage />} />
            <Route path="/locations/sri-lanka" element={<SriLankaLocationPage />} />
            <Route path="/locations/nepal" element={<NepalLocationPage />} />
            <Route path="/locations/:country" element={<LocationsPage />} />

            {/* --- ADMIN ROUTES --- */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/blogs" element={<BlogManagement />} />
            <Route path="/admin/blogs/create" element={<CreateBlog />} />
            <Route path="/admin/blogs/edit/:id" element={<EditBlog />} />
            <Route path="/admin/audits" element={<AuditManagement />} />
            <Route path="/admin/messages" element={<MessageManagement />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </Router>
  );
};

export default App;