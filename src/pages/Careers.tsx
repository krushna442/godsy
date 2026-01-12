import React from 'react';
import { Link } from 'react-router-dom';

const CareersPage: React.FC = () => {
  const openPositions = [
    { title: "Senior Full Stack Engineer", dept: "Engineering", type: "Remote", link: "/contact" },
    { title: "Cloud Architect (AWS)", dept: "Infrastructure", type: "On-site", link: "/contact" },
    { title: "UX/UI Designer", dept: "Design", type: "Hybrid", link: "/contact" },
  ];

  return (
    <div className="min-h-screen pt-[120px] pb-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Build the <span className="text-gradient-gold">Future</span> With Us
          </h1>
          <p className="text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            We solve the world's toughest technical challenges. Join a team of innovators, dreamers, and doers.
          </p>
        </div>

        {/* Culture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { title: "Innovation First", desc: "We don't just follow trends; we set them using bleeding-edge tech." },
            { title: "Remote Friendly", desc: "Work from where you feel most productive. We focus on output, not hours." },
            { title: "Continuous Growth", desc: "Unlimited access to courses, certifications, and conferences." }
          ].map((item, idx) => (
            <div key={idx} className="glass p-8 rounded-xl border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-2">
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Open Positions */}
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Open Positions</h2>
        <div className="max-w-4xl mx-auto space-y-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {openPositions.map((job, idx) => (
            <div key={idx} className="glass-strong p-6 rounded-lg flex flex-col md:flex-row items-center justify-between group hover:border-primary/50 transition-colors">
              <div className="mb-4 md:mb-0">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{job.title}</h3>
                <div className="flex gap-4 text-sm text-gray-400 mt-1">
                  <span>{job.dept}</span>
                  <span className="w-1 h-1 bg-gray-500 rounded-full self-center"></span>
                  <span>{job.type}</span>
                </div>
              </div>
              <Link to={job.link} className="btn-outline-gold px-6 py-2 rounded-full">
                Apply Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CareersPage;