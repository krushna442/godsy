import React from 'react';
import { Link } from 'react-router-dom';

const PartnershipsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-[120px] pb-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Hero */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <div className="lg:w-1/2 animate-fade-in-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create <br/>
              <span className="text-gradient-gold">Synergy Together</span>
            </h1>
            <p className="text-lg text-gray-400 mb-8">
              Join our ecosystem of technology partners, resellers, and strategic alliances. We empower agencies and consultants to deliver enterprise-grade IT solutions.
            </p>
            <Link to="/contact" className="btn-gold-gradient px-8 py-3 rounded-lg text-lg font-semibold">
              Become a Partner
            </Link>
          </div>
          <div className="lg:w-1/2 animate-fade-in-right">
             <div className="glass-strong aspect-video rounded-2xl flex items-center justify-center border border-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-30"></div>
                <span className="text-2xl text-primary font-bold">Strategic Alliance Network</span>
             </div>
          </div>
        </div>

        {/* Types of Partnership */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass p-8 rounded-xl hover:bg-white/5 transition duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Referral Partners</h3>
                <p className="text-gray-400">Earn attractive commissions by referring clients who need Web Development, SEO, or AWS solutions.</p>
            </div>
            <div className="glass p-8 rounded-xl hover:bg-white/5 transition duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">White Label</h3>
                <p className="text-gray-400">We do the heavy lifting; you take the credit. Full-service IT and Digital Marketing under your brand name.</p>
            </div>
            <div className="glass p-8 rounded-xl hover:bg-white/5 transition duration-300">
                <h3 className="text-2xl font-bold text-white mb-4">Tech Integration</h3>
                <p className="text-gray-400">Build integrations with our proprietary tools and offer seamless experiences to mutual customers.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PartnershipsPage;