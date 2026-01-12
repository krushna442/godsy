import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, Zap, Server, ShieldCheck, 
  ArrowRight, Star, Flag, Monitor, DollarSign, Layout, Lightbulb
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Liberty & Stripes" Background
const LibertyAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[90vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Abstract Rays (Liberty Crown) */}
    <path d="M400 800L500 100L550 800" fill="url(#usGradient)" fillOpacity="0.4" />
    <path d="M400 800L650 200L700 800" fill="url(#usGradient)" fillOpacity="0.3" />
    <path d="M400 800L300 200L200 800" fill="url(#usGradient)" fillOpacity="0.3" />
    <path d="M400 800L100 300L50 800" fill="url(#usGradient)" fillOpacity="0.2" />
    {/* Stripes Effect */}
    <rect x="0" y="700" width="800" height="20" fill="url(#usGradient)" fillOpacity="0.1" />
    <rect x="0" y="740" width="800" height="20" fill="url(#usGradient)" fillOpacity="0.1" />
    <rect x="0" y="780" width="800" height="20" fill="url(#usGradient)" fillOpacity="0.1" />
    <defs>
      <linearGradient id="usGradient" x1="400" y1="0" x2="400" y2="800" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Silicon Valley Vibes)
const TechMarquee = () => {
  const techs = ["React", "AWS US-East", "Salesforce", "Python", "Docker", "Kubernetes", "HubSpot", "Google Cloud", "Next.js", "Stripe", "AI/ML"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Star className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
            <span className="text-lg font-bold text-white/30 uppercase tracking-widest group-hover:text-white transition-colors font-mono">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

const USALocationPage = () => {
  const [activeCity, setActiveCity] = useState<number>(0);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);

  // Mouse Magnet Logic
  const handleMagnetic = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  // Sparkles Effect
  useEffect(() => {
    setSparkles(Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
    })));
  }, []);

  // --- DATA ---
  const localContact = { name: "Sarah Jenkins", email: "usa@godsy.com", phone: "+1 (415) 555-0199" };
  
  const cities = [
    { 
      name: "New York", 
      icon: <DollarSign className="w-6 h-6" />, 
      focus: "Finance & Enterprise", 
      desc: "Serving Wall Street and Fortune 500s with high-frequency trading platforms, secure data lakes, and enterprise-grade infrastructure." 
    },
    { 
      name: "San Francisco", 
      icon: <Code className="w-6 h-6" />, 
      focus: "Tech & Innovation", 
      desc: "Partnering with Silicon Valley startups to build MVP-to-IPO ready SaaS products, leveraging bleeding-edge AI and Cloud stacks." 
    },
    { 
      name: "Austin", 
      icon: <Rocket className="w-6 h-6" />, 
      focus: "Growth & Scale", 
      desc: "Supporting the 'Silicon Hills' boom with scalable e-commerce solutions and rapid digital transformation strategies." 
    },
    { 
      name: "Chicago", 
      icon: <Briefcase className="w-6 h-6" />, 
      focus: "Logistics & Manufacturing", 
      desc: "Digitalizing the supply chain heartland with IoT dashboards, inventory systems, and legacy software modernization." 
    },
  ];

  const services = [
    {
      title: "Compliance & Security (CCPA/ADA)",
      desc: "We ensure your digital assets meet strict US regulations, including WCAG 2.1 (ADA) accessibility standards and CCPA data privacy laws.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      tags: ["WCAG 2.1", "SOC2 Ready", "CCPA"]
    },
    {
      title: "Silicon Valley Engineering",
      desc: "Access top-tier React, Node.js, and Python talent without the Bay Area overhead. Scalable architectures built for millions of users.",
      icon: <Monitor className="w-10 h-10 text-primary" />,
      tags: ["React", "Microservices", "Scalability"]
    },
    {
      title: "US-Based Cloud Hosting",
      desc: "Optimized deployment on AWS US-East (N. Virginia) and US-West (Oregon) regions for lowest latency and data sovereignty.",
      icon: <Server className="w-10 h-10 text-primary" />,
      tags: ["AWS", "Azure", "Low Latency"]
    },
    {
      title: "Enterprise UX/UI Design",
      desc: "Award-winning interfaces designed for the discerning American consumer. Mobile-first, fast, and conversion-optimized.",
      icon: <Layout className="w-10 h-10 text-primary" />,
      tags: ["Figma", "User Centric", "Modern"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-background to-background z-0"></div>
        <LibertyAbstract />
        
        {/* Floating Particles */}
        <div className="fixed inset-0 pointer-events-none z-10">
          {sparkles.map((s) => (
            <div key={s.id} className="absolute bg-primary/40 rounded-full animate-pulse" 
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}px`, height: `${s.size}px`, animationDelay: `${s.delay}s` }} />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-20 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors">
              <Flag className="w-4 h-4 text-primary fill-primary" />
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">United States Division</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              AMERICAN <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                AMBITION.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy empowers US enterprises with <span className="text-white font-bold">digital infrastructure</span> built for speed, scale, and the relentless pursuit of innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Schedule Consultation <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                View US Case Studies
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization */}
          <div className="relative hidden lg:block h-[700px] w-full animate-float">
             {/* Glowing Orbs representing hubs */}
             <div className="absolute top-[30%] right-[20%] w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_5px_rgba(245,158,11,0.8)] animate-pulse"></div> {/* NY */}
             <div className="absolute top-[35%] left-[10%] w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_5px_rgba(245,158,11,0.8)] animate-pulse" style={{animationDelay: '1s'}}></div> {/* SF */}
             <div className="absolute bottom-[20%] left-[45%] w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_5px_rgba(245,158,11,0.8)] animate-pulse" style={{animationDelay: '0.5s'}}></div> {/* Austin */}

             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/1/1a/Blank_US_Map_%28states_only%29.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"></div>
             
             {/* Floating Glass Card */}
             <div className="absolute bottom-20 right-10 glass-strong p-6 rounded-2xl border border-primary/30 animate-bounce-in max-w-xs">
                <div className="flex items-center gap-4 mb-3">
                   <div className="p-3 bg-primary/20 rounded-full text-primary"><Zap className="w-6 h-6" /></div>
                   <div>
                      <div className="text-2xl font-bold text-white">Faster</div>
                      <div className="text-xs text-gray-400 uppercase">Than Competitors</div>
                   </div>
                </div>
                <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                   <div className="h-full w-[90%] bg-primary animate-pulse"></div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY USA --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Engineered for the <span className="text-gradient-gold">American Standard</span></h2>
            <p className="text-gray-400 text-lg">
              In a market defined by competition, "good enough" doesn't cut it. We deliver pixel-perfect design, bulletproof security, and scalability that handles Super Bowl traffic.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Velocity & Agile", icon: <Rocket className="w-8 h-8" />, desc: "We work in 2-week sprints aligned with US time zones. Rapid prototyping to get you to market before the competition." },
              { title: "Data Sovereignty", icon: <ShieldCheck className="w-8 h-8" />, desc: "Your data stays where it belongs. We architect compliant storage solutions strictly within US borders." },
              { title: "Innovation Partner", icon: <Lightbulb className="w-8 h-8" />, desc: "We don't just take orders. We bring proactive ideas, leveraging AI and Machine Learning to give you an edge." }
            ].map((item, idx) => (
              <div key={idx} className="group p-10 rounded-2xl glass border border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 border border-white/10 group-hover:bg-primary group-hover:text-black transition-all shadow-lg">
                    {React.cloneElement(item.icon as React.ReactElement, { className: "w-8 h-8" })}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COAST TO COAST HUBS (Interactive) --- */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <MapPin className="w-5 h-5 text-primary" />
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Coast to Coast</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">Regional <span className="text-white">Expertise</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Localized strategies for</p>
               <p className="text-xl font-bold text-white">Every Major Market</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Navigation Tabs */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {cities.map((city, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveCity(idx)}
                  className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border relative overflow-hidden group ${activeCity === idx ? 'bg-white/10 border-primary/50' : 'bg-transparent border-white/5 hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`p-3 rounded-lg transition-colors ${activeCity === idx ? 'bg-primary text-black' : 'bg-white/5 text-gray-400 group-hover:text-white'}`}>
                      {city.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold ${activeCity === idx ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>{city.name}</h3>
                    </div>
                    {activeCity === idx && <ArrowRight className="w-5 h-5 text-primary animate-pulse-horizontal" />}
                  </div>
                </div>
              ))}
            </div>

            {/* Content Display Area */}
            <div className="lg:col-span-8">
               <div className="h-full glass-strong rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden flex flex-col justify-center animate-fade-in">
                  {/* Decorative Background for Card */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>

                  <div className="relative z-10">
                     <div className="inline-block px-4 py-1 rounded-full border border-primary/30 text-primary text-sm font-bold uppercase mb-6 bg-primary/5">
                        {cities[activeCity].focus}
                     </div>
                     <h3 className="text-5xl md:text-7xl font-black text-white mb-6">
                        {cities[activeCity].name}
                     </h3>
                     <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8">
                        {cities[activeCity].desc}
                     </p>
                     
                     <div className="flex items-center gap-4">
                        <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                           <div className="h-full w-1/3 bg-primary animate-loading-bar"></div>
                        </div>
                        <span className="text-xs text-gray-500 font-mono uppercase">Live Data Connection</span>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-24 bg-dark-lighter">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group relative bg-background rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-luxury overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <Star className="w-24 h-24 text-primary" />
                </div>
                
                <div className="flex flex-col sm:flex-row items-start gap-6 relative z-10">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 group-hover:scale-110 transition-transform shadow-lg shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{service.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-xs font-bold px-3 py-1 rounded-full bg-primary/5 border border-primary/20 text-primary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 relative overflow-hidden">
         {/* American Flag Stylized Background */}
         <div className="absolute inset-0 flex">
            <div className="w-1/2 h-full bg-blue-900/10"></div>
            <div className="w-1/2 h-full bg-red-900/10"></div>
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-yellow-600 rounded-full mb-8 shadow-glow">
               <Rocket className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Accelerate Your <span className="text-gradient-gold">American Dream</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Don't let legacy tech hold you back. Partner with the team that speaks the language of growth, scale, and success.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">US Growth Lead</div>
                    <div className="text-lg font-bold text-white">{localContact.name}</div>
                  </div>
               </div>

               <div className="w-px h-12 bg-white/10 hidden md:block"></div>

               <div className="flex gap-4 w-full md:w-auto">
                  <a href={`mailto:${localContact.email}`} className="flex-1 md:flex-none btn-gold-gradient text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg text-center">
                    Email Sales
                  </a>
                  <a href={`tel:${localContact.phone}`} className="flex-1 md:flex-none px-8 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" /> Call Now
                  </a>
               </div>
            </div>
            
            <div className="mt-10 flex justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {/* Placeholder for trusted partner logos/badges if you have them */}
               <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" /> SOC2 Compliant
               </div>
               <div className="w-px h-4 bg-gray-700"></div>
               <div className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest">
                  <Star className="w-4 h-4" /> 5-Star Rated
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default USALocationPage;