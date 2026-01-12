import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Code,
  Globe,
  Monitor,
  Smartphone,
  ShoppingCart,
  LayoutGrid,
  Zap,
  Layers,
  FileCode,
  Database,
  Cloud,
  Settings,
  GitBranch,
  Rocket,
  Lightbulb,
  CheckCircle,
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Workflow,
  HardDrive,
  ShieldCheck,
  Palette,
  Cpu,
  Sparkles,
  ArrowUpRight,
  Star,
  Target,
  Users,
  Clock,
  Award,
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";

// --- INTERFACES ---
interface WebServiceData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string;
  features: string[];
  accentColor: string;
}

interface TechStackItem {
  name: string;
  icon: React.ReactElement;
  category: string;
  color: string;
  proficiency: number;
}

interface ProcessStepData {
  number: number;
  title: string;
  description: string;
  icon: React.ReactElement;
  duration: string;
}

interface DifferentiatorData {
  icon: React.ReactElement;
  title: string;
  description: string;
  stat?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

const WebDevelopment = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeService, setActiveService] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Refs
  const heroRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const techStackRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const differentiatorsRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Advanced particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: `rgba(255, 215, 0, ${Math.random() * 0.3 + 0.1})`,
        life: Math.random() * 100
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life += 0.1;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        const dx = particle.x - mousePosition.x;
        const dy = particle.y - mousePosition.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          const force = (100 - distance) / 100;
          particle.vx += dx * force * 0.0005;
          particle.vy += dy * force * 0.0005;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();

        const pulse = Math.sin(particle.life) * 0.5 + 0.5;
        ctx.shadowBlur = 10 * pulse;
        ctx.shadowColor = particle.color;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [mousePosition]);

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Sparkle effect
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 3,
      }));
      setSparkles(newSparkles);
    };

    generateSparkles();
    const interval = setInterval(generateSparkles, 2000);
    return () => clearInterval(interval);
  }, []);

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target === heroRef.current) {
              setIsVisible(true);
            }
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -10% 0px'
      }
    );

    const observedElements = [
      heroRef.current,
      introRef.current,
      servicesRef.current,
      techStackRef.current,
      processRef.current,
      differentiatorsRef.current,
      ctaRef.current,
    ].filter(Boolean);

    observedElements.forEach((el) => observer.observe(el!));
    return () => observer.disconnect();
  }, []);

  // Magnetic button effect
  const handleMagneticMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    const rect = targetElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const moveX = (x / rect.width - 0.5) * 20;
    const moveY = (y / rect.height - 0.5) * 20;

    targetElement.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }, []);

  const handleMagneticMouseLeave = useCallback((e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    targetElement.style.transform = 'translate(0, 0)';
  }, []);

  // Service hover handler
  const handleServiceHover = useCallback((index: number | null) => {
    setActiveService(index);
  }, []);

  // Data
  const webServices: WebServiceData[] = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Custom Web Applications",
      description: "Tailor-made web solutions built from scratch to precisely match your unique business processes and strategic goals.",
      gradient: "from-blue-500/20 via-blue-600/10 to-cyan-500/20",
      features: ["Scalable Architectures", "High Performance", "Secure & Robust", "Microservices"],
      accentColor: "blue"
    },
    {
      icon: <ShoppingCart className="w-10 h-10" />,
      title: "E-commerce Solutions",
      description: "Powerful and intuitive online stores designed to maximize conversions, streamline operations, and elevate your brand's digital presence.",
      gradient: "from-purple-500/20 via-purple-600/10 to-pink-500/20",
      features: ["Payment Gateway Integration", "Inventory Management", "User-Friendly UX", "Analytics & Reporting"],
      accentColor: "purple"
    },
    {
      icon: <LayoutGrid className="w-10 h-10" />,
      title: "CMS Development",
      description: "Empowering you with flexible Content Management Systems for easy content updates, maintenance, and seamless digital storytelling.",
      gradient: "from-yellow-500/20 via-yellow-600/10 to-orange-500/20",
      features: ["WordPress, headless CMS", "Custom Modules", "Intuitive Admin Panel", "SEO Friendly"],
      accentColor: "yellow"
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: "Progressive Web Apps (PWAs)",
      description: "Deliver app-like experiences directly through the browser, offering offline capabilities, fast loading, and cross-platform accessibility.",
      gradient: "from-green-500/20 via-green-600/10 to-emerald-500/20",
      features: ["Offline Access", "Push Notifications", "Fast & Responsive", "Installable on Home Screen"],
      accentColor: "green"
    },
    {
      icon: <HardDrive className="w-10 h-10" />,
      title: "Backend & API Development",
      description: "Building robust, scalable, and secure server-side logic and APIs to power your web applications and integrate disparate systems.",
      gradient: "from-red-500/20 via-red-600/10 to-rose-500/20",
      features: ["Custom API Design", "Database Optimization", "Third-Party Integrations", "Security Protocols"],
      accentColor: "red"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "UI/UX Design & Frontend Dev",
      description: "Crafting aesthetically pleasing and highly intuitive user interfaces paired with seamless frontend development for exceptional user experiences.",
      gradient: "from-teal-500/20 via-teal-600/10 to-blue-500/20",
      features: ["User Research", "Wireframing & Prototyping", "Responsive Design", "Interactive Elements"],
      accentColor: "teal"
    }
  ];

  const techStack: TechStackItem[] = [
    { name: "React", icon: <Code />, category: "Frontend", color: "bg-blue-600/20 text-blue-300 border-blue-500/30", proficiency: 95 },
    { name: "Next.js", icon: <Globe />, category: "Frontend", color: "bg-gray-800/20 text-gray-300 border-gray-600/30", proficiency: 90 },
    { name: "Vue.js", icon: <Code />, category: "Frontend", color: "bg-green-600/20 text-green-300 border-green-500/30", proficiency: 85 },
    { name: "TypeScript", icon: <FileCode />, category: "Frontend", color: "bg-blue-700/20 text-blue-400 border-blue-600/30", proficiency: 92 },
    { name: "Tailwind CSS", icon: <Palette />, category: "Frontend", color: "bg-cyan-600/20 text-cyan-300 border-cyan-500/30", proficiency: 94 },
    { name: "Node.js", icon: <Zap />, category: "Backend", color: "bg-green-700/20 text-green-400 border-green-600/30", proficiency: 88 },
    { name: "Python", icon: <Code />, category: "Backend", color: "bg-blue-800/20 text-blue-400 border-blue-700/30", proficiency: 87 },
    { name: "MongoDB", icon: <Database />, category: "Database", color: "bg-green-500/20 text-green-200 border-green-400/30", proficiency: 83 },
    { name: "PostgreSQL", icon: <Database />, category: "Database", color: "bg-blue-500/20 text-blue-200 border-blue-400/30", proficiency: 85 },
    { name: "AWS", icon: <Cloud />, category: "Cloud & DevOps", color: "bg-orange-400/20 text-orange-100 border-orange-300/30", proficiency: 82 },
    { name: "Docker", icon: <Settings />, category: "Cloud & DevOps", color: "bg-blue-400/20 text-blue-100 border-blue-300/30", proficiency: 80 },
  ];

  const processSteps: ProcessStepData[] = [
    {
      number: 1,
      title: "Discovery & Planning",
      description: "We deeply understand your vision, objectives, and target audience, then craft a detailed project roadmap.",
      icon: <Lightbulb className="w-8 h-8" />,
      duration: "1-2 weeks"
    },
    {
      number: 2,
      title: "Design & Prototyping",
      description: "Creating intuitive UI/UX, wireframes, and interactive prototypes to visualize and refine the user experience.",
      icon: <Palette className="w-8 h-8" />,
      duration: "2-3 weeks"
    },
    {
      number: 3,
      title: "Development & Coding",
      description: "Bringing your vision to life with clean, scalable code using the latest technologies and best practices.",
      icon: <Code className="w-8 h-8" />,
      duration: "4-8 weeks"
    },
    {
      number: 4,
      title: "Testing & Quality Assurance",
      description: "Rigorous testing to ensure your application is robust, bug-free, secure, and performs flawlessly across devices.",
      icon: <CheckCircle className="w-8 h-8" />,
      duration: "1-2 weeks"
    },
    {
      number: 5,
      title: "Deployment & Launch",
      description: "Seamless deployment of your application to production, ensuring a smooth and successful public release.",
      icon: <Rocket className="w-8 h-8" />,
      duration: "1 week"
    },
    {
      number: 6,
      title: "Maintenance & Support",
      description: "Ongoing support, updates, and performance monitoring to keep your web application running optimally and evolving.",
      icon: <Settings className="w-8 h-8" />,
      duration: "Ongoing"
    }
  ];

  const webDifferentiators: DifferentiatorData[] = [
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Security First Approach",
      description: "We build with robust security protocols from the ground up, protecting your data and users against evolving threats.",
      stat: "100%"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Optimized Performance",
      description: "Our solutions are engineered for speed, responsiveness, and scalability, ensuring exceptional user experience under heavy load.",
      stat: "3x Faster"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Client-Centric Approach",
      description: "We work closely with you throughout the process, ensuring your vision is perfectly translated into the final product.",
      stat: "50+ Clients"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Award-Winning Quality",
      description: "Our commitment to excellence has been recognized through multiple industry awards and client testimonials.",
      stat: "15+ Awards"
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "On-Time Delivery",
      description: "We pride ourselves on delivering projects on schedule without compromising quality or attention to detail.",
      stat: "98% On Time"
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: "Results-Driven",
      description: "Every project is focused on achieving measurable business results and maximizing your return on investment.",
      stat: "200% ROI Avg."
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden text-white font-sans">
      {/* Advanced Background Effects */}
      <div className="fixed inset-0 z-0">
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-gray-900 to-gray-950"></div>
        
        {/* Floating Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-gradient-to-r from-violet-600/30 to-purple-600/20 rounded-full blur-3xl animate-orb-float"></div>
        <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-gradient-to-r from-amber-600/20 to-yellow-600/10 rounded-full blur-3xl animate-orb-float-reverse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-600/15 to-blue-600/10 rounded-full blur-3xl animate-pulse"></div>

        {/* Animated Lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent animate-line-sweep"></div>
      </div>

      {/* Enhanced Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-5"
      />

      {/* Enhanced Sparkle Effect */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute bg-gradient-to-r from-yellow-400 to-amber-200 rounded-full animate-sparkle-gold"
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

      {/* Ultra-Modern Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Animated Noise Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
          
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 animate-shimmer"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-20">
          {/* Main Content Container */}
          <div className="relative">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-3 mb-12 px-6 py-4 rounded-full bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 shadow-2xl shadow-purple-500/10 animate-float">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold bg-gradient-to-r from-amber-200 to-yellow-200 bg-clip-text text-transparent">
                  PREMIUM WEB SOLUTIONS
                </span>
              </div>
              <div className="w-px h-4 bg-gray-600/50"></div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="text-sm font-medium text-gray-300">
                  EST. 2024
                </span>
              </div>
            </div>

            {/* Main Heading with Advanced Typography */}
            <div className="relative mb-12">
              {/* Decorative Elements */}
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-2xl animate-rotate-slow"></div>
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-amber-600/10 to-yellow-600/10 rounded-full blur-2xl animate-rotate-slow-reverse"></div>
              
              <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-black mb-8 leading-[0.9] tracking-tight">
                <span className="block">
                  <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
                    DIGITAL
                  </span>
                </span>
                <span className="block relative">
                  <span className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 rounded-lg blur-lg opacity-30 animate-pulse"></span>
                  <span className="relative bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 bg-clip-text text-transparent">
                    EXCELLENCE
                  </span>
                </span>
              </h1>

              {/* Subheading */}
              <div className="max-w-4xl mx-auto">
                <p className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-300 leading-relaxed">
                  Crafting{" "}
                  <span className="relative inline-block">
                    <span className="relative bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent font-semibold">
                      exceptional digital experiences
                    </span>
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-yellow-400 transform scale-x-0 hover:scale-x-100 transition-transform duration-500"></div>
                  </span>{" "}
                  that drive business growth and user engagement
                </p>
              </div>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 relative">
              {/* Primary CTA */}
              <Button 
                className="group relative px-16 py-6 text-xl rounded-2xl font-bold overflow-hidden bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-amber-500/25 border-0"
                onMouseMove={handleMagneticMouseMove} 
                onMouseLeave={handleMagneticMouseLeave}
                asChild
              >
                <a href="/contact">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <Rocket className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                  Start Your Project
                  <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </Button>
              
              {/* Secondary CTA */}
              <Button 
                variant="outline" 
                className="group relative px-12 py-6 text-xl rounded-2xl font-bold border-2 border-gray-600 hover:border-amber-400/50 bg-gray-900/50 backdrop-blur-xl hover:bg-gray-800/30 transition-all duration-500 hover:scale-105 hover:shadow-xl text-white"
                onMouseMove={handleMagneticMouseMove} 
                onMouseLeave={handleMagneticMouseLeave}
                asChild
              >
                <a href="/portfolio">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/10 to-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <LayoutGrid className="mr-3 w-6 h-6 group-hover:scale-110 transition-transform" />
                  View Our Work
                  <div className="ml-2 w-2 h-2 bg-amber-400 rounded-full group-hover:animate-pulse"></div>
                </a>
              </Button>
            </div>

            {/* Enhanced Stats Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto relative">
              {/* Stats Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900/30 to-transparent backdrop-blur-sm rounded-3xl border border-gray-700/50 shadow-2xl"></div>
              
              {[
                { number: "150+", label: "Projects Delivered", icon: <Code className="w-5 h-5" /> },
                { number: "98%", label: "Client Satisfaction", icon: <Star className="w-5 h-5" /> },
                { number: "24/7", label: "Premium Support", icon: <ShieldCheck className="w-5 h-5" /> },
                { number: "50+", label: "Tech Experts", icon: <Users className="w-5 h-5" /> }
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="relative p-6 text-center group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-amber-400/10 to-yellow-400/5 border border-amber-400/20 group-hover:border-amber-400/40 transition-colors duration-300">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors duration-300">
                    {stat.label}
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              ))}
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce mt-20">
              <div className="flex flex-col items-center gap-2">
                <span className="text-sm text-gray-400 font-medium">Explore More</span>
                <div className="w-6 h-10 border-2 border-amber-400/30 rounded-full flex justify-center">
                  <div className="w-1 h-3 bg-gradient-to-b from-amber-400 to-yellow-400 rounded-full mt-2 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-20 opacity-40 animate-float">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-sm"></div>
        </div>
        <div className="absolute bottom-40 left-20 opacity-30 animate-float-reverse">
          <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-sm"></div>
        </div>
        <div className="absolute top-40 left-1/4 opacity-50 animate-float-slow">
          <div className="w-4 h-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full blur-sm"></div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section ref={servicesRef} className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <Badge className="mb-6 bg-gray-900/80 backdrop-blur-sm text-amber-400 border-amber-400/30 px-6 py-3 rounded-full hover:bg-gray-800/80 text-lg font-semibold">
              <Layers className="w-5 h-5 mr-2 animate-bounce" />
              Our Expertise
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
              Premium <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">Web Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Discover our comprehensive suite of web development services designed to elevate your digital presence and drive business growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webServices.map((service, index) => (
              <div
                key={index}
                className="relative group cursor-pointer"
                onMouseEnter={() => handleServiceHover(index)}
                onMouseLeave={() => handleServiceHover(null)}
              >
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-amber-400/50 transition-all duration-500 hover:scale-105 group overflow-hidden h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  
                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-amber-400/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  
                  <CardContent className="p-8 relative z-10 flex flex-col h-full">
                    {/* Icon with enhanced animation */}
                    <div className="mb-6 flex justify-center">
                      <div className={`relative p-4 rounded-2xl bg-gradient-to-br from-${service.accentColor}-500/20 to-${service.accentColor}-600/10 border border-${service.accentColor}-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                        {service.icon}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm leading-relaxed flex-grow mb-6 text-center font-light">
                      {service.description}
                    </p>
                    
                    {/* Enhanced Features List */}
                    <div className="mt-auto pt-6 border-t border-amber-400/10">
                      <p className="text-amber-400 text-sm font-semibold mb-4 text-center">Key Features:</p>
                      <ul className="space-y-3">
                        {service.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center text-sm text-gray-300 group-hover:text-white/80 transition-colors duration-300">
                            <div className="relative mr-3">
                              <CheckCircle className="w-4 h-4 text-amber-400 animate-pulse" />
                              <div className="absolute inset-0 bg-amber-400 rounded-full animate-ping opacity-20" />
                            </div>
                            <span className="font-medium">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Hover Action */}
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                        <ArrowUpRight className="w-5 h-5 text-black" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Technology Stack Section */}
      <section ref={techStackRef} className="py-32 px-4 bg-gray-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 via-purple-500/5 to-blue-400/5 animate-pulse z-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <Badge className="mb-6 bg-gray-900/80 backdrop-blur-sm text-amber-400 border-amber-400/30 px-6 py-3 rounded-full hover:bg-gray-800/80 text-lg font-semibold">
              <Code className="w-5 h-5 mr-2 animate-spin" />
              Technology Stack
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
              Built With <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">Modern Tech</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              We leverage cutting-edge technologies to build scalable, performant, and future-proof web applications.
            </p>
          </div>

          <div className="space-y-16">
            {Object.entries(
              techStack.reduce((acc, tech) => {
                (acc[tech.category] = acc[tech.category] || []).push(tech);
                return acc;
              }, {} as Record<string, TechStackItem[]>)
            ).map(([category, technologies], catIndex) => (
              <div key={category} className="animate-fade-in">
                <h3 className="text-4xl font-black mb-12 text-center bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                  {category}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {technologies.map((tech, techIndex) => (
                    <div
                      key={tech.name}
                      className="group relative"
                    >
                      <div className={`${tech.color} border backdrop-blur-sm rounded-2xl p-6 text-center transition-all duration-500 hover:scale-105 hover:shadow-2xl h-32 flex flex-col justify-between`}>
                        <div className="flex justify-center mb-3">
                          <div className="relative">
                            {tech.icon}
                            <div className="absolute inset-0 bg-current rounded-full opacity-10 animate-ping" />
                          </div>
                        </div>
                        <div className="text-lg font-semibold mb-2">{tech.name}</div>
                        
                        {/* Proficiency Bar */}
                        <div className="w-full bg-white/10 rounded-full h-1.5">
                          <div 
                            className="bg-gradient-to-r from-current to-current/70 h-1.5 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${tech.proficiency}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Differentiators Section */}
      <section ref={differentiatorsRef} className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <Badge className="mb-6 bg-gray-900/80 backdrop-blur-sm text-amber-400 border-amber-400/30 px-6 py-3 rounded-full hover:bg-gray-800/80 text-lg font-semibold">
              <Star className="w-5 h-5 mr-2 animate-pulse" />
              Why Choose Godsy
            </Badge>
            <h2 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
              Our <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">Competitive Edge</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              We go beyond traditional web development to deliver exceptional value and outstanding results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webDifferentiators.map((differentiator, index) => (
              <div key={index} className="group">
                <Card className="bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-amber-400/50 transition-all duration-500 hover:scale-105 overflow-hidden h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  <CardContent className="p-8 relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-400/20 to-yellow-400/10 border border-amber-400/30 group-hover:scale-110 transition-transform duration-500">
                        {differentiator.icon}
                      </div>
                      {differentiator.stat && (
                        <div className="text-3xl font-black bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                          {differentiator.stat}
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                      {differentiator.title}
                    </h3>
                    
                    <p className="text-gray-300 leading-relaxed font-light">
                      {differentiator.description}
                    </p>

                    {/* Hover Effect Line */}
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-400 group-hover:w-full transition-all duration-500" />
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section ref={ctaRef} className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 via-purple-500/5 to-yellow-400/5 animate-pulse z-0" />
        
        {/* Floating elements */}
        <div className="absolute top-1/4 left-[5%] w-32 h-32 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full animate-bounce blur-xl opacity-60" />
        <div className="absolute bottom-1/4 right-[5%] w-40 h-40 bg-gradient-to-br from-purple-400/20 to-transparent rounded-full animate-bounce blur-xl opacity-60" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce mb-12">
            <div className="relative inline-block">
              <Rocket className="w-32 h-32 text-amber-400 animate-bounce" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-ping" />
            </div>
          </div>

          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-12 bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
            Let's Build <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">Together</span>
          </h2>

          <p className="text-2xl md:text-3xl text-gray-300 mb-16 leading-relaxed max-w-4xl mx-auto font-light">
            Ready to transform your digital presence? Let's discuss your project and create something extraordinary.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-black px-16 py-8 text-2xl rounded-3xl font-black transition-all duration-300 hover:scale-105 group relative overflow-hidden border-0"
              onMouseMove={handleMagneticMouseMove} 
              onMouseLeave={handleMagneticMouseLeave}
              asChild
            >
              <a href="/contact">
                <MessageCircle className="mr-4 w-8 h-8 group-hover:animate-bounce" />
                Start Your Journey
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </a>
            </Button>
          </div>

          {/* Enhanced Contact Options */}
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <a 
              href="mailto:techgodsy@gmail.com" 
              className="group flex items-center justify-center text-xl text-gray-300 hover:text-amber-400 transition-all duration-300 bg-gray-900/50 backdrop-blur-sm px-8 py-6 rounded-2xl border border-gray-700 hover:border-amber-400/50 hover:scale-105"
              onMouseMove={handleMagneticMouseMove} 
              onMouseLeave={handleMagneticMouseLeave}
            >
              <Mail className="w-6 h-6 mr-4 text-amber-400 animate-pulse" />
              <span className="font-semibold">techgodsy@gmail.com</span>
            </a>
            
            <a 
              href="tel:+918093237123" 
              className="group flex items-center justify-center text-xl text-gray-300 hover:text-amber-400 transition-all duration-300 bg-gray-900/50 backdrop-blur-sm px-8 py-6 rounded-2xl border border-gray-700 hover:border-amber-400/50 hover:scale-105"
              onMouseMove={handleMagneticMouseMove} 
              onMouseLeave={handleMagneticMouseLeave}
            >
              <Phone className="w-6 h-6 mr-4 text-amber-400 animate-pulse" />
              <span className="font-semibold">+91 80932 37123</span>
            </a>
          </div>
        </div>
      </section>

      {/* Custom CSS for advanced animations */}
      <style >{`
        @keyframes orb-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes orb-float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-180deg); }
        }
        
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes rotate-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes line-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        @keyframes sparkle-gold {
          0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1) rotate(180deg); }
        }
        
        .animate-orb-float {
          animation: orb-float 8s ease-in-out infinite;
        }
        
        .animate-orb-float-reverse {
          animation: orb-float-reverse 8s ease-in-out infinite;
        }
        
        .animate-rotate-slow {
          animation: rotate-slow 20s linear infinite;
        }
        
        .animate-rotate-slow-reverse {
          animation: rotate-slow-reverse 20s linear infinite;
        }
        
        .animate-line-sweep {
          animation: line-sweep 8s linear infinite;
        }
        
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        
        .animate-sparkle-gold {
          animation: sparkle-gold 2s ease-in-out infinite;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-reverse {
          animation: float-reverse 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        
        .animate-fade-in {
          animation: fadeIn 1s ease-in;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default WebDevelopment;