// src/components/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight, Rss, ArrowUp } from 'lucide-react';
import type { NavLinkItem } from "../types";

// Define simplified structure for footer links.
const footerNavLinks: NavLinkItem[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/blog", label: "Insights & Blog" },
    { href: "/contact", label: "Get in Touch" },
    { href: "/careers", label: "Careers" }, // Keep as a common footer link
    { href: "/partnerships", label: "Partnerships" }, // Keep as a common footer link
];

const legalLinks: NavLinkItem[] = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-of-service", label: "Terms of Service" },
    { href: "/cookie-policy", label: "Cookie Policy" }, // Keep as a common footer link, even if no explicit App.tsx route
    { href: "/accessibility-statement", label: "Accessibility" }, // Keep as a common footer link, even if no explicit App.tsx route
    { href: "/sitemap.xml", label: "Sitemap" },
];

const serviceLinks: NavLinkItem[] = [
  { href: "/services/web-development", label: "Web Development" }, // Adjusted label
  { href: "/services/digital-marketing", label: "Digital Marketing" },
  { href: "/services/app-development", label: "App Development" },
  { href: "/services/e-commerce", label: "E-commerce Solutions" },
  { href: "/services/aws", label: "AWS Solutions" }, // Aligned with App.tsx
  { href: "/services/devops", label: "DevOps Consulting" }, // Aligned with App.tsx
  { href: "/services/legal-solution", label: "Legal Solutions" }, // Aligned with App.tsx
  { href: "/services/gst-taxation", label: "GST & Taxation" }, // Aligned with App.tsx
  { href: "/services/lead-generation", label: "Lead Generation" },
  { href: "/services/celebrity-political-campaign", label: "Campaign Management" }, // Aligned with App.tsx
  // Removed 'AI & Machine Learning' and 'Blockchain Development' as they are not present in App.tsx routes.
];

// --- Office Locations Data ---
interface OfficeLocation {
  title: string;
  addressLines: string[];
  phone: string;
  email: string;
  mapsLink?: string; // Optional link to Google Maps
  showOnMobile?: boolean; // New prop for conditional rendering on mobile
}

const officeLocations: OfficeLocation[] = [
  {
    title: "Global Headquarters (India)",
    addressLines: [
      "Godsy Tech Office",
      "109, Old Ag Colony, Unit 4,",
      "Madhusudan Nagar, Bhubaneswar,",
      "Odisha 751001, India",
    ],
    phone: "+91 80932 37123",
    email: "techgodsy@gmail.com",
    mapsLink: "https://share.google/Q3MuxObSl9crUuQQo", // Replace with actual Google Maps link
    showOnMobile: true, // Always show main office
  },
];


// --- Global Presence Countries Data ---
const globalPresenceCountries: NavLinkItem[] = [
  { href: "/locations/usa", label: "USA" },
  { href: "/locations/uk", label: "UK" },
  { href: "/locations/australia", label: "Australia" },
  { href: "/locations/canada", label: "Canada" },
  { href: "/locations/germany", label: "Germany" },
  { href: "/locations/singapore", label: "Singapore" },
  { href: "/locations/india", label: "India" },
  { href: "/locations/uae", label: "UAE" }, // Corrected: Aligned with App.tsx route '/locations/uae'
  { href: "/locations/indonesia", label: "Indonesia" },
  { href: "/locations/bangladesh", label: "Bangladesh" },
  { href: "/locations/sri-lanka", label: "Sri Lanka" },
  { href: "/locations/nepal", label: "Nepal" },
];

