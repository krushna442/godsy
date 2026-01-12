// src/pages/services/digital-marketing/ppc.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DollarSign, // For PPC, Cost, ROI
  Target, // For targeting audiences
  Megaphone, // For campaigns, ads
  BarChart, // For analytics, performance
  Lightbulb, // For strategy, insights
  Monitor, // For ad display, platforms
  Users, // For audience
  Rocket, // For launch, growth
  ShieldCheck, // For brand safety
  LineChart, // For growth trends
  CheckCircle, // For features/benefits
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Settings, // For optimization
  Gauge, // For performance/speed
  Award, // For certified expertise
  Coins, // Alternative for cost
  RotateCw, // For continuous optimization
  BellRing, // For notifications/alerts
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface PpcServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  benefits: string[]; // Key benefits for each service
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

// --- PPC Page Component ---
const PPC = () => {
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
  const ppcServices: PpcServiceData[] = [
    {
      icon: <Monitor className="w-9 h-9 text-primary-glow" />,
      title: "Google Ads Management",
      description: "Maximizing your reach on Google Search, Display Network, Shopping, and YouTube with precision-targeted campaigns.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      benefits: ["Keyword Research & Bidding", "Ad Copywriting", "Landing Page Optimization", "Conversion Tracking"]
    },
    {
      icon: <Users className="w-9 h-9 text-primary-glow" />,
      title: "Social Media Advertising",
      description: "Driving engagement and conversions across Meta (Facebook, Instagram), LinkedIn, and other social platforms.",
      gradient: "from-purple-500/20 to-pink-500/20",
      benefits: ["Audience Targeting", "Creative Ad Development", "Platform Specific Strategies", "A/B Testing"]
    },
    {
      icon: <RotateCw className="w-9 h-9 text-primary-glow" />,
      title: "Retargeting / Remarketing Campaigns",
      description: "Re-engaging visitors who have previously interacted with your website or ads, guiding them back to conversion.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      benefits: ["Custom Audience Segmentation", "Dynamic Ads", "Sequenced Messaging", "Increased Conversion Rates"]
    },
    
    {
      icon: <BellRing className="w-9 h-9 text-primary-glow" />,
      title: "Performance Max & Discovery Ads",
      description: "Leveraging Google's advanced campaign types to find converting customers across all Google channels.",
      gradient: "from-red-500/20 to-rose-500/20",
      benefits: ["AI-Driven Optimization", "Maximized Conversions", "Broad Reach", "New Audience Discovery"]
    },
    {
      icon: <Coins className="w-9 h-9 text-primary-glow" />,
      title: "PPC Audit & Strategy Development",
      description: "A deep analysis of your current PPC efforts to identify inefficiencies and craft a data-driven strategy for success.",
      gradient: "from-teal-500/20 to-blue-500/20",
      benefits: ["Account Structure Review", "Budget Optimization", "Competitor Analysis", "Actionable Recommendations"]
    }
  ];

  const ppcProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Goal Setting & Market Research",
      description: "Defining clear campaign objectives, target audience, and conducting in-depth keyword and competitor analysis.",
      icon: <Target className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Strategy & Budget Planning",
      description: "Crafting a bespoke PPC strategy, allocating budget effectively across platforms and campaign types.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Campaign Setup & Ad Creation",
      description: "Setting up campaigns, ad groups, developing compelling ad copy, visuals, and optimizing landing pages.",
      icon: <Megaphone className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Monitoring & Optimization",
      description: "Continuous tracking of performance, A/B testing, bid adjustments, and negative keyword management for maximum ROI.",
      icon: <Settings className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Performance Analysis & Reporting",
      description: "Providing transparent, detailed reports with key metrics, insights, and recommendations for future campaigns.",
      icon: <BarChart className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Refinement & Scaling",
      description: "Iteratively refining strategies based on performance data to scale successful campaigns and explore new opportunities.",
      icon: <LineChart className="w-8 h-8" />
    }
  ];

  const ppcDifferentiators: DifferentiatorData[] = [
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Certified PPC Experts",
      description: "Our team consists of certified professionals with deep expertise across all major advertising platforms."
    },
    {
      icon: <Gauge className="w-8 h-8 text-primary-glow" />,
      title: "ROI-Focused Optimization",
      description: "Every campaign is managed with a relentless focus on maximizing your return on ad spend (ROAS) and profitability."
    },
    {
      icon: <BarChart className="w-8 h-8 text-primary-glow" />,
      title: "Data-Driven Decisions",
      description: "We utilize advanced analytics and tools to make informed decisions, ensuring your budget is spent effectively."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "Transparent Reporting",
      description: "Receive clear, understandable reports detailing campaign performance, spending, and the impact on your business goals."
    },
    {
      icon: <Target className="w-8 h-8 text-primary-glow" />,
      title: "Hyper-Targeted Campaigns",
      description: "Precision audience targeting and segmentation ensure your ads reach the right people at the right time."
    },
    {
      icon: <Monitor className="w-8 h-8 text-primary-glow" />,
      title: "Cross-Platform Expertise",
      description: "Seamlessly integrate campaigns across Google Ads, social media, and other platforms for a unified strategy."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>PPC Services - Maximize ROI with Godsy</title>
        <meta name="description" content="Godsy offers expert PPC services including Google Ads, Social Media Advertising, Retargeting, and E-commerce PPC to drive immediate traffic and conversions." />
        <link rel="canonical" href="https://yourwebsite.com/services/digital-marketing/ppc" />
        <meta property="og:title" content="PPC Services - Maximize ROI with Godsy" />
        <meta property="og:description" content="Google Ads, Social Media Ads, Retargeting. Drive immediate traffic and conversions. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/digital-marketing/ppc" />
        <meta property="og:image" content="https://yourwebsite.com/images/ppc-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>PPC Services - Maximize ROI with Godsy</title>
        <meta name="description" content="Godsy offers expert PPC services including Google Ads, Social Media Advertising, Retargeting, and E-commerce PPC to drive immediate traffic and conversions." />
        <link rel="canonical" href="https://yourwebsite.com/services/digital-marketing/ppc" />
        <meta property="og:title" content="PPC Services - Maximize ROI with Godsy" />
        <meta property="og:description" content="Google Ads, Social Media Ads, Retargeting. Drive immediate traffic and conversions. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/digital-marketing/ppc" />
        <meta property="og:image" content="https://yourwebsite.com/images/ppc-social.jpg" />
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
        <div className="absolute top-[35%] right-[20%] w-20 h-20 bg-gradient-to-br from-red-500/20 to-pink-500/5 rounded-full animate-float animation-delay-500 blur-xl opacity-50"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <DollarSign className="w-5 h-5 mr-2 animate-bounce" />
            Instant Traffic, Measurable Results
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            High-Impact <span className="text-gradient-gold animate-glow-pulse-text">PPC Management</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Drive immediate, targeted traffic to your website and achieve rapid ROI with Godsy's expertly managed Paid Per Click advertising campaigns.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Rocket className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Launch Your PPC Campaign
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/digital-marketing">
                <BarChart className="mr-2 w-5 h-5" />
                Explore Digital Marketing
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to PPC Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Immediate Visibility, Targeted Impact
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Unlocking Growth with <span className="text-gradient-rainbow">Paid Advertising</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Paid Per Click (PPC) advertising offers an unparalleled opportunity to place your business directly in front of your target audience at the precise moment they are looking for your products or services. It’s about more than just clicks; it's about connecting with intent.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we craft intelligent, data-driven PPC campaigns that maximize your budget, minimize waste, and deliver highly qualified leads and sales, ensuring a powerful return on your investment.
          </p>
        </div>
      </section>

      {/* Our Core PPC Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Megaphone className="w-5 h-5 mr-2 animate-spin-slow" />
              Our PPC Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">PPC Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From strategic planning to continuous optimization, our full suite of PPC services is designed to elevate your online advertising performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ppcServices.map((service, index) => (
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
                    <p className="text-primary-glow text-sm font-semibold mb-2">Key Benefits:</p>
                    <ul className="list-none space-y-2 text-muted-foreground text-xs">
                      {service.benefits.map((benefit, bIndex) => (
                        <li key={bIndex} className="flex items-center">
                          <CheckCircle className="w-3 h-3 text-primary-glow mr-2 flex-shrink-0 animate-pulse-horizontal" />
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

      {/* Our PPC Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Success
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">PPC Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a rigorous, data-driven process to ensure your PPC campaigns are optimized for maximum performance and ROI from day one.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {ppcProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for PPC */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
             
              Our Competitive Edge
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Preferred PPC Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of expertise, data-driven approach, and commitment to ROI ensures your advertising budget works harder and smarter.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {ppcDifferentiators.map((differentiator, index) => (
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
            Ready to Accelerate Your <span className="text-gradient-rainbow">Digital Advertising?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Stop guessing and start performing. Contact us today for a free PPC consultation and see your ad spend turn into real growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free PPC Consultation from Godsy">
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

export default PPC;