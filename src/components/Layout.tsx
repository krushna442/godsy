// src/components/Layout.tsx
import React from 'react';
import Header from './Header'; // Ensure correct path for your Header
import Footer from './Footer'; // Ensure correct path for your Footer

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      {/* Header is fixed and handles its own z-index */}
      <Header />
      {/* Main content area. Padding-top uses the CSS variable for Header height. */}
      {/* min-h-[calc(100vh - var(--header-height) - var(--footer-height))] adjusts for both */}
      {/* Assuming footer height is about 80px (h-20), you can add a --footer-height variable too */}
      <main className="flex-grow pt-[var(--header-height)]">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;