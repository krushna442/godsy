import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- ICONS (Inline SVGs to avoid dependency issues) ---
const Icons = {
  Home: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>,
  Code: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>,
  Globe: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
  Briefcase: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>,
  Megaphone: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>,
  Shield: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>,
};

// --- DATA STRUCTURE ---
const siteData = [
  {
    category: "Main",
    icon: <Icons.Home />,
    links: [
      { name: "Home", url: "/" },
      { name: "About Us", url: "/about" },
      { name: "Portfolio", url: "/portfolio" },
      { name: "Contact Us", url: "/contact" },
      { name: "Blog", url: "/blog" },
      { name: "Audit Report", url: "/audit-report", highlight: true },
    ]
  },
  {
    category: "Development Services",
    icon: <Icons.Code />,
    links: [
      { name: "Web Development", url: "/services/web-development" },
      { name: "App Development", url: "/services/app-development" },
      { name: "E-Commerce Solutions", url: "/services/e-commerce" },
      { name: "AWS Cloud Services", url: "/services/aws" },
      { name: "DevOps Engineering", url: "/services/devops" },
    ]
  },
  {
    category: "Digital Marketing",
    icon: <Icons.Megaphone />,
    links: [
      { name: "Search Engine Optimization (SEO)", url: "/services/digital-marketing/seo" },
      { name: "Pay Per Click (PPC)", url: "/services/digital-marketing/ppc" },
      { name: "Social Media Optimization (SMO)", url: "/services/digital-marketing/smo" },
      { name: "Email Marketing", url: "/services/digital-marketing/email-marketing" },
      { name: "Graphics Design", url: "/services/digital-marketing/graphics-design" },
      { name: "360° Digital Marketing", url: "/services/digital-marketing/360-digital-marketing" },
    ]
  },
  {
    category: "Specialized Services",
    icon: <Icons.Briefcase />,
    links: [
      { name: "Legal Solutions", url: "/services/legal-solution" },
      { name: "GST & Taxation", url: "/services/gst-taxation" },
      { name: "Lead Generation", url: "/services/lead-generation" },
      { name: "Political Campaign Mgmt", url: "/services/celebrity-political-campaign" },
    ]
  },
  {
    category: "Company & Legal",
    icon: <Icons.Shield />,
    links: [
      { name: "Careers", url: "/careers" },
      { name: "Partnership Program", url: "/partnerships" },
      { name: "Privacy Policy", url: "/privacy-policy" },
      { name: "Terms of Service", url: "/terms-of-service" },
      { name: "Cookie Policy", url: "/cookie-policy" },
      { name: "Accessibility", url: "/accessibility" },
      { name: "Admin Login", url: "/admin/login", dimmed: true },
    ]
  }
];

const locations = [
  { name: "USA", url: "/locations/usa", x: 20, y: 35 },
  { name: "Canada", url: "/locations/canada", x: 20, y: 20 },
  { name: "UK", url: "/locations/uk", x: 48, y: 25 },
  { name: "Germany", url: "/locations/germany", x: 52, y: 28 },
  { name: "UAE", url: "/locations/uae", x: 58, y: 40 },
  { name: "India", url: "/locations/india", x: 68, y: 45 },
  { name: "Sri Lanka", url: "/locations/sri-lanka", x: 68, y: 55 },
  { name: "Bangladesh", url: "/locations/bangladesh", x: 72, y: 44 },
  { name: "Nepal", url: "/locations/nepal", x: 70, y: 40 },
  { name: "Singapore", url: "/locations/singapore", x: 78, y: 55 },
  { name: "Indonesia", url: "/locations/indonesia", x: 82, y: 60 },
  { name: "Australia", url: "/locations/australia", x: 85, y: 75 },
];

const SitemapPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tree' | 'map'>('tree');

  return (
    <div className="min-h-screen pt-[120px] pb-20 relative overflow-hidden bg-background">
      
      {/* --- Background Effects --- */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent"></div>
         <div className="absolute top-40 right-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px] animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up">
            Site <span className="text-gradient-gold">Architecture</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Navigate the complete structure of our digital ecosystem. Explore our services, global presence, and company resources.
          </p>
        </div>

        {/* --- Tree Structure View --- */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {siteData.map((section, idx) => (
              <div key={idx} className="relative group">
                {/* Glass Card */}
                <div className="glass-strong rounded-xl p-6 h-full border border-white/5 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-luxury">
                  
                  {/* Card Header */}
                  <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {section.icon}
                    </div>
                    <h2 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                      {section.category}
                    </h2>
                  </div>

                  {/* Tree List */}
                  <ul className="space-y-4 relative">
                    {/* Vertical Tree Line */}
                    <div className="absolute left-1.5 top-2 bottom-4 w-px bg-gradient-to-b from-primary/50 to-transparent opacity-30"></div>

                    {section.links.map((link, linkIdx) => (
                      <li key={linkIdx} className="relative pl-6 flex items-center">
                        {/* Horizontal Tree Branch */}
                        <div className="absolute left-1.5 top-1/2 w-3 h-px bg-primary/30"></div>
                        {/* Node Dot */}
                        <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-glow"></div>

                        <Link 
                          to={link.url} 
                          className={`text-sm transition-all duration-300 hover:translate-x-1 flex items-center gap-2
                            ${link.highlight ? 'text-primary font-bold' : 'text-gray-400 hover:text-white'}
                            ${link.dimmed ? 'opacity-50' : ''}
                          `}
                        >
                          {link.name}
                          {link.highlight && <span className="w-2 h-2 rounded-full bg-primary animate-ping" />}
                        </Link>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- Global Map View Section --- */}
        <div className="mt-20 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="glass-strong rounded-2xl p-8 border border-white/10 overflow-hidden relative">
            <div className="flex items-center gap-3 mb-8">
               <div className="p-3 bg-primary/20 rounded-full text-primary">
                 <Icons.Globe />
               </div>
               <h2 className="text-3xl font-bold text-white">Global Presence Map</h2>
            </div>
            
            {/* The Map Container */}
            <div className="relative w-full aspect-[16/9] lg:aspect-[2/1] bg-[#0f172a]/50 rounded-xl border border-white/5 shadow-inner">
              
              {/* Abstract World Map Background (SVG Pattern) */}
              <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* World Map Silhouette (Simplified CSS representation) */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-contain bg-center contrast-200 brightness-200 invert"></div>

              {/* Location Nodes */}
              {locations.map((loc, i) => (
                <Link 
                  key={i} 
                  to={loc.url}
                  className="absolute group flex flex-col items-center"
                  style={{ top: `${loc.y}%`, left: `${loc.x}%` }}
                >
                  {/* The Pin */}
                  <div className="relative w-4 h-4 flex items-center justify-center cursor-pointer hover:scale-125 transition-transform duration-300">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-3 w-3 bg-primary border border-black shadow-gold"></span>
                  </div>
                  
                  {/* The Label */}
                  <div className="mt-2 px-3 py-1 glass text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-primary/30 rounded shadow-lg whitespace-nowrap z-10">
                    {loc.name}
                  </div>
                </Link>
              ))}

              {/* Connecting Lines (Decorational) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                <path d="M 20% 35% Q 48% 25% 68% 45%" fill="none" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse-slow" />
                <path d="M 68% 45% Q 78% 55% 85% 75%" fill="none" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="5,5" className="animate-pulse-slow" />
                <defs>
                   <linearGradient id="lineGradient" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="transparent" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="transparent" />
                   </linearGradient>
                </defs>
              </svg>

            </div>

            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {locations.map((loc, i) => (
                <Link key={i} to={loc.url} className="px-4 py-2 rounded-full border border-white/10 hover:border-primary/50 text-gray-400 hover:text-primary text-sm transition-all bg-background/50">
                  {loc.name}
                </Link>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SitemapPage;