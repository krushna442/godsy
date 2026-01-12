// src/pages/services/legal-solution.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Scale, // Main icon for legal, justice
  Gavel, // For legal proceedings, expertise
  ShieldCheck, // For compliance, protection
  FileText, // For documentation, contracts
  BookOpen, // For advisory, research
  Building, // For corporate law
  Handshake, // For agreements, partnerships
  Users, // For consultation, client focus
  Lock, // For confidentiality, data protection
  Award, // For recognition, successful outcomes
  Lightbulb, // For strategy, insights
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  ClipboardCheck, // For verification, due diligence
  Settings, // For legal operations, system setup
  Briefcase, // For professional services
  Search, // For research, investigation
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface LegalServiceData {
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

// --- Legal Solutions Page Component ---
const LegalSolution = () => {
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
  const legalServices: LegalServiceData[] = [
    {
      icon: <Briefcase className="w-9 h-9 text-primary-glow" />,
      title: "Corporate Legal Advisory",
      description: "Comprehensive legal guidance for businesses on formation, compliance, governance, and transactional matters.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Company Formation", "Corporate Governance", "Mergers & Acquisitions", "Regulatory Compliance"]
    },
    {
      icon: <FileText className="w-9 h-9 text-primary-glow" />,
      title: "Contract Drafting & Review",
      description: "Expert drafting, review, and negotiation of various contracts to protect your interests and ensure clarity.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Service Agreements", "Partnership Deeds", "NDA's", "Terms & Conditions"]
    },
    {
      icon: <ShieldCheck className="w-9 h-9 text-primary-glow" />,
      title: "Intellectual Property (IP) Services",
      description: "Protecting your innovations, brands, and creative works through robust intellectual property strategies.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["Trademark Registration", "Copyright Protection", "IP Due Diligence", "IP Litigation Support"]
    },
    {
      icon: <Handshake className="w-9 h-9 text-primary-glow" />,
      title: "Dispute Resolution & Litigation Support",
      description: "Providing strategic advice and support for resolving commercial disputes, including arbitration and mediation.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["Arbitration & Mediation", "Pre-Litigation Advisory", "Contractual Disputes", "Negotiation Support"]
    },
    {
      icon: <Lock className="w-9 h-9 text-primary-glow" />,
      title: "Data Privacy & Cybersecurity Law",
      description: "Ensuring your business complies with data protection regulations and fortifying your defenses against cyber threats.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["GDPR & CCPA Compliance", "Privacy Policies", "Data Breach Response", "Cybersecurity Audits"]
    },
    {
      icon: <BookOpen className="w-9 h-9 text-primary-glow" />,
      title: "Startup & Venture Capital Advisory",
      description: "Tailored legal support for startups, including fundraising, investor relations, and scaling operations.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Seed Funding Agreements", "ESOP Structuring", "Investor Term Sheets", "Legal Due Diligence"]
    }
  ];

  const legalProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Initial Consultation & Assessment",
      description: "Understanding your legal needs, specific challenges, and conducting a preliminary assessment of your situation.",
      icon: <Users className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Strategic Advisory & Planning",
      description: "Developing a tailored legal strategy, outlining potential risks, and advising on the best course of action.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Documentation & Execution",
      description: "Drafting, reviewing, and executing all necessary legal documents, ensuring precision and compliance.",
      icon: <FileText className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Compliance & Due Diligence",
      description: "Ensuring adherence to all relevant laws and regulations, conducting thorough due diligence where required.",
      icon: <ClipboardCheck className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Representation & Resolution",
      description: "Representing your interests in negotiations, disputes, or regulatory proceedings to achieve favorable outcomes.",
      icon: <Gavel className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Ongoing Support & Review",
      description: "Providing continuous legal support, updates on regulatory changes, and periodic review of your legal framework.",
      icon: <Settings className="w-8 h-8" />
    }
  ];

  const legalDifferentiators: DifferentiatorData[] = [
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Expert & Experienced Counsel",
      description: "Our team comprises seasoned legal professionals with deep expertise across various domains of law, ensuring top-tier advice."
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary-glow" />,
      title: "Business-Centric Approach",
      description: "We provide practical, business-oriented legal solutions that align with your strategic goals, not just legal theory."
    },
    {
      icon: <Lock className="w-8 h-8 text-primary-glow" />,
      title: "Strict Confidentiality",
      description: "Your sensitive information and matters are handled with the utmost discretion and confidentiality at all times."
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-primary-glow" />,
      title: "Clear & Timely Communication",
      description: "We ensure you are always informed with transparent, easy-to-understand communication and prompt responses to your queries."
    },
    {
      icon: <Search className="w-8 h-8 text-primary-glow" />,
      title: "Proactive Risk Management",
      description: "Identifying potential legal risks before they escalate, providing strategies to mitigate them and safeguard your business."
    },
    {
      icon: <Scale className="w-8 h-8 text-primary-glow" />,
      title: "Cost-Effective Solutions",
      description: "Delivering high-quality legal services that provide exceptional value, balancing comprehensive protection with cost efficiency."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>Legal Solutions & Advisory Services - Godsy</title>
        <meta name="description" content="Godsy offers expert Legal Solutions for businesses including corporate advisory, contract drafting, IP protection, dispute resolution, and data privacy compliance. Trusted legal counsel." />
        <link rel="canonical" href="https://yourwebsite.com/services/legal-solution" />
        <meta property="og:title" content="Legal Solutions & Advisory Services - Godsy" />
        <meta property="og:description" content="Corporate advisory, contracts, IP, dispute resolution, data privacy. Trusted legal counsel. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/legal-solution" />
        <meta property="og:image" content="https://yourwebsite.com/images/legal-solution-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>Legal Solutions & Advisory Services - Godsy</title>
        <meta name="description" content="Godsy offers expert Legal Solutions for businesses including corporate advisory, contract drafting, IP protection, dispute resolution, and data privacy compliance. Trusted legal counsel." />
        <link rel="canonical" href="https://yourwebsite.com/services/legal-solution" />
        <meta property="og:title" content="Legal Solutions & Advisory Services - Godsy" />
        <meta property="og:description" content="Corporate advisory, contracts, IP, dispute resolution, data privacy. Trusted legal counsel. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/legal-solution" />
        <meta property="og:image" content="https://yourwebsite.com/images/legal-solution-social.jpg" />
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
            <Scale className="w-5 h-5 mr-2 animate-bounce" />
            Strategic Counsel, Robust Protection
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Expert <span className="text-gradient-gold animate-glow-pulse-text">Legal Solutions</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Navigate the complexities of business law with Godsy's trusted legal advisory and solutions. We protect your interests, ensure compliance, and empower your growth.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Gavel className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Get Legal Consultation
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

      {/* Introduction to Legal Solutions Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Guiding Your Business Through Legal Landscape
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ensuring Your Business is <span className="text-gradient-rainbow">Legally Resilient</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            In today's dynamic business environment, legal complexities can pose significant challenges and risks. Having sound legal solutions in place is critical for protecting your assets, ensuring compliance, and fostering sustainable growth.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we provide comprehensive legal advisory and solutions tailored to businesses of all sizes. Our experienced team offers strategic counsel on everything from corporate governance and intellectual property to contract management and dispute resolution, empowering you to operate with confidence.
          </p>
        </div>
      </section>

      {/* Our Core Legal Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Scale className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">Legal Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our full suite of legal services is designed to safeguard your business, ensure compliance, and provide strategic advantages in your operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {legalServices.map((service, index) => (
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

      {/* Our Legal Solutions Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Briefcase className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Protection
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">Legal Advisory Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a meticulous, client-centric process to provide clear, actionable legal advice and ensure robust protection for your business.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {legalProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for Legal Solutions */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Trusted Legal Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of legal expertise, strategic insight, and client-focused approach ensures robust protection and confident navigation of legal challenges.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {legalDifferentiators.map((differentiator, index) => (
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
            Ready to Secure Your <span className="text-gradient-rainbow">Business's Future?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Don't leave your legal needs to chance. Contact us today for a free consultation and proactive legal strategy.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free Legal Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services" aria-label="Explore All Legal & Business Services">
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

export default LegalSolution;