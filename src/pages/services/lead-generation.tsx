// src/pages/services/lead-generation.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users, // Main icon for leads, audience
  Target, // For targeting, strategy
  Megaphone, // For campaigns, outreach
  BarChart, // For analytics, conversion
  Lightbulb, // For strategy, insights
  DollarSign, // For ROI, revenue
  Rocket, // For growth, launch
  ShieldCheck, // For quality leads, protection
  Award, // For expertise, recognition
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp, // For sustained growth
  Search, // For organic lead generation
  Send, // For outreach, email campaigns
  Globe, // For market research, broader reach
  ClipboardCheck, // For qualification, verification
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface LeadGenServiceData {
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

// --- Lead Generation Page Component ---
const LeadGeneration = () => {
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
  const leadGenServices: LeadGenServiceData[] = [
    {
      icon: <Search className="w-9 h-9 text-primary-glow" />,
      title: "Organic Lead Generation",
      description: "Attracting high-quality leads naturally through SEO-optimized content, strategic inbound marketing, and valuable resources.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["SEO Content Strategy", "Blog & Article Creation", "Website Optimization", "Thought Leadership"]
    },
    {
      icon: <Megaphone className="w-9 h-9 text-primary-glow" />,
      title: "Paid Lead Generation Campaigns",
      description: "Driving immediate, targeted leads through optimized PPC campaigns on Google, social media, and other advertising networks.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Google Ads for Leads", "Social Media Lead Ads", "Landing Page Optimization", "Conversion Tracking"]
    },
    {
      icon: <Send className="w-9 h-9 text-primary-glow" />,
      title: "Email & Nurturing Campaigns",
      description: "Building engaged subscriber lists and nurturing leads through personalized email sequences that guide them towards conversion.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["Email List Building", "Lead Nurturing Automation", "Personalized Content", "Engagement Segmentation"]
    },
    {
      icon: <Users className="w-9 h-9 text-primary-glow" />,
      title: "Social Media Lead Strategies",
      description: "Leveraging social platforms to identify, engage, and convert potential leads through organic and paid social tactics.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["LinkedIn Lead Generation", "Facebook Lead Ads", "Community Engagement", "Influencer Partnerships"]
    },
    {
      icon: <Globe className="w-9 h-9 text-primary-glow" />,
      title: "Content & Webinar Lead Magnets",
      description: "Creating high-value content (eBooks, whitepapers, webinars) that attracts and captures interested prospects.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["EBook/Whitepaper Creation", "Webinar Promotion", "Resource Libraries", "Gated Content Forms"]
    },
    {
      icon: <BarChart className="w-9 h-9 text-primary-glow" />,
      title: "Lead Scoring & CRM Integration",
      description: "Implementing lead scoring models to prioritize prospects and integrating with CRM systems for efficient management and follow-up.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Lead Scoring Setup", "CRM Integration (Salesforce, HubSpot)", "Sales Funnel Optimization", "Reporting & Dashboards"]
    }
  ];

  const leadGenProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Audience & Goal Definition",
      description: "Identifying your ideal customer profile, understanding their pain points, and setting clear, measurable lead generation objectives.",
      icon: <Target className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Channel Strategy & Selection",
      description: "Developing a multi-channel strategy, selecting the most effective platforms and tactics to reach your target audience.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Campaign Development",
      description: "Creating compelling ad creatives, landing pages, content assets, and setting up tracking mechanisms.",
      icon: <Megaphone className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Launch & Monitoring",
      description: "Launching campaigns and continuously monitoring performance, A/B testing elements for optimal lead capture.",
      icon: <Rocket className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Lead Qualification & Nurturing",
      description: "Implementing processes for lead scoring, qualification, and automated nurturing to move prospects down the funnel.",
      icon: <ClipboardCheck className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Analysis, Optimization & Scaling",
      description: "Analyzing lead quality, conversion rates, ROI, and continually optimizing strategies for sustained growth and scale.",
      icon: <BarChart className="w-8 h-8" />
    }
  ];

  const leadGenDifferentiators: DifferentiatorData[] = [
    {
      icon: <Target className="w-8 h-8 text-primary-glow" />,
      title: "Precision Targeting",
      description: "We hone in on your ideal customer, ensuring your campaigns reach prospects most likely to convert, minimizing wasted spend."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "High-Quality Leads",
      description: "Our focus is on delivering qualified leads, not just volume, connecting you with prospects genuinely interested in your offerings."
    },
    {
      icon: <DollarSign className="w-8 h-8 text-primary-glow" />,
      title: "ROI-Driven Strategies",
      description: "Every lead generation effort is designed with a clear focus on maximizing your return on investment and driving measurable revenue."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-glow" />,
      title: "Full-Funnel Optimization",
      description: "We optimize the entire lead journey, from initial capture to qualification and nurturing, ensuring a seamless path to conversion."
    },
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Multi-Channel Expertise",
      description: "Leveraging diverse channels—SEO, PPC, social, email, content—for a comprehensive and integrated lead generation ecosystem."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-primary-glow" />,
      title: "Data-Powered Insights",
      description: "Utilizing advanced analytics and A/B testing to continually refine campaigns, improve performance, and uncover new opportunities."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>Lead Generation Services - Godsy</title>
        <meta name="description" content="Godsy offers expert Lead Generation services including organic, paid, email, and social media strategies to drive high-quality prospects and boost your sales pipeline." />
        <link rel="canonical" href="https://yourwebsite.com/services/lead-generation" />
        <meta property="og:title" content="Lead Generation Services - Godsy" />
        <meta property="og:description" content="Organic, paid, email, social media strategies. High-quality prospects, boost sales pipeline. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/lead-generation" />
        <meta property="og:image" content="https://yourwebsite.com/images/lead-gen-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>Lead Generation Services - Godsy</title>
        <meta name="description" content="Godsy offers expert Lead Generation services including organic, paid, email, and social media strategies to drive high-quality prospects and boost your sales pipeline." />
        <link rel="canonical" href="https://yourwebsite.com/services/lead-generation" />
        <meta property="og:title" content="Lead Generation Services - Godsy" />
        <meta property="og:description" content="Organic, paid, email, social media strategies. High-quality prospects, boost sales pipeline. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/lead-generation" />
        <meta property="og:image" content="https://yourwebsite.com/images/lead-gen-social.jpg" />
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
            <Users className="w-5 h-5 mr-2 animate-bounce" />
            Connect with Your Next Customer
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Strategic <span className="text-gradient-gold animate-glow-pulse-text">Lead Generation</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Fuel your sales pipeline and accelerate business growth with Godsy's targeted lead generation strategies. We deliver qualified prospects ready to convert.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Target className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Get Qualified Leads
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services/digital-marketing">
                <Megaphone className="mr-2 w-5 h-5" />
                Explore Digital Marketing
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to Lead Generation Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Filling Your Pipeline with Potential
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            The Engine for Your <span className="text-gradient-rainbow">Business Growth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Lead generation is the lifeline of any growing business. It's the process of identifying and attracting potential customers who have shown interest in your products or services, converting them into qualified leads for your sales team.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we craft intelligent, multi-channel lead generation strategies that cut through the noise. We focus on delivering not just any leads, but high-quality, pre-qualified prospects that are genuinely interested, maximizing your conversion rates and accelerating your revenue growth.
          </p>
        </div>
      </section>

      {/* Our Core Lead Generation Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Megaphone className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Lead Generation Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">Lead Generation Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From organic strategies to highly targeted paid campaigns, we cover all avenues to deliver a steady stream of qualified leads to your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {leadGenServices.map((service, index) => (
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

      {/* Our Lead Generation Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Growth
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">Lead Generation Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a rigorous, data-driven, and multi-channel approach to identify, attract, and convert high-quality leads for your business.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {leadGenProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for Lead Generation */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Premier Lead Generation Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of precision targeting, high-quality lead delivery, and ROI-focused strategies ensures your sales pipeline is consistently full.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {leadGenDifferentiators.map((differentiator, index) => (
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
            Ready to Accelerate Your <span className="text-gradient-rainbow">Sales Pipeline?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Stop chasing leads and start converting them. Contact us today for a free consultation and a tailored lead generation strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free Lead Generation Consultation from Godsy">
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

export default LeadGeneration;