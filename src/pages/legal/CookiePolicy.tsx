import React from 'react';

const CookiePolicy: React.FC = () => {
  return (
    <div className="min-h-screen pt-[120px] pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Cookie Policy</h1>
        <div className="glass-strong p-8 rounded-2xl text-gray-300 space-y-6">
          <p>
            This Cookie Policy explains how Godsy uses cookies and similar technologies to recognize you when you visit our website.
          </p>
          <h3 className="text-xl font-bold text-primary">What are cookies?</h3>
          <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. We use them for essential site functionality and analytics.</p>
        </div>
      </div>
    </div>
  );
};
export default CookiePolicy;