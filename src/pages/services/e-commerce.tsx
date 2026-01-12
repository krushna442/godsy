// src/pages/services/e-commerce.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart, // Main icon for e-commerce
  Store, // For online store, marketplace
  CreditCard, // For payment gateways
  Truck, // For shipping, logistics
  Users, // For customer accounts, loyalty
  BarChart, // For analytics, sales data
  Settings, // For platform customization, optimization
  Lightbulb, // For strategy, insights
  ShieldCheck, // For security
  Zap, // For performance, speed
  Code, // For custom development
  LayoutGrid, // For product display, UI
  Rocket, // For launch, growth
  Star, // For quality, excellence
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Monitor, // For responsive design
  Database, // For product catalog
  RefreshCw, // For maintenance, updates
  Megaphone, // For general marketing context
  Search, // For SEO specific to e-commerce
  Tag, // For product management/pricing
  Key, // For security/authentication
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface EcommerceServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  features: string[]; // Key features for each service
}

interface TechStackItem {
  name: string;
  icon: React.ReactElement; // Lucide icon
  category: string; // e.g., "Platforms", "Frontend", "Backend", "Payments"
  color: string; // Tailwind color class for badge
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

// --- E-commerce Page Component ---
const Ecommerce = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);

  // Refs for scroll animations
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const techStackRef = useRef<HTMLElement>(null);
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
  const ecommerceServices: EcommerceServiceData[] = [
    {
      icon: <Store className="w-9 h-9 text-primary-glow" />,
      title: "Custom E-commerce Development",
      description: "Building bespoke online stores tailored to your unique brand, products, and customer journey for ultimate flexibility and control.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Unique Storefront Design", "Scalable Architecture", "Advanced Product Customization", "Seamless Backend Integration"]
    },
    {
      icon: <ShoppingCart className="w-9 h-9 text-primary-glow" />,
      title: "Platform-Based Solutions",
      description: "Leveraging powerful platforms like Shopify, WooCommerce, and Magento to rapidly deploy feature-rich and user-friendly online stores.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Shopify Development", "WooCommerce Integration", "Magento Customization", "Platform Migration"]
    },
    {
      icon: <CreditCard className="w-9 h-9 text-primary-glow" />,
      title: "Payment Gateway Integration",
      description: "Securely integrating diverse payment solutions to offer your customers a smooth, reliable, and convenient checkout experience.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["Stripe, PayPal, Razorpay", "Multiple Payment Options", "Fraud Detection", "PCI Compliance"]
    },
    {
      icon: <Truck className="w-9 h-9 text-primary-glow" />,
      title: "Shipping & Logistics Integration",
      description: "Automating shipping calculations, order fulfillment, and inventory management for efficient and reliable delivery operations.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["Real-time Shipping Rates", "Order Tracking", "Warehouse Management", "Dropshipping Support"]
    },
    {
      icon: <Users className="w-9 h-9 text-primary-glow" />,
      title: "Customer & Loyalty Programs",
      description: "Developing features for customer accounts, wishlists, reviews, and loyalty programs to enhance retention and user engagement.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["User Accounts & Profiles", "Wishlists & Favorites", "Product Reviews", "Reward Systems"]
    },
    {
      icon: <Search className="w-9 h-9 text-primary-glow" />,
      title: "E-commerce SEO & Marketing",
      description: "Optimizing your online store for search engines and implementing digital marketing strategies to drive targeted traffic and sales.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Product SEO", "Google Shopping Ads", "Conversion Rate Optimization (CRO)", "Email Marketing Flows"]
    }
  ];

  const ecommerceTechStack: TechStackItem[] = [
    // Platforms
    { name: "Shopify", icon: <ShoppingCart />, category: "E-commerce Platforms", color: "bg-green-600/20 text-green-300" },
    { name: "WooCommerce", icon: <Store />, category: "E-commerce Platforms", color: "bg-purple-600/20 text-purple-300" },
    { name: "Magento", icon: <Store />, category: "E-commerce Platforms", color: "bg-orange-600/20 text-orange-300" },
    { name: "BigCommerce", icon: <ShoppingCart />, category: "E-commerce Platforms", color: "bg-blue-600/20 text-blue-300" },
    
    // Frontend
    { name: "React", icon: <Code />, category: "Custom Frontend", color: "bg-cyan-600/20 text-cyan-300" },
    { name: "Next.js", icon: <Monitor />, category: "Custom Frontend", color: "bg-gray-800/20 text-gray-300" },
    { name: "Vue.js", icon: <Code />, category: "Custom Frontend", color: "bg-green-700/20 text-green-400" },
    
    // Backend
    { name: "Node.js", icon: <Code />, category: "Custom Backend", color: "bg-green-500/20 text-green-200" },
    { name: "Python/Django", icon: <Code />, category: "Custom Backend", color: "bg-blue-800/20 text-blue-400" },
    
    // Databases
    { name: "PostgreSQL", icon: <Database />, category: "Databases", color: "bg-blue-500/20 text-blue-200" },
    { name: "MongoDB", icon: <Database />, category: "Databases", color: "bg-green-500/20 text-green-200" },
    
    // Payment Gateways
    { name: "Stripe", icon: <CreditCard />, category: "Payments & APIs", color: "bg-indigo-600/20 text-indigo-300" },
    { name: "PayPal", icon: <CreditCard />, category: "Payments & APIs", color: "bg-blue-700/20 text-blue-400" },
    { name: "Razorpay", icon: <CreditCard />, category: "Payments & APIs", color: "bg-gray-700/20 text-gray-300" },
  ];

  const ecommerceProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Discovery & Strategy",
      description: "Understanding your business model, target market, product catalog, and defining key e-commerce objectives.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 2,
      title: "UI/UX Design & Prototyping",
      description: "Creating intuitive user flows, product showcases, and seamless checkout experiences with stunning design.",
      icon: <LayoutGrid className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Platform Selection & Development",
      description: "Choosing the right platform (custom or SaaS) and developing robust functionalities, product management, and integrations.",
      icon: <Code className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Integrations & Testing",
      description: "Implementing payment gateways, shipping APIs, CRM, ERP, and rigorous testing for functionality and security.",
      icon: <Settings className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Launch & SEO Optimization",
      description: "Seamless store launch with initial SEO optimization, performance tuning, and pre-launch marketing setup.",
      icon: <Rocket className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Post-Launch Support & Growth",
      description: "Ongoing maintenance, security updates, performance monitoring, and strategies for continuous growth and conversion optimization.",
      icon: <RefreshCw className="w-8 h-8" />
    }
  ];

  const ecommerceDifferentiators: DifferentiatorData[] = [
    {
      icon: <Zap className="w-8 h-8 text-primary-glow" />,
      title: "Conversion-Focused Design",
      description: "Every element of your e-commerce store is designed to guide customers towards purchase, maximizing your sales and ROI."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "Secure & Scalable",
      description: "We build e-commerce solutions with robust security features and scalable architectures to protect your data and handle growth effortlessly."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Seamless User Experience",
      description: "Intuitive navigation, fast loading times, and a frictionless checkout process ensure your customers have an enjoyable shopping journey."
    },
    {
      icon: <Monitor className="w-8 h-8 text-primary-glow" />,
      title: "Mobile-First & Responsive",
      description: "Your store will look and perform flawlessly on any device, providing an optimal experience for the majority of online shoppers."
    },
    {
      icon: <Key className="w-8 h-8 text-primary-glow" />,
      title: "Custom Integrations",
      description: "From ERPs to marketing automation, we integrate essential third-party tools to streamline operations and enhance functionality."
    },
    {
      icon: <BarChart className="w-8 h-8 text-primary-glow" />,
      title: "Data-Driven Growth Strategies",
      description: "Leveraging analytics to continuously optimize your store's performance, product merchandising, and marketing efforts for sustained success."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>E-commerce Development Services - Godsy</title>
        <meta name="description" content="Godsy offers expert E-commerce Development services including custom stores, platform solutions (Shopify, WooCommerce), payment/shipping integrations, and marketing to boost your online sales." />
        <link rel="canonical" href="https://yourwebsite.com/services/e-commerce" />
        <meta property="og:title" content="E-commerce Development Services - Godsy" />
        <meta property="og:description" content="Custom stores, Shopify, WooCommerce, payment/shipping integrations. Boost online sales. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/e-commerce" />
        <meta property="og:image" content="https://yourwebsite.com/images/ecommerce-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>E-commerce Development Services - Godsy</title>
        <meta name="description" content="Godsy offers expert E-commerce Development services including custom stores, platform solutions (Shopify, WooCommerce), payment/shipping integrations, and marketing to boost your online sales." />
        <link rel="canonical" href="https://yourwebsite.com/services/e-commerce" />
        <meta property="og:title" content="E-commerce Development Services - Godsy" />
        <meta property="og:description" content="Custom stores, Shopify, WooCommerce, payment/shipping integrations. Boost online sales. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/e-commerce" />
        <meta property="og:image" content="https://yourwebsite.com/images/ecommerce-social.jpg" />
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
        <div className="absolute top-[35%] right-[20%] w-20 h-20 bg-gradient-to-br from-green-500/20 to-cyan-500/5 rounded-full animate-float animation-delay-500 blur-xl opacity-50"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-5 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <ShoppingCart className="w-5 h-5 mr-2 animate-bounce" />
            Build, Grow, & Maximize Your Online Sales
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Powerful <span className="text-gradient-gold animate-glow-pulse-text">E-commerce Solutions</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Launch and scale your online business with bespoke e-commerce platforms designed for high conversions, seamless user experience, and robust functionality.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Store className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Start Your Online Store
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/portfolio">
                <LayoutGrid className="mr-2 w-5 h-5" />
                View E-commerce Portfolio
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to E-commerce Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Your Gateway to Digital Commerce
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Mastering the Art of <span className="text-gradient-rainbow">Online Sales</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            In today's competitive market, a robust and engaging e-commerce presence is paramount for retail success. It's about creating a digital storefront that not only attracts customers but also converts browsers into buyers and builds lasting loyalty.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we combine strategic design with cutting-edge technology to build e-commerce solutions that offer seamless user experiences, secure transactions, and powerful marketing integrations, ensuring your online store drives maximum revenue.
          </p>
        </div>
      </section>

      {/* Our Core E-commerce Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <ShoppingCart className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">E-commerce Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our diverse range of e-commerce services, meticulously designed to build, optimize, and market your successful online store.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {ecommerceServices.map((service, index) => (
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
                    <p className="text-primary-glow text-sm font-semibold mb-2">Key Features:</p>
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

      {/* Our Technology Stack Section */}
      <section ref={techStackRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Code className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Toolkit
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Powering Your Store with <span className="text-gradient-rainbow">Leading E-commerce Technologies</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We leverage a dynamic and diverse technology stack, ensuring your e-commerce platform is robust, scalable, and future-proof.
            </p>
          </div>

          <div className="space-y-12">
            {Object.entries(
              ecommerceTechStack.reduce((acc, tech) => {
                (acc[tech.category] = acc[tech.category] || []).push(tech);
                return acc;
              }, {} as Record<string, TechStackItem[]>)
            ).map(([category, technologies], catIndex) => (
              <div key={category} className="scroll-animate animate-fade-in-up" style={{animationDelay: `${0.1 * catIndex}s`}}>
                <h3 className="text-3xl font-bold text-gradient-gold mb-8 text-center md:text-left">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                  {technologies.map((tech, techIndex) => (
                    <Badge key={tech.name} className={`${tech.color} px-4 py-2 text-base rounded-full shadow-lg hover:scale-105 transition-transform duration-300 flex items-center group/tech`}>
                      <span className="mr-2 text-primary-glow group-hover/tech:animate-pulse">{tech.icon}</span>
                      {tech.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our E-commerce Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Success
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Streamlined <span className="text-gradient-rainbow">E-commerce Development Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a robust and agile methodology to ensure transparency, efficiency, and exceptional results at every stage of your e-commerce project.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {ecommerceProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for E-commerce */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Star className="w-5 h-5 mr-2 animate-spin" />
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Ideal E-commerce Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our unique blend of strategic design, robust development, and marketing insights ensures your online store not only sells but thrives.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {ecommerceDifferentiators.map((differentiator, index) => (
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
            Ready to Build Your <span className="text-gradient-rainbow">E-commerce Empire?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Let's create an online store that converts browsers into loyal customers. Contact us today for a free consultation and strategy session.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free E-commerce Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/portfolio" aria-label="Explore our E-commerce Portfolio">
                <LayoutGrid className="mr-3 w-5 h-5" />
                <span className="font-medium">View E-commerce Portfolio</span>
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

export default Ecommerce;