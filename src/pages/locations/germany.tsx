import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, Settings, Factory, Cpu, Euro, Leaf
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Precision & Gears" Background
const IndustrieAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[85vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Gear Shapes */}
    <path d="M400 300 L450 300 L460 320 L480 320 L490 300 L540 300 L550 350 L530 370 L530 390 L550 410 L540 460 L490 460 L480 440 L460 440 L450 460 L400 460 L390 410 L410 390 L410 370 L390 350 Z" fill="url(#goldGradient)" className="animate-spin-slow" style={{transformOrigin: '470px 380px', animationDuration: '20s'}} />
    <circle cx="470" cy="380" r="30" fill="#111" />
    
    {/* Bauhaus Lines */}
    <rect x="100" y="100" width="20" height="600" fill="url(#goldGradient)" opacity="0.3" />
    <rect x="140" y="200" width="10" height="500" fill="url(#goldGradient)" opacity="0.5" />
    <path d="M0 500 H800" stroke="url(#goldGradient)" strokeWidth="2" />
    
    {/* Circuit Nodes */}
    <circle cx="110" cy="300" r="5" fill="#F59E0B" className="animate-ping" />
    <circle cx="145" cy="500" r="5" fill="#F59E0B" className="animate-ping" style={{animationDelay: '1s'}} />
    
    <defs>
      <linearGradient id="goldGradient" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Berlin/Munich Tech Vibes)
const TechMarquee = () => {
  const techs = ["Industrie 4.0", "DSGVO Compliant", "SAP Integration", "Siemens IoT", "Python", "Rust", "Angular", "AWS Frankfurt", "Automotive OS", "Green Tech"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Settings className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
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

const GermanyLocationPage = () => {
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
  const localContact = { name: "Dr. Klaus Müller", email: "germany@godsy.com", phone: "+49 30 1234 5678" };
  
  const cities = [
    { 
      name: "Berlin", 
      icon: <Rocket className="w-6 h-6" />, 
      focus: "Silicon Allee", 
      desc: "The startup capital. We partner with disruptors in Mitte and Kreuzberg to build scalable SaaS and FinTech unicorns." 
    },
    { 
      name: "Munich", 
      icon: <Factory className="w-6 h-6" />, 
      focus: "Deep Tech & Auto", 
      desc: "Powering Bavaria's industrial giants with IoT, embedded systems, and automotive software solutions." 
    },
    { 
      name: "Frankfurt", 
      icon: <Euro className="w-6 h-6" />, 
      focus: "FinTech & Data", 
      desc: "Secure, low-latency infrastructure for the financial heart of the EU. Cloud connectivity via DE-CIX." 
    },
    { 
      name: "Hamburg", 
      icon: <Globe className="w-6 h-6" />, 
      focus: "Logistics & Media", 
      desc: "Digitalizing the port city with smart logistics tracking and media content delivery platforms." 
    },
  ];

  const services = [
    {
      title: "Industrie 4.0 Solutions",
      desc: "Connecting machines, data, and people. We build digital twins and predictive maintenance systems for smart factories.",
      icon: <Factory className="w-10 h-10 text-primary" />,
      tags: ["IoT", "Smart Factory"]
    },
    {
      title: "DSGVO (GDPR) Compliance",
      desc: "Software engineered with 'Privacy by Design'. We ensure strict adherence to German data protection laws and server residency.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      tags: ["Data Privacy", "Compliance"]
    },
    {
      title: "Automotive Software",
      desc: "Embedded systems and infotainment apps for the next generation of electric and autonomous vehicles.",
      icon: <Cpu className="w-10 h-10 text-primary" />,
      tags: ["Embedded", "EV Tech"]
    },
    {
      title: "Green Tech Engineering",
      desc: "Sustainable code and energy-efficient cloud architectures supporting Germany's Energiewende (Energy Transition).",
      icon: <Leaf className="w-10 h-10 text-primary" />,
      tags: ["Sustainability", "Clean Code"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-yellow-900/20 via-background to-background z-0"></div>
        <IndustrieAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">Germany Headquarters</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              DIGITAL <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                PRÄZISION.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy delivers <span className="text-white font-bold">Engineering Excellence</span> for the European economic powerhouse. Reliability, security, and innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Starten Sie Jetzt <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                DACH Projects
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Federal Republic" */}
          <div className="relative hidden lg:block h-[650px] w-full animate-float">
             {/* Gear Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border-2 border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '40s'}}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-dashed border-yellow-500/20 rounded-full animate-spin-slow" style={{animationDuration: '30s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/72/Germany_location_map.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
             
             {/* Interactive Points */}
             <div className="absolute top-[30%] left-[65%] group cursor-pointer"> {/* Berlin */}
                <div className="w-5 h-5 bg-gradient-to-r from-primary to-red-500 rounded-full shadow-[0_0_30px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-8 -mt-6 glass-strong px-4 py-2 rounded-r-full border-l-2 border-primary text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   Berlin Tech Hub
                </div>
             </div>
             
             <div className="absolute top-[75%] left-[55%] group cursor-pointer"> {/* Munich */}
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_20px_5px_rgba(59,130,246,0.6)] animate-pulse" style={{animationDelay: '1.5s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY GERMANY --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">German <span className="text-gradient-gold">Standards</span></h2>
            <p className="text-gray-400 text-lg">
              We understand that "Made in Germany" is a promise of quality. We match that promise with rigorous testing, documentation, and reliable support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Gründlichkeit (Thoroughness)", icon: <Settings className="w-8 h-8" />, desc: "We don't cut corners. Every line of code is reviewed, tested, and documented to ensure long-term maintainability." },
              { title: "Mittelstand Focus", icon: <Factory className="w-8 h-8" />, desc: "Specialized solutions for the backbone of the German economy—SMEs looking to digitize their operations." },
              { title: "Data Sovereignty", icon: <ShieldCheck className="w-8 h-8" />, desc: "Your data stays in the EU. We use compliant data centers (Frankfurt/Paris) to meet all legal requirements." }
            ].map((item, idx) => (
              <div key={idx} className="group p-10 rounded-2xl glass border border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 border border-white/10 group-hover:bg-primary group-hover:text-black transition-all shadow-lg">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CITY HUBS (Interactive Grid) --- */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Noise Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                 <MapPin className="w-5 h-5 text-primary" />
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Bundesländer Coverage</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">Federal Republic</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Hamburg to Munich</p>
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
                  <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-900/20 rounded-full blur-[80px]"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-900/20 rounded-full blur-[80px]"></div>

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
                           <div className="h-full w-full bg-gradient-to-r from-yellow-500 via-red-500 to-black animate-loading-bar"></div>
                        </div>
                        <span className="text-xs text-gray-500 font-mono uppercase">Hub Active</span>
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
                   <Settings className="w-24 h-24 text-primary" />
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
         {/* Germany Flag Stylized Background Colors */}
         <div className="absolute inset-0 flex flex-col">
            <div className="h-1/3 w-full bg-black"></div>
            <div className="h-1/3 w-full bg-red-900/20"></div>
            <div className="h-1/3 w-full bg-yellow-600/20"></div>
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-yellow-600 rounded-full mb-8 shadow-glow">
               <Code className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Lassen Sie uns <span className="text-gradient-gold">Digitalisieren.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy for precision-engineered digital success.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">DACH Director</div>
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
          </div>
        </div>
      </section>

    </div>
  );
};

export default GermanyLocationPage;