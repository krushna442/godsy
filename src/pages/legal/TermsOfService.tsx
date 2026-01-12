import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen pt-[120px] pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8 animate-fade-in-up">Terms of Service</h1>
        
        <div className="glass-strong p-8 md:p-12 rounded-2xl text-gray-300 space-y-6 leading-relaxed animate-fade-in-up">
          <h2 className="text-2xl font-bold text-primary mt-4">1. Agreement to Terms</h2>
          <p>
            By accessing this website, you agree to be bound by these Terms and Conditions of Use, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8">2. Intellectual Property</h2>
          <p>
            The source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") are owned by Godsy and are protected by copyright and trademark laws.
          </p>

          <h2 className="text-2xl font-bold text-primary mt-8">3. Limitation of Liability</h2>
          <p>
            In no event shall Godsy or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Godsy's website.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;