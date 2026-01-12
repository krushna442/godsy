// src/pages/services/gst-taxation.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calculator, // Main icon for taxation, accounting
  FileText, // For filing, documentation
  ShieldCheck, // For compliance, auditing
  PiggyBank, // For financial advice, savings
  BookOpen, // For advisory, legal texts
  Users, // For consultation, client focus
  Award, // For expertise, recognition
  Lightbulb, // For strategy, insights
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  TrendingUp, // For financial growth
  Settings, // For system setup, process optimization
  ClipboardCheck, // For verification, audit
  Briefcase, // For professional services
  Gavel, // For legal/tax disputes
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface GstTaxationServiceData {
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

// --- GST & Taxation Page Component ---
const GstTaxation = () => {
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
  const gstTaxationServices: GstTaxationServiceData[] = [
    {
      icon: <FileText className="w-9 h-9 text-primary-glow" />,
      title: "GST Registration & Filings",
      description: "Seamless assistance with GST registration, regular return filings (GSTR-1, GSTR-3B, etc.), and reconciliation.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["New GST Registration", "Monthly/Quarterly Filings", "Annual Returns (GSTR-9)", "Input Tax Credit (ITC) Management"]
    },
    {
      icon: <ShieldCheck className="w-9 h-9 text-primary-glow" />,
      title: "GST Compliance & Advisory",
      description: "Expert guidance on GST regulations, compliance audits, and advisory services to ensure your business adheres to all norms.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Compliance Audits", "Opinion & Advisory", "Impact Analysis", "Tax Planning"]
    },
    {
      icon: <Calculator className="w-9 h-9 text-primary-glow" />,
      title: "Income Tax Filings & Planning",
      description: "Efficient preparation and filing of income tax returns for individuals and businesses, along with strategic tax planning.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["ITR Filing (Individuals)", "Corporate Tax Filing", "Tax Deducted at Source (TDS)", "Advance Tax Planning"]
    },
    {
      icon: <ClipboardCheck className="w-9 h-9 text-primary-glow" />,
      title: "Tax Audit & Assurance",
      description: "Conducting thorough tax audits to ensure accuracy, identify discrepancies, and provide assurance of compliance.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["Statutory Audits", "Internal Audits", "Tax Audit Reports", "Financial Statement Review"]
    },
    {
      icon: <Gavel className="w-9 h-9 text-primary-glow" />,
      title: "Tax Litigation Support",
      description: "Providing robust representation and support in tax disputes, appeals, and departmental inquiries.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["Assessment Proceedings", "Appellate Tribunal Representation", "Rectification Matters", "Demand Notice Response"]
    },
    {
      icon: <BookOpen className="w-9 h-9 text-primary-glow" />,
      title: "Business Registration & Licensing",
      description: "Assisting with various business registrations and obtaining necessary licenses for seamless operations.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Company Incorporation", "Partnership/LLP Registration", "MSME/Udyam Registration", "Trade Licenses"]
    }
  ];

  const gstTaxationProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Initial Consultation & Assessment",
      description: "Understanding your business structure, transactions, and specific GST/Taxation requirements.",
      icon: <Users className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Strategy & Planning",
      description: "Developing a tailored strategy for compliance, optimization, and identifying potential tax savings.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Documentation & Preparation",
      description: "Assisting with document collection, data entry, and meticulous preparation of returns and reports.",
      icon: <FileText className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Filing & Submission",
      description: "Timely and accurate filing of all required GST and Income Tax returns with relevant authorities.",
      icon: <Calculator className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Compliance Monitoring",
      description: "Continuously monitoring your compliance status, reconciling data, and advising on ongoing regulatory changes.",
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Advisory & Support",
      description: "Providing proactive advice, responding to notices, and offering comprehensive support for all tax-related queries.",
      icon: <Briefcase className="w-8 h-8" />
    }
  ];

  const gstTaxationDifferentiators: DifferentiatorData[] = [
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Expert & Certified Professionals",
      description: "Our team consists of highly qualified CAs and tax advisors with in-depth knowledge of Indian tax laws."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "100% Compliance Assurance",
      description: "We ensure meticulous adherence to all statutory requirements, minimizing risks of penalties and legal issues."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary-glow" />,
      title: "Strategic Tax Planning",
      description: "Beyond compliance, we offer smart tax planning strategies to optimize your tax liabilities and enhance financial growth."
    },
    {
      icon: <Settings className="w-8 h-8 text-primary-glow" />,
      title: "Technology-Driven Solutions",
      description: "Leveraging modern accounting software and tools to provide efficient, accurate, and streamlined tax services."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Personalized Client Support",
      description: "Dedicated support and clear communication ensure you receive tailored advice and timely assistance for all your queries."
    },
    {
      icon: <PiggyBank className="w-8 h-8 text-primary-glow" />,
      title: "Cost-Effective & Transparent",
      description: "Offering high-value services with transparent pricing, ensuring clarity and affordability without compromising quality."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>GST & Taxation Services - Godsy</title>
        <meta name="description" content="Godsy offers expert GST & Taxation services including GST registration, filings, compliance, income tax, audits, and legal support for businesses and individuals." />
        <link rel="canonical" href="https://yourwebsite.com/services/gst-taxation" />
        <meta property="og:title" content="GST & Taxation Services - Godsy" />
        <meta property="og:description" content="GST registration, filings, compliance, income tax, audits, legal support. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/gst-taxation" />
        <meta property="og:image" content="https://yourwebsite.com/images/gst-taxation-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>GST & Taxation Services - Godsy</title>
        <meta name="description" content="Godsy offers expert GST & Taxation services including GST registration, filings, compliance, income tax, audits, and legal support for businesses and individuals." />
        <link rel="canonical" href="https://yourwebsite.com/services/gst-taxation" />
        <meta property="og:title" content="GST & Taxation Services - Godsy" />
        <meta property="og:description" content="GST registration, filings, compliance, income tax, audits, legal support. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/gst-taxation" />
        <meta property="og:image" content="https://yourwebsite.com/images/gst-taxation-social.jpg" />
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
        <div className="absolute top-[35%] right-[20%] w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-orange-500/5 rounded-full animate-float animation-delay-500 blur-xl opacity-50"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <Calculator className="w-5 h-5 mr-2 animate-bounce" />
            Navigate Tax Complexities with Confidence
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Expert <span className="text-gradient-gold animate-glow-pulse-text">GST & Taxation</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Simplify your tax obligations and optimize your financial planning with Godsy's comprehensive GST and taxation advisory services.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <FileText className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Get Tax Consultation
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

      {/* Introduction to GST & Taxation Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Simplifying Complex Tax Regulations
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ensuring Your Financial <span className="text-gradient-rainbow">Compliance & Growth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            In India, navigating the intricacies of GST and other taxation laws can be challenging for businesses and individuals alike. Accurate compliance and strategic tax planning are essential for financial stability and sustained growth.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, our team of experienced tax professionals provides comprehensive GST and taxation services. From seamless registration and timely filings to proactive advisory and robust audit support, we empower you to meet your obligations efficiently and optimize your financial outcomes.
          </p>
        </div>
      </section>

      {/* Our Core GST & Taxation Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Calculator className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">GST & Taxation Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our full suite of tax services is designed to manage your compliance, optimize your taxes, and provide expert advisory for your peace of mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {gstTaxationServices.map((service, index) => (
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

      {/* Our GST & Taxation Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Financial Clarity
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">Taxation Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a meticulous, client-centric process to ensure accurate compliance, strategic tax planning, and robust support for your business.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {gstTaxationProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for GST & Taxation */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Sparkles className="w-5 h-5 mr-2 animate-spin" />
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Trusted Tax Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of expert knowledge, commitment to compliance, and strategic planning ensures your financial peace of mind and growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {gstTaxationDifferentiators.map((differentiator, index) => (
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
            Ready for Effortless <span className="text-gradient-rainbow">Tax Compliance & Planning?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Simplify your GST and income tax obligations. Contact us today for a free consultation and a strategic plan tailored for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free GST & Taxation Consultation from Godsy">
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

export default GstTaxation;