// src/pages/CampaignServiceDetail.tsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CampaignServiceDetail: React.FC = () => {
  const { campaignSlug } = useParams<{ campaignSlug: string }>();

  const campaignData: { [key: string]: { title: string; description: string; services: string[] } } = {
    'celebrity': {
      title: "Celebrity Campaign Management",
      description: "Expert strategy and execution for high-impact celebrity endorsement and PR campaigns, amplifying your brand's reach and credibility.",
      services: ["Endorsement Strategy", "PR & Media Outreach", "Influencer Collaboration", "Event Management", "Brand Association"]
    },
    'political': {
      title: "Political Campaign Management",
      description: "Comprehensive political campaign services, from grassroots mobilization to digital presence, for effective outreach and voter engagement.",
      services: ["Voter Analytics", "Digital Strategy", "Social Media Management", "Public Relations", "Candidate Branding"]
    },
    // Add other campaign types here if needed
  };

  const currentCampaign = campaignData[campaignSlug || 'celebrity'] || {
    title: "Campaign Service Not Found",
    description: "The requested campaign service could not be found. Please check the URL.",
    services: []
  };

  const breadcrumbs = [
    { label: 'Services', path: '/services' },
    { label: 'Campaign Management', path: '/services/celebrity-political-campaign/celebrity' }, // Generic link, can be refined
    { label: currentCampaign.title, path: `/services/celebrity-political-campaign/${campaignSlug}` }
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
        {currentCampaign.title}
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-8 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        {currentCampaign.description}
      </p>

      {currentCampaign.services.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {currentCampaign.services.map((service, index) => (
            <div key={index} className="bg-card glass-strong p-6 rounded-xl shadow-project hover-lift animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.1}s`}}>
              <h3 className="text-2xl font-semibold text-primary-glow mb-3">{service}</h3>
              <p className="text-muted-foreground">In-depth strategy and execution for {service.toLowerCase()}.</p>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-16">
        <Link to="/contact">
          <Button className="btn-gold-gradient px-8 py-3 rounded-full text-lg animate-bounce-in">
            Discuss Your Campaign Needs
          </Button>
        </Link>
        <Link to="/services" className="ml-4">
          <Button variant="outline" className="btn-outline-gold px-8 py-3 rounded-full text-lg animate-bounce-in" style={{animationDelay: '0.1s'}}>
            Explore All Services
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default CampaignServiceDetail;