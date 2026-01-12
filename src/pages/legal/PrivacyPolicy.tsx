import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen pt-[120px] pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8 animate-fade-in-up">Privacy Policy</h1>
        
        <div className="glass-strong p-8 md:p-12 rounded-2xl text-gray-300 space-y-6 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p>Last updated: November 24, 2025</p>
          
          <h2 className="text-2xl font-bold text-primary mt-8">1. Introduction</h2>
          <p>
            Godsy ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our IT services.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8">2. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways. The information we may collect includes:</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-400">
            <li><strong>Personal Data:</strong> Name, email address, and telephone number when you request a quote.</li>
            <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address and browser type.</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8">3. Security of Your Data</h2>
          <p>
            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
          </p>
          
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-sm text-gray-500">For questions regarding this policy, please contact us at legal@godsy.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;