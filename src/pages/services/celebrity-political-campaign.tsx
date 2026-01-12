// src/pages/services/celebrity-political-campaign.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Megaphone, // Main icon for campaigns, communication
  Users, // For public, audience, voter base
  Target, // For strategic targeting
  Share2, // For social reach, outreach
  BarChart, // For analytics, sentiment analysis
  Lightbulb, // For strategy, innovative ideas
  Star, // For celebrity, public image
  Flag, // For political campaign, leadership
  Award, // For recognition, successful campaigns
  ShieldCheck, // For reputation management, crisis
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp, // For momentum, growth
  Globe, // For wide reach
  Briefcase, // For professional management
  FileText, // For content, messaging
  Activity, // For engagement, event management
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface CampaignServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  features: string[]; // Key aspects/features for each service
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

// --- Celebrity & Political Campaign Management Page Component ---
const CelebrityPoliticalCampaign = () => {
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
  const campaignServices: CampaignServiceData[] = [
    {
      icon: <Star className="w-9 h-9 text-primary-glow" />,
      title: "Public Image & Brand Building",
      description: "Crafting a compelling public image and personal brand strategy for celebrities and political figures.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Brand Story Development", "Personal Branding", "Public Relations Strategy", "Media Training"]
    },
    {
      icon: <Megaphone className="w-9 h-9 text-primary-glow" />,
      title: "Strategic Communications",
      description: "Developing powerful messaging, speechwriting, and communication plans to effectively reach and influence target audiences.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Messaging Development", "Speech Writing", "Media Outreach", "Press Conference Management"]
    },
    {
      icon: <Share2 className="w-9 h-9 text-primary-glow" />,
      title: "Digital & Social Media Management",
      description: "Comprehensive management of online presence, content creation, and engagement across all digital platforms.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["Social Media Strategy", "Content & Graphics Creation", "Online Engagement", "Digital Ad Campaigns"]
    },
    {
      icon: <Users className="w-9 h-9 text-primary-glow" />,
      title: "Audience & Voter Engagement",
      description: "Strategies to connect with, mobilize, and expand your base through grassroots efforts, events, and community building.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["Voter Outreach", "Community Building", "Event Management", "Volunteer Coordination"]
    },
    {
      icon: <ShieldCheck className="w-9 h-9 text-primary-glow" />,
      title: "Reputation & Crisis Management",
      description: "Proactive monitoring and rapid response strategies to protect your image and navigate challenging public situations.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["Sentiment Monitoring", "Crisis Communication Plan", "Damage Control", "Online Reputation Management"]
    },
    {
      icon: <BarChart className="w-9 h-9 text-primary-glow" />,
      title: "Data Analytics & Polling",
      description: "Leveraging data science, polling, and sentiment analysis to inform strategy, track progress, and predict outcomes.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Data-Driven Insights", "Opinion Polling", "Sentiment Analysis", "Campaign Performance Tracking"]
    }
  ];

  const campaignProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Deep Dive Research & Strategy",
      description: "Comprehensive analysis of goals, target audience, competitive landscape, and developing a tailored campaign strategy.",
      icon: <Target className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Narrative & Messaging Development",
      description: "Crafting compelling stories, key messages, and communication frameworks that resonate deeply with your audience.",
      icon: <FileText className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Multi-Channel Campaign Execution",
      description: "Implementing strategies across digital media, public relations, grassroots, and event management.",
      icon: <Megaphone className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Monitoring & Rapid Response",
      description: "Continuous tracking of public sentiment, media coverage, and online conversations, with agile response protocols.",
      icon: <Activity className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Performance Analysis & Adjustment",
      description: "Regular analysis of campaign data, identifying areas for improvement, and dynamically adjusting strategies for impact.",
      icon: <BarChart className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Post-Campaign Review & Future Planning",
      description: "Comprehensive review of campaign outcomes, lessons learned, and strategic advice for future endeavors.",
      icon: <Award className="w-8 h-8" />
    }
  ];

  const campaignDifferentiators: DifferentiatorData[] = [
    {
      icon: <Lightbulb className="w-8 h-8 text-primary-glow" />,
      title: "Innovative & Data-Driven Strategy",
      description: "Combining creative communication with deep data analytics to craft campaigns that truly stand out and convert."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "Proactive Reputation Management",
      description: "Expert crisis preparedness and rapid response ensures your public image is protected and enhanced, even in challenging times."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Authentic Audience Engagement",
      description: "Strategies focused on building genuine connections and mobilizing a loyal base, translating engagement into real-world impact."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary-glow" />,
      title: "Multi-Platform Expertise",
      description: "Proficiency across traditional media, digital platforms, and grassroots outreach for a comprehensive campaign footprint."
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary-glow" />,
      title: "Experienced & Dedicated Team",
      description: "A seasoned team of political strategists, PR experts, and digital marketers committed to your campaign's success."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-glow" />,
      title: "Measurable Impact & ROI",
      description: "Clear metrics and reporting to track campaign performance, demonstrating tangible results and return on investment."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>Celebrity & Political Campaign Management - Godsy</title>
        <meta name="description" content="Godsy offers expert Celebrity & Political Campaign Management, including image building, strategic communications, digital outreach, and crisis management for impactful public presence." />
        <link rel="canonical" href="https://yourwebsite.com/services/celebrity-political-campaign" />
        <meta property="og:title" content="Celebrity & Political Campaign Management - Godsy" />
        <meta property="og:description" content="Image building, strategic communications, digital outreach, crisis management. Impactful public presence. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/celebrity-political-campaign" />
        <meta property="og:image" content="https://yourwebsite.com/images/campaign-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>Celebrity & Political Campaign Management - Godsy</title>
        <meta name="description" content="Godsy offers expert Celebrity & Political Campaign Management, including image building, strategic communications, digital outreach, and crisis management for impactful public presence." />
        <link rel="canonical" href="https://yourwebsite.com/services/celebrity-political-campaign" />
        <meta property="og:title" content="Celebrity & Political Campaign Management - Godsy" />
        <meta property="og:description" content="Image building, strategic communications, digital outreach, crisis management. Impactful public presence. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/celebrity-political-campaign" />
        <meta property="og:image" content="https://yourwebsite.com/images/campaign-social.jpg" />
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
        <div className="absolute top-[35%] right-[20%] w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/5 rounded-full animate-float animation-delay-500 blur-xl opacity-50"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <Megaphone className="w-5 h-5 mr-2 animate-bounce" />
            Shape Perceptions, Win Campaigns
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Impactful <span className="text-gradient-gold animate-glow-pulse-text">Campaign Management</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Godsy specializes in strategic campaign management for celebrities and political figures. We build powerful narratives, amplify voices, and drive successful outcomes.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Target className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Discuss Your Campaign
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services">
                <Briefcase className="mr-2 w-5 h-5" />
                Explore All Services
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to Campaign Management Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Strategic Influence, Unforgettable Impact
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Mastering the Art of <span className="text-gradient-rainbow">Public Presence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            For celebrities and political figures, managing public perception and running successful campaigns requires a delicate balance of strategy, communication, and adaptability. Every interaction, every message, and every appearance contributes to the overarching narrative.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we offer specialized campaign management that combines deep strategic insight with cutting-edge digital tactics. We empower our clients to build a strong, authentic public image, navigate media landscapes, and connect effectively with their audience to achieve their goals, whether it's electoral success or brand enhancement.
          </p>
        </div>
      </section>

      {/* Our Core Campaign Management Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Flag className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">Campaign Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our full suite of campaign management services covers every aspect, from image building and strategic messaging to digital outreach and crisis navigation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {campaignServices.map((service, index) => (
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
                    <p className="text-primary-glow text-sm font-semibold mb-2">Key Areas:</p>
                    <ul className="list-none space-y-2 text-muted-foreground text-xs">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center">
                          
                          <span>{feature}</span>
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

      {/* Our Campaign Management Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Briefcase className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Success
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">Campaign Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a meticulous, data-driven, and client-centric process to craft and execute impactful campaigns that resonate and achieve desired outcomes.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {campaignProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for Campaign Management */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Star className="w-5 h-5 mr-2 animate-spin" />
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Strategic Campaign Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of strategic foresight, innovative communication, and data-driven execution ensures your campaign achieves its highest potential.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {campaignDifferentiators.map((differentiator, index) => (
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
            
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ready to Elevate Your <span className="text-gradient-rainbow">Public Impact?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Shape your narrative, connect with your audience, and achieve your campaign goals. Contact us today for a confidential consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free Campaign Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services" aria-label="Explore All Campaign & Strategy Services">
                <Briefcase className="mr-3 w-5 h-5" />
                <span className="font-medium">Explore All Services</span>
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

export default CelebrityPoliticalCampaign;