// src/pages/Locations.tsx - ENHANCED (Adjusted for UAE)

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe, // Main icon for global reach
  MapPin, // For specific locations
  Sparkles,
  Rocket,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Lightbulb,
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

// --- INTERFACES ---
interface CountryLinkData {
  name: string;
  flag: string; // Emoji flag
  slug: string; // URL path segment (e.g., "usa", "uk")
  description: string; // Short description for the card
}

// --- Locations Page Component ---
const MainLocationsPage = () => { // Changed from 'Locations' to 'MainLocationsPage' to avoid conflict with file name and improve clarity
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);

  // Refs for scroll animations
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const countriesRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  // Sparkle effect for general background
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);
    };

    generateSparkles();
    const interval = setInterval(generateSparkles, 3000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            // entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Magnetic Button Effect Handler
  const handleMagneticMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    const rect = targetElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    targetElement.style.setProperty('--mouse-x', `${x / rect.width * 100}%`);
    targetElement.style.setProperty('--mouse-y', `${y / rect.height * 100}%`);
  }, []);

  const handleMagneticMouseLeave = useCallback((e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    targetElement.style.setProperty('--mouse-x', '50%');
    targetElement.style.setProperty('--mouse-y', '50%');
  }, []);

  // --- DATA ---
  const countries: CountryLinkData[] = [
    { name: "USA", flag: "🇺🇸", slug: "usa", description: "Empowering businesses across the United States with cutting-edge digital solutions." },
    { name: "UK", flag: "🇬🇧", slug: "uk", description: "Delivering innovative digital strategies tailored for the United Kingdom market." },
    { name: "Australia", flag: "🇦🇺", slug: "australia", description: "Driving digital growth for businesses Down Under with bespoke services." },
    { name: "Canada", flag: "🇨🇦", slug: "canada", description: "Partnering with Canadian enterprises for robust web and marketing excellence." },
    { name: "Germany", flag: "🇩🇪", slug: "germany", description: "Providing high-performance digital solutions for the German precision market." },
    { name: "Singapore", flag: "🇸🇬", slug: "singapore", description: "Leading digital transformation for dynamic businesses in Southeast Asia's hub." },
    { name: "India", flag: "🇮🇳", slug: "india", description: "Our home base, serving local and international clients with unparalleled expertise." },
    { name: "UAE", flag: "🇦🇪", slug: "uae", description: "Innovating digital presence for ambitious ventures across the United Arab Emirates." }, // <--- UPDATED for UAE
    { name: "Indonesia", flag: "🇮🇩", slug: "indonesia", description: "Unlocking digital potential in Indonesia's rapidly growing online market." },
    { name: "Bangladesh", flag: "🇧🇩", slug: "bangladesh", description: "Empowering businesses in Bangladesh with robust and effective digital strategies." },
    { name: "Sri Lanka", flag: "🇱🇰", slug: "sri-lanka", description: "Crafting digital success stories for businesses across Sri Lanka." },
    { name: "Nepal", flag: "🇳🇵", slug: "nepal", description: "Bringing cutting-edge digital solutions to the thriving Nepalese market." },
  ];

  const contactEmail = "techgodsy@gmail.com";
  const contactPhone = "+91 80932 37123";

  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags */}
      {/* <Head>
        <title>Godsy Global Reach - Digital Transformation Worldwide</title>
        <meta name="description" content="Explore Godsy's global presence and tailored digital transformation services across the USA, UK, Australia, Canada, Germany, Singapore, India, Dubai, Indonesia, Bangladesh, Sri Lanka, and Nepal." />
        <link rel="canonical" href="https://yourwebsite.com/locations" />
        <meta property="og:title" content="Godsy Global Reach - Digital Transformation Worldwide" />
        <meta property="og:description" content="Godsy's presence and services across multiple countries including USA, UK, Australia, Canada, Germany, Singapore, India, Dubai, Indonesia, Bangladesh, Sri Lanka, and Nepal." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/locations" />
        <meta property="og:image" content="https://yourwebsite.com/images/global-reach-social.jpg" />
      </Head> */}

      {/* Particle Background */}
      <div className="particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Sparkle Effect */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute bg-primary-glow/60 rounded-full animate-sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: `${sparkle.delay}s`,
            }}
          />
        ))}
      </div>

      <Navigation />

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-24 px-4 bg-gradient-hero relative overflow-hidden scroll-animate min-h-[70vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 via-transparent to-primary/5 animate-gradient z-0"></div>

        {/* Floating Elements for visual depth */}
        <div className="absolute top-1/4 left-[5%] w-24 h-24 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full animate-float blur-xl opacity-60"></div>
        <div className="absolute bottom-[10%] right-[10%] w-36 h-36 bg-gradient-to-br from-accent/20 to-transparent rounded-full animate-float-reverse blur-xl opacity-60"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <Globe className="w-5 h-5 mr-2 animate-bounce" />
            Connecting Businesses Across Borders
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Our <span className="text-gradient-gold animate-glow-pulse-text">Global Reach</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Godsy is proud to serve clients and partners in key markets around the world. Discover our presence and how we can support your global digital ambitions.
          </p>
        </div>
      </section>

      {/* Introduction to Global Presence Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <MapPin className="w-5 h-5 mr-2 animate-pulse" />
            Where We Make an Impact
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Expanding Horizons, <span className="text-gradient-rainbow">Delivering Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Our commitment to digital innovation knows no geographical bounds. We partner with diverse businesses across continents, adapting our strategies to local markets while upholding global standards of excellence.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            Explore our footprint below and find out how Godsy can be your strategic digital partner, wherever you are.
          </p>
        </div>
      </section>

      {/* Countries Grid */}
      <section ref={countriesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Globe className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Presence
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Countries We <span className="text-gradient-rainbow">Actively Serve</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Click on a country to learn more about our tailored services and local impact in that region.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {countries.map((country, index) => (
              <Card key={country.slug} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up"
                    style={{animationDelay: `${0.1 * index}s`}}>
                <Link to={`/locations/${country.slug}`} aria-label={`Learn more about Godsy in ${country.name}`}>
                  <CardContent className="p-8 text-center relative z-10 flex flex-col items-center justify-center h-full">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300 animate-float-icon">
                      {country.flag}
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-gradient-gold group-hover:text-primary-glow transition-colors duration-300">
                      {country.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{country.description}</p>
                    <div className="mt-4 text-primary-glow flex items-center font-medium group-hover:translate-x-2 transition-transform">
                        Explore <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section ref={ctaRef} className="py-24 px-4 bg-gradient-hero scroll-animate relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40 animate-gradient z-0"></div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-[5%] w-32 h-32 bg-gradient-to-br from-primary-glow/20 to-transparent rounded-full animate-float blur-xl opacity-60"></div>
        <div className="absolute bottom-1/4 right-[5%] w-40 h-40 bg-gradient-to-br from-accent/20 to-transparent rounded-full animate-float-reverse blur-xl opacity-60"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8 scroll-animate animate-fade-in-up">
            <Rocket className="w-24 h-24 text-primary-glow mx-auto animate-float-icon shadow-gold drop-shadow-lg" />
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ready to Expand Your <span className="text-gradient-rainbow">Global Digital Footprint?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Wherever you are in the world, Godsy is ready to be your partner in digital transformation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Contact Godsy for a global consultation">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services" aria-label="Explore all Godsy services">
                <Lightbulb className="mr-3 w-5 h-5" />
                <span className="font-medium">Explore All Services</span>
              </a>
            </Button>
          </div>

          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 scroll-animate animate-fade-in-up" style={{animationDelay: '0.9s'}}>
            <a href={`mailto:${contactEmail}`} aria-label={`Email ${contactEmail}`} className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Mail className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">{contactEmail}</span>
            </a>
            <a href={`tel:${contactPhone}`} aria-label={`Call ${contactPhone}`} className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Phone className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">{contactPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainLocationsPage;