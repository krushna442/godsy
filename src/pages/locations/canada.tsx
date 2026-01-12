// src/pages/locations/canada.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe, // General global reach
  MapPin, // Specific location
  Briefcase, // Services, business
  Users, // Team, local contacts
  Megaphone, // Marketing context
  Sparkles,
  Rocket,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Lightbulb,
  Building, // For offices, local presence
  Handshake, // For partnerships, local relations
  Flag, // For country specific
  Code, // Example service icon (Web/Software)
  ShoppingCart, // Example service icon (E-commerce)
  BarChart, // Example service icon (Analytics/Marketing)
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface LocalServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
}

interface LocalContactData {
  role: string;
  name: string;
  email: string;
  phone: string;
}

// --- Country Page Component ---
const CanadaLocationPage = () => { // <--- Component name specific to Canada
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);

  // Refs for scroll animations
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const localServicesRef = useRef<HTMLElement>(null);
  const localPresenceRef = useRef<HTMLElement>(null);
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
  const countryName = "Canada"; // <--- Updated country name
  const countryFlag = "🇨🇦"; // <--- Updated flag
  const countryDescription = "Godsy offers innovative digital transformation services across Canada. From Toronto to Vancouver, we empower Canadian businesses to enhance their online presence, optimize operations, and achieve significant growth. Our solutions are designed with an understanding of Canada's diverse market and cultural landscape."; // <--- Updated description

  const localServices: LocalServiceData[] = [
    { icon: <Code className="w-8 h-8 text-primary-glow" />, title: "Custom Web & App Development", description: "Tailored digital platforms and applications for Canadian businesses." },
    { icon: <Megaphone className="w-8 h-8 text-primary-glow" />, title: "Digital Marketing & SEO", description: "Targeted digital marketing campaigns, including local SEO and social media, for the Canadian market." },
    { icon: <ShoppingCart className="w-8 h-8 text-primary-glow" />, title: "E-commerce Solutions", description: "Robust e-commerce platforms designed to boost online sales and streamline operations across Canada." },
    { icon: <Handshake className="w-8 h-8 text-primary-glow" />, title: "IT Consulting & Cloud Services", description: "Strategic IT consulting and scalable cloud solutions to support Canadian business growth and innovation." },
  ];

  const localContact: LocalContactData = {
    role: "Canada Market Lead",
    name: "Alex Tremblay", // Placeholder name
    email: "ca.sales@godsy.com", // Placeholder email
    phone: "+1 (647) 555-1234", // Placeholder phone
  };


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags */}
      {/* <Head>
        <title>Godsy {countryName} - Digital Transformation Services</title>
        <meta name="description" content={`Godsy offers cutting-edge digital transformation, web development, and digital marketing services for businesses in ${countryName}.`} />
        <link rel="canonical" href={`https://yourwebsite.com/locations/${countryName.toLowerCase()}`} />
        <meta property="og:title" content={`Godsy ${countryName} - Digital Transformation Services`} />
        <meta property="og:description" content={`Cutting-edge digital solutions in ${countryName}.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://yourwebsite.com/locations/${countryName.toLowerCase()}`} />
        <meta property="og:image" content={`https://yourwebsite.com/images/${countryName.toLowerCase()}-social.jpg`} />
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
            Global Reach: {countryName} {countryFlag}
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Godsy in <span className="text-gradient-gold animate-glow-pulse-text">{countryName}</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {countryDescription}
          </p>
        </div>
      </section>

      {/* Introduction to Local Presence Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <MapPin className="w-5 h-5 mr-2 animate-pulse" />
            Your Local Digital Partner
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Tailored Solutions for the <span className="text-gradient-rainbow">{countryName} Market</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Our presence in {countryName} allows us to provide localized expertise, understanding the nuances of your market, culture, and business environment. We are committed to delivering digital solutions that truly resonate with your local audience.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            From startups to established enterprises, we partner with {countryName} businesses to unlock new opportunities and accelerate digital growth through innovative strategies and execution.
          </p>
        </div>
      </section>

      {/* Key Services for this Region */}
      <section ref={localServicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Briefcase className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Core Offerings in {countryName}
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Services Designed for <span className="text-gradient-rainbow">{countryName} Businesses</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We bring our global expertise to address the specific needs and opportunities within the {countryName} market.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {localServices.map((service, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up"
                    style={{animationDelay: `${0.1 * index}s`}}>
                <div className={`absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bg-pulse`}></div>
                <CardContent className="p-8 text-center relative z-10 flex flex-col h-full">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon" style={{animationDelay: `${index * 0.05}s`}}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gradient-gold">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Local Contact / Presence Section */}
      <section ref={localPresenceRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Users className="w-5 h-5 mr-2 animate-pulse" />
            Connect with Our Local Team
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Our Dedicated Team in <span className="text-gradient-rainbow">{countryName}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Our local team in {countryName} is ready to understand your unique challenges and deliver solutions that drive real results.
          </p>

          <Card className="bg-gradient-card glass-strong border-primary/20 shadow-project hover-lift card-interactive group relative overflow-hidden max-w-md mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <CardContent className="p-8 relative z-10">
              <div className="flex justify-center mb-6">
                <Flag className="w-12 h-12 text-primary-glow group-hover:scale-110 transition-transform duration-300 animate-float-icon" />
              </div>
              <h3 className="text-2xl font-bold text-gradient-gold mb-2">{localContact.name}</h3>
              <p className="text-primary-glow text-lg font-medium mb-4">{localContact.role}</p>
              <div className="flex flex-col gap-3 text-muted-foreground">
                <a href={`mailto:${localContact.email}`} className="flex items-center justify-center text-sm hover:text-primary-glow transition-colors">
                  <Mail className="w-4 h-4 mr-2" /> {localContact.email}
                </a>
                <a href={`tel:${localContact.phone}`} className="flex items-center justify-center text-sm hover:text-primary-glow transition-colors">
                  <Phone className="w-4 h-4 mr-2" /> {localContact.phone}
                </a>
              </div>
            </CardContent>
          </Card>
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
            Ready to Accelerate Your <span className="text-gradient-rainbow">{countryName} Business?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Partner with Godsy to navigate the digital landscape in {countryName} and achieve your growth ambitions.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label={`Contact Godsy for a consultation in ${countryName}`}>
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services" aria-label="Explore all Godsy services">
                <Lightbulb className="mr-3 w-5 h-5" />
                <span className="font-medium">Explore All Services</span>
              </a>
            </Button>
          </div>

          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 scroll-animate animate-fade-in-up" style={{animationDelay: '0.9s'}}>
            <a href={`mailto:${localContact.email}`} aria-label={`Email ${localContact.email}`} className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Mail className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">{localContact.email}</span>
            </a>
            <a href={`tel:${localContact.phone}`} aria-label={`Call ${localContact.phone}`} className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Phone className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">{localContact.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CanadaLocationPage; // <--- Export name specific to Canada