// A helper component for the animated particles in the footer
const FooterAnimatedParticles: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Increased particle count and randomized sizes/delays for a richer effect */}
    {Array.from({ length: 40 }).map((_, i) => { // Increased particle count to 40
      const delay = `${i * 0.4}s`; // Shorter stagger animation delays for more density
      const size = `${Math.floor(Math.random() * 6) + 3}px`; // Smaller random size between 3-9px
      const top = `${Math.floor(Math.random() * 95) + 2}%`; // Wider range for particle distribution
      const left = `${Math.floor(Math.random() * 95) + 2}%`;
      const animationDuration = `${Math.floor(Math.random() * 10) + 10}s`; // Vary animation duration

      return (
        <div
          key={i}
          className="footer-particle" // Uses the unified footer-particle class from globals.css
          style={{
            top,
            left,
            animationDelay: delay,
            width: size,
            height: size,
            animationDuration: animationDuration,
          }}
        ></div>
      );
    })}
  </div>
);


const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribing email:', newsletterEmail);
    alert(`Thank you for subscribing, ${newsletterEmail}!`);
    setNewsletterEmail('');
    // In a real app, send this email to your backend/ESP
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-dark text-muted-foreground py-16 md:py-20 border-t border-border shadow-inner relative overflow-hidden">
      <FooterAnimatedParticles />

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top section: Brand, quick links, services, contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-8 md:gap-x-12 pb-12 md:pb-16 border-b border-border/50">

          {/* Company Info & Socials */}
          <div className="space-y-6 animate-fade-in-up lg:col-span-2">
            <Link to="/" className="flex items-center space-x-4 group">
              <img
                src="/images/image copy 3.png"
                alt="Godsy Tech Logo"
                className="w-20 h-auto object-contain transition-transform duration-500 group-hover:scale-110 group-hover:drop-shadow-lg shadow-gold"
              />
              <span className="text-5xl font-extrabold text-gradient-gold tracking-tighter transition-all duration-500 transform group-hover:scale-105">
                {/* Add your company name here if desired, e.g., "Godsy Tech" */}
              </span>
            </Link>
            <p className="text-base leading-relaxed text-foreground/80 font-light max-w-sm">
              Empowering businesses globally with cutting-edge digital solutions, strategic marketing, and innovative technology services. Your growth is our priority.
            </p>
            <div className="flex space-x-6 mt-6">
              <a href="https://www.facebook.com/godsy.tech" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary-glow transition-colors duration-300 hover-lift transform hover:scale-110">
                <Facebook className="h-7 w-7" />
              </a>
              <a href="https://twitter.com/godsy_tech" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-muted-foreground hover:text-primary-glow transition-colors duration-300 hover-lift transform hover:scale-110">
                <Twitter className="h-7 w-7" />
              </a>
              <a href="https://www.linkedin.com/company/godsy-tech" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary-glow transition-colors duration-300 hover-lift transform hover:scale-110">
                <Linkedin className="h-7 w-7" />
              </a>
              <a href="https://www.instagram.com/godsy.tech" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary-glow transition-colors duration-300 hover-lift transform hover:scale-110">
                <Instagram className="h-7 w-7" />
              </a>
              <a href="/rss-feed.xml" target="_blank" rel="noopener noreferrer" aria-label="RSS Feed" className="text-muted-foreground hover:text-primary-glow transition-colors duration-300 hover-lift transform hover:scale-110">
                <Rss className="h-7 w-7" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-2xl font-bold text-primary-glow mb-6 tracking-wide">Explore</h3>
            <ul className="space-y-3">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-foreground/70 hover:text-primary-glow transition-colors duration-300 text-base font-medium hover-lift block">
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-foreground/70 hover:text-primary-glow transition-colors duration-300 text-base font-medium hover-lift block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold text-primary-glow mb-6 tracking-wide">Our Expertise</h3>
            <ul className="space-y-3">
              {serviceLinks.slice(0, 8).map((link) => ( // Display first 8 services
                <li key={link.href}>
                  <Link to={link.href} className="text-foreground/70 hover:text-primary-glow transition-colors duration-300 text-base font-medium hover-lift block">
                    {link.label}
                  </Link>
                </li>
              ))}
               {serviceLinks.length > 8 && ( // Show "View All Services" if more than 8 services are defined
                 <li>
                   <Link to="/services" className="flex items-center text-primary-glow hover:text-primary transition-colors duration-300 text-base font-medium hover-lift mt-3 group">
                     View All Services <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                   </Link>
                 </li>
               )}
            </ul>
          </div>

          {/* Contact Details & Global Presence */}
          <div className="animate-fade-in-up lg:col-span-1" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-2xl font-bold text-primary-glow mb-6 tracking-wide">Connect With Us</h3>
            <div className="space-y-8">
              {officeLocations.map((office, index) => (
                // Only show offices marked showOnMobile (or all on larger screens)
                <div key={index} className={`space-y-3 group ${!office.showOnMobile ? 'hidden md:block' : ''} card-interactive p-4 rounded-lg shadow-card hover:shadow-luxury`}>
                  <h4 className="text-lg font-semibold text-primary-glow group-hover:text-primary transition-colors duration-300">{office.title}</h4>
                  <a href={`mailto:${office.email}`} className="flex items-center text-foreground/70 hover:text-primary-glow transition-colors duration-300 hover-lift">
                    <Mail className="h-5 w-5 mr-3 text-primary-glow" />
                    {office.email}
                  </a>
                  <a href={`tel:${office.phone}`} className="flex items-center text-foreground/70 hover:text-primary-glow transition-colors duration-300 hover-lift">
                    <Phone className="h-5 w-5 mr-3 text-primary-glow" />
                    {office.phone}
                  </a>
                  <p className="flex items-start text-foreground/70">
  <MapPin className="h-5 w-5 mr-3 text-primary-glow mt-1" />
  <span>
    {office.addressLines.map((line, idx) => (
      /* CHANGED: Replaced React.Fragment with span to avoid data-lov-id errors */
      <span key={idx} className="block">
        {line}
      </span>
    ))}
    {office.mapsLink && (
        <a href={office.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-primary-glow hover:text-primary-light transition-colors duration-300 text-sm mt-2 hover-lift group">
          View on Map <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-0.5 transition-transform duration-200" />
        </a>
    )}
  </span>
</p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-primary-glow mt-8 mb-6 tracking-wide">Global Reach</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4">
              {globalPresenceCountries.map((country) => (
                <Link
                  key={country.href}
                  to={country.href}
                  className="text-base text-foreground/70 hover:text-primary-glow transition-colors duration-300 hover-lift"
                >
                  {country.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom section: Newsletter, Copyright, Back to Top */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-border/50 grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-12 items-center">
            {/* Newsletter Subscription */}
            <div className="animate-fade-in-up glass p-6 rounded-xl shadow-glow" style={{ animationDelay: '0.4s' }}>
                <h3 className="text-3xl font-bold text-primary-glow mb-4">Join Our Exclusive Community!</h3>
                <p className="text-base text-foreground/70 mb-5">
                    Subscribe to our newsletter for the latest insights, exclusive offers, and cutting-edge technology trends directly in your inbox.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                    <input
                        type="email"
                        placeholder="Enter your email address..."
                        aria-label="Your email address for newsletter subscription"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                        className="flex-grow py-3 px-5 rounded-xl bg-input border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary-glow focus:border-transparent transition-all duration-300 shadow-inner placeholder:text-muted-foreground text-base"
                    />
                    <button
                        type="submit"
                        className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-xl shadow-gold hover:bg-primary-glow focus:outline-none focus:ring-2 focus:ring-primary-glow focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 btn-magnetic group text-lg"
                    >
                        Subscribe
                        <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </button>
                </form>
            </div>

            {/* Copyright, Back to Top */}
            <div className="text-center lg:text-right text-sm text-muted-foreground animate-fade-in-up space-y-4" style={{ animationDelay: '0.5s' }}>
              <p className="text-base">&copy; {currentYear} Godsy Tech. All rights reserved.</p>
              <p className="text-sm">Crafted with passion in the digital realm. Inspired by innovation.</p>

              <div className="mt-6">
                <button onClick={scrollToTop} className="inline-flex items-center text-primary-glow hover:text-primary transition-colors duration-300 text-sm font-medium hover-lift group">
                  Back to Top <ArrowUp className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;