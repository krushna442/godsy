// src/pages/services/digital-marketing/360-digital-marketing.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Globe, // Holistic view, global reach
  Megaphone, // Main icon for marketing
  Lightbulb, // For strategy, insights
  Users, // For audience
  BarChart, // For analytics, performance
  Rocket, // For growth, launch
  ShieldCheck, // For comprehensive protection/strategy
  Blend, // For integration, mixing services
  Sparkles,
  Award, // For recognition, excellence
  Settings, // For optimization
  Activity, // For continuous efforts
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp,
  Search, // For SEO aspect
  DollarSign, // For PPC aspect
  Share2, // For SMO aspect
  FileText, // For Content Marketing aspect
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface Digital360ServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  benefits: string[]; // Key benefits/components for each service pillar
}

interface ProcessStepData {
  number: number;
  title: string;
  description: string;
  icon: React.ReactElement;
}

interface DifferentiatorData {
  icon: React.ReactElement;
  title: string;
  description: string;
}

// --- 360 Digital Marketing Page Component ---
const Digital360Marketing = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);

  // Refs for scroll animations
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const differentiatorsRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  // Sparkle effect for general background
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1, // Random size between 1px and 4px
        delay: Math.random() * 2, // Random animation delay
      }));
      setSparkles(newSparkles);
    };

    generateSparkles();
    const interval = setInterval(generateSparkles, 3000); // Regenerate every 3 seconds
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
            // Optional: remove 'is-visible' if you want animations to re-trigger on scroll back
            // entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' } // Trigger when 20% visible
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
    targetElement.style.setProperty('--mouse-x', '50%'); // Reset to center
    targetElement.style.setProperty('--mouse-y', '50%'); // Reset to center
  }, []);

  // --- DATA ---
  const digital360Services: Digital360ServiceData[] = [
    {
      icon: <Search className="w-9 h-9 text-primary-glow" />,
      title: "SEO & Content Marketing",
      description: "Optimizing your online visibility organically through search engine optimization and valuable content creation.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      benefits: ["Keyword Strategy", "On-Page SEO", "Technical SEO", "High-Quality Content"]
    },
    {
      icon: <DollarSign className="w-9 h-9 text-primary-glow" />,
      title: "PPC & Paid Advertising",
      description: "Driving immediate, targeted traffic and conversions through highly effective paid advertising campaigns across various platforms.",
      gradient: "from-purple-500/20 to-pink-500/20",
      benefits: ["Google Ads", "Social Media Ads", "Retargeting", "ROI Optimization"]
    },
    {
      icon: <Share2 className="w-9 h-9 text-primary-glow" />,
      title: "Social Media Optimization (SMO)",
      description: "Building and nurturing your brand's presence on social media through engaging content, community management, and strategic growth.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      benefits: ["Profile Optimization", "Content Creation", "Community Engagement", "Social Listening"]
    },
    {
      icon: <Mail className="w-9 h-9 text-primary-glow" />,
      title: "Email Marketing Automation",
      description: "Developing personalized email campaigns and automated workflows to nurture leads, drive sales, and build customer loyalty.",
      gradient: "from-green-500/20 to-emerald-500/20",
      benefits: ["List Segmentation", "Automated Workflows", "Engaging Newsletters", "Conversion Tracking"]
    },
    {
      icon: <BarChart className="w-9 h-9 text-primary-glow" />,
      title: "Analytics & Reporting",
      description: "Comprehensive tracking, analysis, and reporting across all channels to provide actionable insights and measure performance.",
      gradient: "from-red-500/20 to-rose-500/20",
      benefits: ["Cross-Channel Dashboards", "Performance Tracking", "ROI Analysis", "Actionable Insights"]
    },
    {
      icon: <ShieldCheck className="w-9 h-9 text-primary-glow" />,
      title: "Reputation & Brand Management",
      description: "Proactive strategies to monitor and enhance your brand's online reputation, fostering trust and positive perception.",
      gradient: "from-teal-500/20 to-blue-500/20",
      benefits: ["Online Monitoring", "Review Management", "Crisis Management", "Brand Messaging"]
    }
  ];

  const digital360ProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Holistic Digital Audit",
      description: "A comprehensive review of your current digital footprint, identifying strengths, weaknesses, and opportunities across all channels.",
      icon: <Globe className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Integrated Strategy Development",
      description: "Crafting a unified, multi-channel digital marketing strategy tailored to your business goals and market landscape.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Cross-Channel Implementation",
      description: "Executing campaigns across SEO, PPC, SMO, Email, and Content, ensuring cohesive messaging and branding.",
      icon: <Blend className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Unified Monitoring & Optimization",
      description: "Continuous tracking of all digital marketing activities, optimizing campaigns for peak performance and synergy.",
      icon: <Settings className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Consolidated Reporting & Analysis",
      description: "Providing a single, comprehensive view of performance across all channels, with actionable insights and ROI analysis.",
      icon: <BarChart className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Strategic Refinement & Growth",
      description: "Iteratively refining the integrated strategy based on performance data to ensure continuous growth and adaptation to market changes.",
      icon: <TrendingUp className="w-8 h-8" />
    }
  ];

  const digital360Differentiators: DifferentiatorData[] = [
    {
      icon: <Blend className="w-8 h-8 text-primary-glow" />,
      title: "Seamless Integration",
      description: "Our core strength lies in unifying all your digital marketing efforts into a single, cohesive, and powerful strategy."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary-glow" />,
      title: "Holistic Vision",
      description: "We see the complete digital ecosystem, ensuring every channel works together to amplify your brand's message and reach."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Customer Journey Mapping",
      description: "We design strategies that engage your audience at every touchpoint of their buying journey, from awareness to advocacy."
    },
    {
      icon: <BarChart className="w-8 h-8 text-primary-glow" />,
      title: "Unified Analytics",
      description: "Gain unparalleled clarity with consolidated reporting that provides a complete picture of your digital performance and ROI."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary-glow" />,
      title: "Strategic Adaptability",
      description: "Our strategies are agile, continuously evolving with market trends and algorithm updates to maintain your competitive edge."
    },
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Dedicated Multi-Channel Team",
      description: "Benefit from a dedicated team of specialists in SEO, PPC, SMO, and Content, all working synergistically towards your goals."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>360 Digital Marketing Services - Godsy</title>
        <meta name="description" content="Godsy offers comprehensive 360 Digital Marketing services integrating SEO, PPC, SMO, Email, and Content Marketing for a holistic approach to online growth and brand building." />
        <link rel="canonical" href="https://yourwebsite.com/services/digital-marketing/360-digital-marketing" />
        <meta property="og:title" content="360 Digital Marketing Services - Godsy" />
        <meta property="og:description" content="Integrated SEO, PPC, SMO, Email, Content Marketing for holistic online growth. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/digital-marketing/360-digital-marketing" />
        <meta property="og:image" content="https://yourwebsite.com/images/360-digital-marketing-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>360 Digital Marketing Services - Godsy</title>
        <meta name="description" content="Godsy offers comprehensive 360 Digital Marketing services integrating SEO, PPC, SMO, Email, and Content Marketing for a holistic approach to online growth and brand building." />
        <link rel="canonical" href="https://yourwebsite.com/services/digital-marketing/360-digital-marketing" />
        <meta property="og:title" content="360 Digital Marketing Services - Godsy" />
        <meta property="og:description" content="Integrated SEO, PPC, SMO, Email, Content Marketing for holistic online growth. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/digital-marketing/360-digital-marketing" />
        <meta property="og:image" content="https://yourwebsite.com/images/360-digital-marketing-social.jpg" />
      </Helmet> */}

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
        <div className="absolute top-[35%] right-[20%] w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/5 rounded-full animate-float animation-delay-500 blur-xl opacity-50"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <Globe className="w-5 h-5 mr-2 animate-bounce" />
            Holistic Growth, Integrated Solutions
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Comprehensive <span className="text-gradient-gold animate-glow-pulse-text">360 Digital Marketing</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Unify your online strategy with Godsy's 360 Digital Marketing. We seamlessly integrate all channels to maximize your brand's reach, engagement, and conversions.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Rocket className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Get Your Integrated Strategy
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/digital-marketing">
                <Megaphone className="mr-2 w-5 h-5" />
                Explore Digital Marketing
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to 360 Digital Marketing Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            The Unified Approach to Digital Growth
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Achieving Synergy with <span className="text-gradient-rainbow">360 Digital Marketing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            In today's complex digital world, isolated marketing efforts often fall short. 360 Digital Marketing is a holistic strategy that integrates all your online channels—from search and social to email and content—into a single, powerful, and cohesive campaign.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we craft comprehensive strategies that ensure consistent brand messaging, optimized customer journeys, and maximized ROI across your entire digital ecosystem, driving unparalleled growth for your business.
          </p>
        </div>
      </section>

      {/* Our Core 360 Digital Marketing Components */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Blend className="w-5 h-5 mr-2 animate-spin-slow" />
              Integrated Service Pillars
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Key Components of Our <span className="text-gradient-rainbow">360 Strategy</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our holistic approach covers every essential aspect of digital marketing, seamlessly connecting each channel for maximum impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {digital360Services.map((service, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up"
                    style={{animationDelay: `${0.1 * index}s`}}>
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bg-pulse`}></div>
                <CardContent className="p-8 text-center relative z-10 flex flex-col h-full">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon" style={{animationDelay: `${index * 0.05}s`}}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gradient-gold">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-4">{service.description}</p>
                  <div className="mt-auto pt-4 border-t border-primary/10 text-left">
                    <p className="text-primary-glow text-sm font-semibold mb-2">Includes:</p>
                    <ul className="list-none space-y-2 text-muted-foreground text-xs">
                      {service.benefits.map((benefit, bIndex) => (
                        <li key={bIndex} className="flex items-center">
                          
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our 360 Digital Marketing Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Holistic Growth
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">Integrated Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a robust, data-driven, and client-centric process to craft and execute a seamless 360 digital marketing strategy for your brand.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {digital360ProcessSteps.map((step, index) => (
              <div key={step.number} className={`flex items-center ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'} relative scroll-animate animate-fade-in-up`} style={{animationDelay: `${0.15 * index}s`}}>
                {/* Left side for even, Right side for odd (large screens) */}
                <div className={`w-full lg:w-1/2 p-4 ${index % 2 === 0 ? 'lg:pr-16 text-center lg:text-right' : 'lg:pl-16 text-center lg:text-left'}`}>
                  <Card className="bg-gradient-card glass-strong border-primary/20 shadow-project hover-lift card-interactive group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
                    <CardContent className="p-8 relative z-10">
                      <div className={`flex items-center justify-center mb-4 ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                         <div className="bg-gradient-to-r from-primary-glow to-primary p-3 rounded-full mr-4 shadow-gold group-hover:scale-110 transition-transform duration-300 animate-float-icon">
                          {step.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-gradient-gold group-hover:text-primary-glow transition-colors duration-300">{step.title}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Central dot for timeline */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden lg:block">
                  <div className="w-12 h-12 bg-primary-glow border-4 border-background rounded-full flex items-center justify-center text-background text-lg font-bold shadow-gold animate-pulse-slow-border">
                    {step.number}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Godsy for 360 Digital Marketing */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Sparkles className="w-5 h-5 mr-2 animate-spin" />
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Integrated Marketing Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our expertise in weaving together diverse digital channels ensures your brand communicates consistently and powerfully, achieving maximum impact and ROI.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {digital360Differentiators.map((differentiator, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up"
                    style={{animationDelay: `${0.1 * index}s`}}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon" style={{animationDelay: `${index * 0.05}s`}}>
                    {differentiator.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gradient-gold">{differentiator.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{differentiator.description}</p>
                </CardContent>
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
        <div className="absolute top-[10%] right-[20%] w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-500/5 rounded-full animate-float blur-xl opacity-50 animation-delay-500"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8 scroll-animate animate-fade-in-up">
            <Rocket className="w-24 h-24 text-primary-glow mx-auto animate-float-icon shadow-gold drop-shadow-lg" />
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ready for a Truly <span className="text-gradient-rainbow">Integrated Digital Strategy?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Stop managing disjointed campaigns. Let's unify your digital efforts and drive exponential growth. Contact us for a comprehensive consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free 360 Digital Marketing Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services/digital-marketing" aria-label="Explore All Digital Marketing Services">
                <Megaphone className="mr-3 w-5 h-5" />
                <span className="font-medium">More Digital Services</span>
              </a>
            </Button>
          </div>

          {/* Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 scroll-animate animate-fade-in-up" style={{animationDelay: '0.9s'}}>
            <a href="mailto:techgodsy@gmail.com" aria-label="Email techgodsy@gmail.com" className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Mail className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">techgodsy@gmail.com</span>
            </a>
            <a href="tel:+918093237123" aria-label="Call +91 80932 37123" className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic text-lg"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Phone className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-semibold">+91 80932 37123</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Digital360Marketing;