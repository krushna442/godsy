import React from 'react';

const AccessibilityPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-[120px] pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Accessibility Statement</h1>
        <div className="glass-strong p-8 rounded-2xl text-gray-300 space-y-6">
          <p>
            Godsy is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards (WCAG 2.1).
          </p>
          <h3 className="text-xl font-bold text-primary">Measures we take</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li>Include accessibility as part of our internal mission.</li>
            <li>Ensure high contrast ratios in our design system.</li>
            <li>Support keyboard navigation across the site.</li>
          </ul>
          <p>If you encounter any accessibility barriers on our site, please contact support@godsy.com.</p>
        </div>
      </div>
    </div>
  );
};
export default AccessibilityPage;