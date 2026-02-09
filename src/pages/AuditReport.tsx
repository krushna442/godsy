import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AuditReportPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    website: '',
    phone: '',
    auditType: 'general',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setStatus('loading');

  try {
    const response = await fetch('https://godsy-server.onrender.com/api/audit/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (response.ok) {
      setStatus('success');
    } else {
      throw new Error(result.message || 'Submission failed');
    }
  } catch (err) {
    console.error('Audit Submission Error:', err);
    setStatus('error');
    alert("Something went wrong. Please try again later.");
  }
};

  return (
    <div className="min-h-screen pt-[120px] pb-20 relative overflow-hidden">
      
      {/* Background Ambience (utilizing your globals.css variables) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-900/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Premium <span className="text-gradient-gold animate-glow-pulse-text">IT & Security Audit</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Uncover hidden vulnerabilities, optimize cloud infrastructure, and elevate your digital architecture with our forensic-grade technical analysis.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
          
          {/* LEFT SIDE: The Glass Form */}
          <div className="w-full lg:w-1/2 glass-strong p-8 rounded-2xl relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            
            {/* Golden decorative line */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/30 animate-bounce-in">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Request Secured</h3>
                <p className="text-gray-400 mb-8">
                  Our technical directors have been notified. We will conduct a preliminary scan of <strong>{formData.website}</strong> and contact you at <strong>{formData.email}</strong> shortly.
                </p>
                <button 
                  onClick={() => setStatus('idle')} 
                  className="btn-outline-gold px-8 py-3 rounded-lg"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-semibold text-white">Assessment Details</h3>
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Godsy Tech"
                      className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@company.com"
                      className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Target URL / Application *</label>
                  <input
                    type="text"
                    name="website"
                    required
                    placeholder="https://app.yourcompany.com"
                    className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Audit Type Interest</label>
                  <div className="relative">
                    <select
                      name="auditType"
                      className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
                      value={formData.auditType}
                      onChange={handleChange}
                    >
                      <option value="general" className="bg-secondary text-white">General IT Health Check</option>
                      <option value="security" className="bg-secondary text-white">Cybersecurity & Penetration Test</option>
                      <option value="performance" className="bg-secondary text-white">Code Quality & High Performance</option>
                      <option value="cloud" className="bg-secondary text-white">Cloud Infrastructure (AWS/DevOps)</option>
                      <option value="seo" className="bg-secondary text-white">Digital Presence & SEO</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-primary">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-400 mb-2 group-focus-within:text-primary transition-colors">Specific Concerns</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Describe your tech stack or specific issues (e.g., slow database queries, security compliance needs)..."
                    className="w-full px-4 py-3 bg-secondary/50 border border-white/10 rounded-lg text-white focus:border-primary/70 focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-gray-600 resize-none"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full btn-gold-gradient btn-magnetic h-14 text-lg font-bold rounded-lg mt-4"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-background" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Request...
                    </span>
                  ) : (
                    'Initialize Technical Audit'
                  )}
                </button>
                <p className="text-xs text-gray-500 text-center">
                  Protected by NDAs. We respect your <Link to="/privacy-policy" className="text-primary hover:underline">Privacy</Link>.
                </p>
              </form>
            )}
          </div>

          {/* RIGHT SIDE: Value Props with Animations */}
          <div className="w-full lg:w-1/2 space-y-8 pt-4">
            <h2 className="text-3xl font-bold text-white mb-8">What does our forensic audit cover?</h2>
            
            {/* Feature 1: Security */}
            <div className="flex items-start gap-4 group animate-fade-in-right" style={{ animationDelay: '0.4s' }}>
              <div className="flex-shrink-0 p-3 glass rounded-lg border border-primary/20 group-hover:border-primary/60 transition-colors">
                <svg className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-100 group-hover:text-primary transition-colors">Vulnerability & Security</h4>
                <p className="text-gray-400 mt-1">
                  We scan for OWASP Top 10 vulnerabilities, exposed API endpoints, and SSL misconfigurations to ensure your data fortress is impenetrable.
                </p>
              </div>
            </div>

            {/* Feature 2: Code Quality */}
            <div className="flex items-start gap-4 group animate-fade-in-right" style={{ animationDelay: '0.5s' }}>
              <div className="flex-shrink-0 p-3 glass rounded-lg border border-primary/20 group-hover:border-primary/60 transition-colors">
                <svg className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-100 group-hover:text-primary transition-colors">Code Architecture & Quality</h4>
                <p className="text-gray-400 mt-1">
                  Deep static analysis of your codebase (React, Node, Python) to identify technical debt, anti-patterns, and scalability bottlenecks.
                </p>
              </div>
            </div>

            {/* Feature 3: Infrastructure */}
            <div className="flex items-start gap-4 group animate-fade-in-right" style={{ animationDelay: '0.6s' }}>
              <div className="flex-shrink-0 p-3 glass rounded-lg border border-primary/20 group-hover:border-primary/60 transition-colors">
                <svg className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-100 group-hover:text-primary transition-colors">Cloud Optimization (DevOps)</h4>
                <p className="text-gray-400 mt-1">
                  Review of AWS/Azure infrastructure. We often find unused resources and inefficient scaling policies, reducing cloud bills by up to 30%.
                </p>
              </div>
            </div>

            {/* Feature 4: Performance */}
            <div className="flex items-start gap-4 group animate-fade-in-right" style={{ animationDelay: '0.7s' }}>
              <div className="flex-shrink-0 p-3 glass rounded-lg border border-primary/20 group-hover:border-primary/60 transition-colors">
                <svg className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-100 group-hover:text-primary transition-colors">High-Speed Performance</h4>
                <p className="text-gray-400 mt-1">
                  Analysis of Core Web Vitals, database query latency, and asset delivery to ensure your application performs at lightning speed.
                </p>
              </div>
            </div>
            
            {/* Trusted Badge */}
            <div className="mt-12 pt-8 border-t border-white/10 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <p className="text-sm text-gray-500 uppercase tracking-widest mb-4">Trusted by tech leaders</p>
              <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Placeholders for logos, styled with CSS circles for now */}
                 <div className="h-8 w-24 bg-white/10 rounded"></div>
                 <div className="h-8 w-24 bg-white/10 rounded"></div>
                 <div className="h-8 w-24 bg-white/10 rounded"></div>
                 <div className="h-8 w-24 bg-white/10 rounded"></div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditReportPage;