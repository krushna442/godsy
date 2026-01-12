// src/pages/services/devops.tsx

import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  GitBranch, // Main icon for DevOps, CI/CD
  Code, // For Infrastructure as Code
  RefreshCw, // For continuous integration/delivery
  ShieldCheck, // For security, compliance
  Cloud, // For cloud integration
  Settings, // For automation, tools
  Zap, // For speed, efficiency
  Rocket, // For rapid deployment
  Lightbulb, // For strategy, innovation
  Monitor, // For monitoring, logging
  Container, // For containerization
  Users, // For collaboration
  BarChart, // For analytics, performance metrics
  Sparkles,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Award, // For best practices, expertise
  Gauge, // For performance optimization
  Cpu, // For orchestration
  Database, // For data management in CI/CD
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// For Next.js:
// import Head from 'next/head';
// For React Router (if not Next.js, uncomment and install):
// import { Helmet } from 'react-helmet-async';

// --- INTERFACES ---
interface DevOpsServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
  features: string[]; // Key features for each service
}

interface TechStackItem {
  name: string;
  icon: React.ReactElement; // Lucide icon
  category: string; // e.g., "CI/CD", "IaC", "Containerization", "Monitoring"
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

// --- DevOps Page Component ---
const DevOps = () => {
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
  const devopsServices: DevOpsServiceData[] = [
    {
      icon: <RefreshCw className="w-9 h-9 text-primary-glow" />,
      title: "CI/CD Pipeline Automation",
      description: "Automating every step of your software delivery pipeline, from code commit to deployment, for faster and more reliable releases.",
      gradient: "from-blue-500/20 to-cyan-500/20",
      features: ["Automated Builds & Tests", "Continuous Integration", "Continuous Delivery", "Version Control Integration"]
    },
    {
      icon: <Code className="w-9 h-9 text-primary-glow" />,
      title: "Infrastructure as Code (IaC)",
      description: "Managing and provisioning infrastructure through code instead of manual processes, ensuring consistency, scalability, and efficiency.",
      gradient: "from-purple-500/20 to-pink-500/20",
      features: ["Terraform, CloudFormation", "Automated Provisioning", "Versioned Infrastructure", "Environment Consistency"]
    },
    {
      icon: <Container className="w-9 h-9 text-primary-glow" />,
      title: "Containerization & Orchestration",
      description: "Implementing Docker for lightweight, portable applications and Kubernetes for robust, scalable container orchestration.",
      gradient: "from-yellow-500/20 to-orange-500/20",
      features: ["Docker Implementation", "Kubernetes Deployment", "Microservices Architecture", "Resource Management"]
    },
    {
      icon: <Monitor className="w-9 h-9 text-primary-glow" />,
      title: "Monitoring & Logging",
      description: "Setting up comprehensive monitoring and logging solutions to gain real-time visibility into your application and infrastructure health.",
      gradient: "from-green-500/20 to-emerald-500/20",
      features: ["CloudWatch, Prometheus", "ELK Stack, Grafana", "Alerting & Dashboards", "Performance Tracking"]
    },
    {
      icon: <ShieldCheck className="w-9 h-9 text-primary-glow" />,
      title: "DevSecOps & Security Integration",
      description: "Integrating security practices throughout the entire DevOps lifecycle to build secure applications from inception to operation.",
      gradient: "from-red-500/20 to-rose-500/20",
      features: ["Security in CI/CD", "Vulnerability Scanning", "Compliance Automation", "Access Control"]
    },
    {
      icon: <Cloud className="w-9 h-9 text-primary-glow" />,
      title: "Cloud Migration & Optimization",
      description: "Assisting with seamless migration to cloud platforms (AWS, Azure, GCP) and optimizing cloud resources for cost and performance.",
      gradient: "from-teal-500/20 to-blue-500/20",
      features: ["Cloud Strategy", "Migration Planning", "Cost Optimization", "Performance Tuning"]
    }
  ];

  const devopsTechStack: TechStackItem[] = [
    // CI/CD
    { name: "Jenkins", icon: <GitBranch />, category: "CI/CD", color: "bg-blue-600/20 text-blue-300" },
    { name: "GitLab CI", icon: <GitBranch />, category: "CI/CD", color: "bg-orange-600/20 text-orange-300" },
    { name: "AWS CodePipeline", icon: <GitBranch />, category: "CI/CD", color: "bg-yellow-600/20 text-yellow-300" },
    { name: "GitHub Actions", icon: <GitBranch />, category: "CI/CD", color: "bg-purple-600/20 text-purple-300" },
    
    // IaC
    { name: "Terraform", icon: <Code />, category: "IaC", color: "bg-indigo-600/20 text-indigo-300" },
    { name: "Ansible", icon: <Code />, category: "IaC", color: "bg-red-600/20 text-red-300" },
    { name: "AWS CloudFormation", icon: <Code />, category: "IaC", color: "bg-green-600/20 text-green-300" },
    
    // Containerization & Orchestration
    { name: "Docker", icon: <Container />, category: "Containers", color: "bg-cyan-600/20 text-cyan-300" },
    { name: "Kubernetes", icon: <Cpu />, category: "Containers", color: "bg-blue-700/20 text-blue-400" },
    { name: "AWS ECS/EKS", icon: <Container />, category: "Containers", color: "bg-orange-400/20 text-orange-100" },
    
    // Monitoring & Logging
    { name: "Prometheus", icon: <Monitor />, category: "Monitoring", color: "bg-teal-600/20 text-teal-300" },
    { name: "Grafana", icon: <Monitor />, category: "Monitoring", color: "bg-pink-600/20 text-pink-300" },
    { name: "ELK Stack", icon: <Database />, category: "Monitoring", color: "bg-gray-700/20 text-gray-300" },
    { name: "AWS CloudWatch", icon: <Monitor />, category: "Monitoring", color: "bg-blue-500/20 text-blue-200" },
  ];

  const devopsProcessSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Assessment & Strategy",
      description: "Evaluating your current development and operations workflows to identify bottlenecks and define a tailored DevOps roadmap.",
      icon: <Lightbulb className="w-8 h-8" />
    },
    {
      number: 2,
      title: "CI/CD Implementation",
      description: "Designing and automating robust Continuous Integration and Continuous Delivery pipelines for rapid, reliable releases.",
      icon: <RefreshCw className="w-8 h-8" />
    },
    {
      number: 3,
      title: "Infrastructure as Code (IaC)",
      description: "Implementing IaC to define and manage your infrastructure, ensuring consistency, scalability, and version control.",
      icon: <Code className="w-8 h-8" />
    },
    {
      number: 4,
      title: "Containerization & Orchestration",
      description: "Adopting Docker for efficient application packaging and Kubernetes for resilient, scalable management of containers.",
      icon: <Container className="w-8 h-8" />
    },
    {
      number: 5,
      title: "Monitoring, Logging & Alerting",
      description: "Setting up centralized systems for real-time visibility into performance, issues, and proactive alerting.",
      icon: <Monitor className="w-8 h-8" />
    },
    {
      number: 6,
      title: "Security Integration (DevSecOps)",
      description: "Embedding security practices and automated checks throughout the entire DevOps pipeline for enhanced protection.",
      icon: <ShieldCheck className="w-8 h-8" />
    }
  ];

  const devopsDifferentiators: DifferentiatorData[] = [
    {
      icon: <Zap className="w-8 h-8 text-primary-glow" />,
      title: "Accelerated Delivery",
      description: "Streamline your development cycles, enabling faster time-to-market for new features and updates."
    },
    {
      icon: <Gauge className="w-8 h-8 text-primary-glow" />,
      title: "Enhanced Efficiency",
      description: "Automate repetitive tasks, reduce manual errors, and free up your team to focus on innovation and development."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary-glow" />,
      title: "Robust Reliability",
      description: "Build, test, and deploy with confidence, ensuring stable, high-performing applications with minimal downtime."
    },
    {
      icon: <Cloud className="w-8 h-8 text-primary-glow" />,
      title: "Cloud-Native Expertise",
      description: "Deep experience with major cloud platforms (AWS, Azure, GCP) to build truly scalable and resilient cloud-native solutions."
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Collaborative Culture",
      description: "Foster seamless collaboration between development and operations teams, breaking down silos for shared success."
    },
    {
      icon: <Award className="w-8 h-8 text-primary-glow" />,
      title: "Tailored Solutions",
      description: "We don't believe in one-size-fits-all. Our DevOps strategies are custom-built to integrate perfectly with your existing workflows and tools."
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* SEO: Head Meta Tags (Next.js example) */}
      {/* <Head>
        <title>DevOps Services - Godsy</title>
        <meta name="description" content="Godsy offers expert DevOps services including CI/CD, IaC, Containerization, Monitoring, and DevSecOps to streamline development, accelerate delivery, and ensure operational excellence." />
        <link rel="canonical" href="https://yourwebsite.com/services/devops" />
        <meta property="og:title" content="DevOps Services - Godsy" />
        <meta property="og:description" content="CI/CD, IaC, Containerization, Monitoring, DevSecOps. Streamline dev, accelerate delivery. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/devops" />
        <meta property="og:image" content="https://yourwebsite.com/images/devops-social.jpg" />
      </Head> */}
      {/* For React Router:
      <Helmet>
        <title>DevOps Services - Godsy</title>
        <meta name="description" content="Godsy offers expert DevOps services including CI/CD, IaC, Containerization, Monitoring, and DevSecOps to streamline development, accelerate delivery, and ensure operational excellence." />
        <link rel="canonical" href="https://yourwebsite.com/services/devops" />
        <meta property="og:title" content="DevOps Services - Godsy" />
        <meta property="og:description" content="CI/CD, IaC, Containerization, Monitoring, DevSecOps. Streamline dev, accelerate delivery. Godsy, Bhubaneswar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com/services/devops" />
        <meta property="og:image" content="https://yourwebsite.com/images/devops-social.jpg" />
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
            <GitBranch className="w-5 h-5 mr-2 animate-bounce" />
            Streamline, Automate, Accelerate Development
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            Expert <span className="text-gradient-gold animate-glow-pulse-text">DevOps Solutions</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Revolutionize your software delivery with Godsy's comprehensive DevOps services. We unite development and operations for speed, reliability, and innovation.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button className="btn-gold-gradient px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact">
                <Rocket className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Optimize Your Workflows
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold px-8 py-3 text-lg rounded-xl btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services">
                <Settings className="mr-2 w-5 h-5" />
                Explore All Services
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction to DevOps Section */}
      <section ref={introRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
            <Lightbulb className="w-5 h-5 mr-2 animate-pulse" />
            Bridging Development & Operations
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Achieving Agility with <span className="text-gradient-rainbow">DevOps Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            DevOps is more than just a set of tools; it's a cultural philosophy that unifies software development (Dev) and IT operations (Ops). It aims to shorten the development lifecycle and provide continuous delivery with high software quality.
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-6 leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            At Godsy, we empower your teams to build, test, and release software faster and more reliably. Our DevOps expertise helps you automate processes, enhance collaboration, and integrate security seamlessly across your entire software delivery lifecycle, driving efficiency and innovation.
          </p>
        </div>
      </section>

      {/* Our Core DevOps Services */}
      <section ref={servicesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <GitBranch className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Specializations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Comprehensive <span className="text-gradient-rainbow">DevOps Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our full suite of DevOps services is designed to automate, optimize, and secure your entire software development and deployment process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {devopsServices.map((service, index) => (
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

      {/* Our DevOps Technology Stack Section */}
      <section ref={techStackRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Toolkit
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Powering Efficiency with <span className="text-gradient-rainbow">Leading DevOps Tools</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our team is proficient with a wide array of industry-leading DevOps tools and platforms, ensuring your workflows are optimized and cutting-edge.
            </p>
          </div>

          <div className="space-y-12">
            {Object.entries(
              devopsTechStack.reduce((acc, tech) => {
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

      {/* Our DevOps Process Section */}
      <section ref={processRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Settings className="w-5 h-5 mr-2 animate-pulse" />
              Our Blueprint for Efficiency
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Our Proven <span className="text-gradient-rainbow">DevOps Implementation Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We follow a meticulous, phased approach to integrate DevOps practices, ensuring a smooth transition and measurable improvements in your software delivery.
            </p>
          </div>

          <div className="relative space-y-16 lg:space-y-0">
            {/* Vertical Line for larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 rounded-full z-0 shadow-glow animate-pulse-glow"></div>

            {devopsProcessSteps.map((step, index) => (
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

      {/* Why Choose Godsy for DevOps */}
      <section ref={differentiatorsRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-15 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-5 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              
              Our Distinct Advantage
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Why Godsy is Your <span className="text-gradient-rainbow">Ideal DevOps Partner</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our blend of technical expertise, collaborative approach, and commitment to continuous improvement ensures your software delivery is fast, reliable, and secure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {devopsDifferentiators.map((differentiator, index) => (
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
            Ready to Streamline Your <span className="text-gradient-rainbow">Software Delivery?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Accelerate innovation, enhance reliability, and optimize your operations with our expert DevOps solutions. Contact us for a consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="btn-gold-gradient px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Get a Free DevOps Consultation from Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Get a Free Consultation</span>
              </a>
            </Button>
            <Button size="lg" variant="outline" className="btn-outline-gold px-12 py-6 text-xl rounded-2xl font-bold btn-magnetic hover-lift"
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/services" aria-label="Explore All Cloud & IT Services">
                <Settings className="mr-3 w-5 h-5" />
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

export default DevOps;