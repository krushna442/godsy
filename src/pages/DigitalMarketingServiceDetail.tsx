// src/pages/DigitalMarketingServiceDetail.tsx
import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const DigitalMarketingServiceDetail: React.FC = () => {
  const { subServiceSlug } = useParams<{ subServiceSlug?: string }>();

  const dmServiceData: { [key: string]: { title: string; description: string; features: string[] } } = {
    'seo': {
      title: "SEO Optimization Excellence",
      description: "Boost your organic search rankings and drive targeted traffic with our advanced **SEO strategies** in **Bhubaneswar** and **India**.",
      features: ["Keyword Research", "On-Page SEO", "Off-Page SEO", "Technical SEO Audit", "Local SEO"]
    },
    'ppc': {
      title: "High-Performance PPC Campaigns",
      description: "Get instant visibility and maximize your ROI with expertly managed **Pay-Per-Click advertising** (Google Ads & Social Media Ads).",
      features: ["Google Ads Setup", "Social Media Ads (Facebook, Instagram)", "Ad Copywriting", "Landing Page Optimization", "A/B Testing"]
    },
    'smo': {
      title: "Engaging Social Media Optimization",
      description: "Build a strong brand presence and connect with your audience across all major social platforms through strategic **Social Media Marketing**.",
      features: ["Content Strategy", "Community Management", "Social Media Audits", "Influencer Marketing"]
    },
    'email-marketing': {
      title: "Effective Email Marketing Campaigns",
      description: "Nurture leads and retain customers with personalized and automated **email marketing** funnels that convert.",
      features: ["List Segmentation", "Campaign Design", "Automation Setup", "Performance Analytics"]
    },
    'graphics-design': {
      title: "Captivating Graphics Design",
      description: "Visuals that speak volumes. Elevate your brand with stunning digital and print designs, from **Logo design** to **Social media graphics**.",
      features: ["Logo Design", "Branding Kits", "Social Media Graphics", "Infographics", "Web Banners"]
    },
    '360-digital-marketing': {
      title: "Comprehensive 360° Digital Marketing",
      description: "An all-encompassing strategy covering every aspect of your online presence for maximum impact, making us the **Top Digital Marketing Agency In India**.",
      features: ["Integrated Strategy", "Multi-Channel Execution", "Advanced Analytics", "Continuous Optimization"]
    },
    // The default or main /services/digital-marketing route
    'default': {
      title: "Strategic Digital Marketing Hub",
      description: "Discover our full suite of digital marketing solutions designed to drive your business growth and online presence. We are the **Best Digital Marketing Agency in India**.",
      features: ["SEO (Search Engine Optimization)", "PPC (Pay Per Click)", "Social Media Marketing", "Content Marketing", "Email Marketing", "Graphics Design"]
    }
  };

  const currentDMService = subServiceSlug ? (dmServiceData[subServiceSlug] || dmServiceData['default']) : dmServiceData['default'];

  // Breadcrumbs logic
  const breadcrumbs = [
    { label: 'Services', path: '/services' },
    { label: 'Digital Marketing', path: '/services/digital-marketing' }
  ];
  if (subServiceSlug && subServiceSlug !== 'default') {
    breadcrumbs.push({ label: currentDMService.title, path: `/services/digital-marketing/${subServiceSlug}` });
  }

  // If subServiceSlug is present AND it's a valid specific service, render its details.
  // Otherwise, render the Digital Marketing Hub page.
  if (subServiceSlug && dmServiceData[subServiceSlug]) {
    return (
      <div className="container mx-auto py-16 px-4 min-h-[calc(100vh - var(--header-height))]">
        <nav className="text-sm text-muted-foreground mb-8 animate-fade-in-up">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="mx-2">/</span>}
              {index === breadcrumbs.length - 1 ? (
                <span className="text-primary-glow font-medium">{crumb.label}</span>
              ) : (
                <Link to={crumb.path} className="hover:text-primary-glow transition-colors">{crumb.label}</Link>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gradient-gold mb-6 animate-fade-in-up">
          {currentDMService.title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {currentDMService.description.split('**').map((part, i) => (
            i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
          ))}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {currentDMService.features.map((feature, index) => (
            <div key={index} className="bg-card glass-strong p-6 rounded-xl shadow-project hover-lift animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.1}s`}}>
              <h3 className="text-2xl font-semibold text-primary-glow mb-3">{feature}</h3>
              <p className="text-muted-foreground">Learn more about our specialized approach to {feature.toLowerCase()}.</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/contact">
            <Button className="btn-gold-gradient px-8 py-3 rounded-full text-lg animate-bounce-in">
              Get a Free Consultation
            </Button>
          </Link>
          <Link to="/services/digital-marketing" className="ml-4">
             <Button variant="outline" className="btn-outline-gold px-8 py-3 rounded-full text-lg animate-bounce-in" style={{animationDelay: '0.1s'}}>
              Back to Digital Marketing Hub
            </Button>
          </Link>
        </div>
        <Outlet /> {/* Renders nested routes if any */}
      </div>
    );
  } else {
    // Render the main Digital Marketing Hub if no specific sub-service is requested
    const dmHubOptions = [
      { slug: 'seo', label: 'SEO Optimization' },
      { slug: 'ppc', label: 'PPC Campaigns' },
      { slug: 'smo', label: 'Social Media Marketing' },
      { slug: 'email-marketing', label: 'Email Marketing' },
      { slug: 'graphics-design', label: 'Graphics Design' },
      { slug: '360-digital-marketing', label: '360° Digital Marketing' },
    ];

    return (
      <div className="container mx-auto py-16 px-4 min-h-[calc(100vh - var(--header-height))]">
        <nav className="text-sm text-muted-foreground mb-8 animate-fade-in-up">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="mx-2">/</span>}
              <Link to={crumb.path} className="text-primary-glow font-medium">{crumb.label}</Link>
            </React.Fragment>
          ))}
        </nav>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gradient-gold mb-6 animate-fade-in-up">
          {dmServiceData.default.title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          {dmServiceData.default.description.split('**').map((part, i) => (
            i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
          ))}
        </p>

        <h2 className="text-4xl font-bold text-white mb-8 mt-12 animate-fade-in-up" style={{animationDelay: '0.4s'}}>Our Specialized Areas:</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dmHubOptions.map((option, index) => (
            <Link key={option.slug} to={`/services/digital-marketing/${option.slug}`}>
              <div className="bg-card glass-strong p-6 rounded-xl shadow-project hover-lift flex items-center group animate-fade-in-up" style={{animationDelay: `${0.5 + index * 0.1}s`}}>
                <Badge className="bg-primary/10 text-primary-glow border-primary-glow/20 px-3 py-1 mr-4">
                  #{index + 1}
                </Badge>
                <h3 className="text-2xl font-semibold text-white group-hover:text-primary-glow transition-colors duration-300">
                  {option.label}
                </h3>
                
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link to="/contact">
            <Button className="btn-gold-gradient px-8 py-3 rounded-full text-lg animate-bounce-in">
              Start Your Digital Marketing Journey
            </Button>
          </Link>
        </div>
        <Outlet />
      </div>
    );
  }
};

export default DigitalMarketingServiceDetail;