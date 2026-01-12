// src/pages/ServiceDetail.tsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button'; // Assuming Button is from shadcn

const ServiceDetail: React.FC = () => {
  const { serviceSlug } = useParams<{ serviceSlug: string }>();

  // In a real application, you would fetch this data from an API or a structured CMS
  // This is placeholder data for demonstration
  const serviceData: { [key: string]: { title: string; description: string; features: string[] } } = {
    'web-development': {
      title: "Cutting-Edge Web Development",
      description: "We build modern, responsive, and high-performance websites tailored to your business needs, utilizing the latest frameworks and best practices. Your **E-commerce website** vision starts here.",
      features: ["Custom Web Applications", "Responsive Design", "CMS Integration", "E-commerce Solutions", "API Development", "Frontend & Backend Expertise"]
    },
    'app-development': {
      title: "Innovative Mobile App Development",
      description: "From concept to launch, we create engaging and user-friendly mobile applications for both iOS and Android platforms, ensuring a seamless user experience. Your ideal **Mobile app devlopment company**.",
      features: ["iOS Native Apps", "Android Native Apps", "Cross-Platform (React Native)", "UI/UX Design for Mobile", "Performance Optimization"]
    },
    'e-commerce': {
      title: "Robust E-commerce Solutions",
      description: "Empower your online business with secure, scalable, and feature-rich e-commerce platforms designed to maximize conversions and streamline operations.",
      features: ["Shopify Development", "Custom E-commerce Platforms", "Payment Gateway Integration", "Inventory Management", "Secure Transactions"]
    },
    'aws': {
      title: "Scalable AWS Cloud Services",
      description: "Leverage the power of Amazon Web Services for robust, flexible, and efficient cloud infrastructure, ensuring high availability and disaster recovery.",
      features: ["Cloud Migration", "Infrastructure as Code (IaC)", "Serverless Architectures", "Database Management", "Security & Compliance"]
    },
    'devops': {
      title: "Efficient DevOps Integration",
      description: "Streamline your development and operations with our expert DevOps consulting and implementation, accelerating delivery and improving collaboration.",
      features: ["CI/CD Pipeline Setup", "Containerization (Docker, Kubernetes)", "Automated Testing", "Cloud Automation", "Monitoring & Logging"]
    },
    'legal-solution': {
      title: "Trusted Legal Solutions",
      description: "Comprehensive legal advisory and services for businesses of all sizes, ensuring compliance and protecting your interests effectively. Your **Legal Solutions Company** partner.",
      features: ["Business & Contract Law", "Intellectual Property", "Company Incorporation", "Startup Legal Guidance", "Regulatory Compliance"]
    },
    'gst-taxation': {
      title: "GST & Taxation Expertise",
      description: "Navigate India's complex tax landscape with ease through our expert GST and taxation services, ensuring timely compliance and optimized financial planning.",
      features: ["GST Registration & Filing", "Income Tax Returns", "Tax Planning & Advisory", "Audit Support", "Financial Consulting"]
    },
    'lead-generation': {
      title: "Effective Lead Generation",
      description: "Drive growth with targeted and high-converting lead generation strategies, connecting you with qualified prospects and expanding your customer base.",
      features: ["Target Audience Analysis", "Content Marketing for Leads", "PPC Lead Campaigns", "Email Outreach", "CRM Integration"]
    },
    // Add other generic services here
  };

  const currentService = serviceData[serviceSlug || 'web-development'] || {
    title: "Service Not Found",
    description: "The requested service could not be found. Please check the URL or return to our main services page.",
    features: []
  };

  const breadcrumbs = [
    { label: 'Services', path: '/services' },
    { label: currentService.title, path: `/services/${serviceSlug}` }
  ];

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
        {currentService.title}
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        {/* Render bold keywords */}
        {currentService.description.split('**').map((part, i) => (
          i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
        ))}
      </p>

      {currentService.features.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {currentService.features.map((feature, index) => (
            <div key={index} className="bg-card glass-strong p-6 rounded-xl shadow-project hover-lift animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.1}s`}}>
              <h3 className="text-2xl font-semibold text-primary-glow mb-3">{feature}</h3>
              <p className="text-muted-foreground">Detailed insights for {feature.toLowerCase()} tailored for your business needs.</p>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-16">
        <Link to="/contact">
          <Button className="btn-gold-gradient px-8 py-3 rounded-full text-lg animate-bounce-in">
            Request a Free Consultation
          </Button>
        </Link>
        <Link to="/services" className="ml-4">
          <Button variant="outline" className="btn-outline-gold px-8 py-3 rounded-full text-lg animate-bounce-in" style={{animationDelay: '0.1s'}}>
            View All Services
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ServiceDetail;