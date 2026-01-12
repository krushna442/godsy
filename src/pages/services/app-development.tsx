// src/pages/services/app-development.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone, // Main icon for app development
  Tablet, // For cross-device
  Code, // For coding, development
  LayoutGrid, // For UI/UX, interface
  Rocket, // For launch, speed, growth
  Lightbulb, // For strategy, innovation
  ShieldCheck, // For security
  Zap, // For performance, speed
  Cloud, // For backend, cloud integration
  Settings, // For customization, optimization
  Users, // For user-centric design
  Star, // For quality, excellence
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Monitor, // For testing, diverse devices
  HardDrive, // For backend/API
  TestTube, // For testing
  Compass, // For discovery, guidance
  Award, // For recognition
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface AppServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  features: string[]; // Key features for each service
}

interface TechStackItem {
  name: string;
  icon: React.ReactElement; // Lucide icon
  category: string; // e.g., "Native", "Cross-Platform", "Backend", "Cloud"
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

// --- App Development Page Component ---
const AppDevelopment = () => {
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
  const appServices: AppServiceData[] = [
    {
      icon: <Smartphone className="w-9 h-9 text-primary-glow" />,
      title: "Native iOS App Development",
      description: "Crafting high-performance, feature-rich iOS applications exclusively for Apple devices, leveraging Swift/Objective-C.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Swift/Objective-C", "Intuitive UI/UX", "Apple Ecosystem Integration", "Performance Optimized"]
    },
    {
      icon: <Tablet className="w-9 h-9 text-primary-glow" />,
      title: "Native Android App Development",
      description: "Building robust, scalable Android applications compatible with a wide range of devices, using Java/Kotlin.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Java/Kotlin", "Material Design", "Android Ecosystem Integration", "Optimized for Devices"]
    },
    {
      icon: <Code className="w-9 h-9 text-primary-glow" />,
      title: "Cross-Platform App Development",
      description: "Developing cost-effective mobile applications that run seamlessly on both iOS and Android from a single codebase.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["React Native / Flutter", "Faster Development", "Broader Reach", "Consistent User Experience"]
    },
    {
      icon: <LayoutGrid className="w-9 h-9 text-primary-glow" />,
      title: "UI/UX Design for Mobile",
      description: "Designing visually stunning and exceptionally user-friendly interfaces specifically tailored for mobile environments.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["User Research", "Wireframing & Prototyping", "Interactive Mockups", "Usability Testing"]
    },
    {
      icon: <HardDrive className="w-9 h-9 text-primary-glow" />,
      title: "Backend & API Development",
      description: "Building the robust server-side infrastructure and APIs that power your mobile applications, ensuring seamless data flow.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["Scalable APIs", "Cloud Infrastructure", "Database Management", "Third-Party Integrations"]
    },
    {
      icon: <Settings className="w-9 h-9 text-primary-glow" />,
      title: "App Modernization & Support",
      description: "Updating existing applications with new features, performance enhancements, and providing ongoing maintenance and support.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Feature Upgrades", "Performance Tuning", "Bug Fixing", "Security Updates"]
    }
  ];

  const techStack: TechStackItem[] = [
    // Native Mobile
    { name: "Swift", icon: <Smartphone />, category: "Native iOS", color: "bg-orange-600/20 text-orange-300" },
    { name: "Objective-C", icon: <Smartphone />, category: "Native iOS", color: "bg-yellow-600/20 text-yellow-300" },
    { name: "Kotlin", icon: <Tablet />, category: "Native Android", color: "bg-purple-600/20 text-purple-300" },
    { name: "Java", icon: <Tablet />, category: "Native Android", color: "bg-red-600/20 text-red-300" },
    
    // Cross-Platform
    { name: "React Native", icon: <Code />, category: "Cross-Platform", color: "bg-blue-600/20 text-blue-300" },
    { name: "Flutter", icon: <Code />, category: "Cross-Platform", color: "bg-cyan-600/20 text-cyan-300" },
    
    // UI/UX & Design Tools
    { name: "Figma", icon: <LayoutGrid />, category: "Design", color: "bg-pink-600/20 text-pink-300" },
    { name: "Sketch", icon: <LayoutGrid />, category: "Design", color: "bg-orange-500/20 text-orange-200" },
    
    // Backend & Cloud
    { name: "Node.js", icon: <HardDrive />, category: "Backend/Cloud", color: "bg-green-700/20 text-green-400" },
    { name: "Firebase", icon: <Cloud />, category: "Backend/Cloud", color: "bg-yellow-700/20 text-yellow-400" },
    { name: "AWS Amplify", icon: <Cloud />, category: "Backend/Cloud", color: "bg-orange-400/20 text-orange-100" },
    { name: "GraphQL", icon: <Zap />, category: "Backend/Cloud", color: "bg-purple-500/20 text-purple-200" },
  ];

  const appProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Discovery & Strategy",
      description: "We dive deep into your idea, target audience, business goals, and competitive landscape to define a clear app strategy.",
      icon: <Compass className="w-8 h-8" />
    },
    {
      number: 2,
      title: "Wireframing & UI/UX Design",
      description: "Crafting intuitive user flows, wireframes, and stunning mobile-first UI/UX designs for an exceptional user experience.",
      icon: <LayoutGrid className="w-8 h-8" />
    },
    {
      number: 3,
      title: "App Development",
      description: "Building the application's frontend and backend, integrating APIs, and ensuring robust, scalable code.",
      icon: <Code className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Quality Assurance & Testing",
      description: "Rigorous testing across various devices, operating systems, and scenarios to ensure a bug-free, high-performance app.",
      icon: <TestTube className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Deployment & Launch",
      description: "Seamless submission to App Stores (Apple App Store, Google Play Store) and successful launch planning.",
      icon: <Rocket className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Post-Launch Support & Evolution",
      description: "Ongoing maintenance, performance monitoring, updates, and feature enhancements to ensure your app thrives.",
      icon: <Settings className="w-8 h-8" />
    }
  ];

  const appDifferentiators: DifferentiatorData[] = [
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "User-Centric Design",
      description: "Every app we build is meticulously crafted with the end-user in mind, ensuring an intuitive, enjoyable, and engaging experience."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "Robust Security",
      description: "Implementing industry-leading security protocols to protect user data and ensure the integrity of your mobile application."
    },
    {
      icon: <Zap className="w-8 h-8 text-primary-glow" />,
      title: "Peak Performance",
      description: "Our apps are optimized for speed, responsiveness, and efficiency, providing a seamless experience even with complex functionalities."
    },
    {
      icon: <Monitor className="w-8 h-8 text-primary-glow" />,
      title: "Cross-Device Compatibility",
      description: "Ensuring your application delivers a flawless experience across all relevant mobile devices, screen sizes, and operating systems."
    },
    {
      icon: <Cloud className="w-8 h-8 text-primary-glow" />,
      title: "Scalable Cloud Architecture",
      description: "Building apps on scalable cloud infrastructures that can effortlessly grow and adapt to increasing user demands and future features."
    },
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Timely & Transparent Delivery",
      description: "Committed to clear communication, agile development, and delivering high-quality applications on time and within budget."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>App Development Services - Godsy</title>
        <meta name="description" content="Godsy offers expert App Development services including Native iOS, Native Android, Cross-Platform, UI/UX Design, and Backend Development to build innovative mobile solutions." />
        <link rel="canonical" href="https://yourwebsite.com/services/app-development" />
        <meta property="og:title" content="App Development Services - Godsy" />
        <meta property="og:description" content="Native iOS/Android, Cross-Platform, UI/UX, Backend. Innovative mobile solutions. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/app-development" />
        <meta property="og:image" content="https://yourwebsite.com/images/app-dev-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>App Development Services - Godsy</title>
        <meta name="description" content="Godsy offers expert App Development services including Native iOS, Native Android, Cross-Platform, UI/UX Design, and Backend Development to build innovative mobile solutions." />
        <link rel="canonical" href="https://yourwebsite.com/services/app-development" />
        <meta property="og:title" content="App Development Services - Godsy" />
        <meta property="og:description" content="Native iOS/Android, Cross-Platform, UI/UX, Backend. Innovative mobile solutions. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/app-development" />
        <meta property="og:image" content="https://yourwebsite.com/images/app-dev-social.jpg" />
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
            <Smartphone className="w-5 h-5 mr-2 animate-bounce" />
            Innovate, Develop, Launch Your App
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Cutting-Edge <span className="text-gradient-gold animate-glow-pulse-text">App Development</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Transform your groundbreaking ideas into intuitive and high-performing mobile applications that captivate users and drive business success.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Rocket className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Start Your App Project
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/portfolio">
                <LayoutGrid className="mr-2 w-5 h-5" />
                View Our App Portfolio
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to App Development Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Bringing Ideas to Life, One Tap at a Time
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Your Vision, Our <span className="text-gradient-rainbow">Mobile Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            In today's mobile-first world, a powerful and intuitive mobile application is key to engaging customers, streamlining operations, and unlocking new revenue streams. We specialize in transforming complex ideas into user-friendly digital experiences.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we combine innovative design with robust development to deliver mobile applications that not only look fantastic but also perform flawlessly, providing a seamless experience for your users and a strong competitive edge for your business.
          </p>
        </div>
      </section>

      {/* Our Core App Development Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Code className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">App Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our diverse range of app development services, meticulously designed to build, enhance, and secure your mobile application ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {appServices.map((service, index) => (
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
              Mastering the <span className="text-gradient-rainbow">Latest Mobile Technologies</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We leverage a dynamic and diverse technology stack, ensuring your app is built with robust, scalable, and future-proof solutions.
            </p>
          </div>

          <div className="space-y-12">
            {Object.entries(
              techStack.reduce((acc, tech) => {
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


      {/* Our App Development Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Success
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Streamlined <span className="text-gradient-rainbow">App Development Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a robust and agile development methodology to ensure transparency, efficiency, and exceptional results at every stage of your app project.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {appProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for App Development */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Star className="w-5 h-5 mr-2 animate-spin" />
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Ideal App Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our blend of innovative design, robust development, and unwavering commitment to quality ensures your app stands out and succeeds.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {appDifferentiators.map((differentiator, index) => (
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
            Ready to Launch Your <span className="text-gradient-rainbow">Next Big App Idea?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Don't let your vision remain just an idea. Partner with us to develop a mobile application that truly makes an impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free App Development Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/portfolio" aria-label="Explore our Mobile App Portfolio">
                <LayoutGrid className="mr-3 w-5 h-5" />
                <span className="font-medium">View App Portfolio</span>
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

export default AppDevelopment;