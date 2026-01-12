import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, Coffee, Palmtree, Ship, Smartphone, Layers, Zap
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Batik & Borobudur" Background
const NusantaraAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[85vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Borobudur Stupa Shapes */}
    <path d="M400 500 C 350 500, 350 400, 400 350 C 450 400, 450 500, 400 500 Z" fill="url(#goldGradient)" />
    <path d="M400 350 L 400 300" stroke="url(#goldGradient)" strokeWidth="4" />
    
    <path d="M250 550 C 200 550, 200 450, 250 400 C 300 450, 300 550, 250 550 Z" fill="url(#goldGradient)" fillOpacity="0.5" />
    <path d="M550 550 C 500 550, 500 450, 550 400 C 600 450, 600 550, 550 550 Z" fill="url(#goldGradient)" fillOpacity="0.5" />

    {/* Batik Parang (Wave) Patterns */}
    <path d="M0 600 Q 100 500 200 600 T 400 600 T 600 600 T 800 600" stroke="url(#goldGradient)" strokeWidth="2" fill="none" opacity="0.3" />
    <path d="M0 550 Q 100 450 200 550 T 400 550 T 600 550 T 800 550" stroke="url(#goldGradient)" strokeWidth="2" fill="none" opacity="0.2" />
    
    {/* Digital Nodes */}
    <circle cx="400" cy="300" r="10" fill="#F59E0B" className="animate-ping" />
    
    <defs>
      <linearGradient id="goldGradient" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Jakarta Unicorn Vibes)
const TechMarquee = () => {
  const techs = ["GoTo Ecosystem", "Tokopedia API", "Traveloka", "Sharia FinTech", "Flutter", "React Native", "AWS Jakarta", "GCP Indonesia", "Super Apps", "OVO Integration"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Layers className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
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

const IndonesiaLocationPage = () => {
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
  const localContact = { name: "Aisha Rahman", email: "indonesia@godsy.com", phone: "+62 21 5000 8888" };
  
  const cities = [
    { 
      name: "Jakarta", 
      icon: <Landmark className="w-6 h-6" />, 
      focus: "Unicorn HQ", 
      desc: "The 'Big Durian'. We partner with SCBD conglomerates and South Jakarta startups to build the next generation of Super Apps." 
    },
    { 
      name: "Bali", 
      icon: <Palmtree className="w-6 h-6" />, 
      focus: "Silicon Bali", 
      desc: "Supporting the world's premier digital nomad hub in Canggu and Ubud with remote team infrastructure and creative tech." 
    },
    { 
      name: "Bandung", 
      icon: <Code className="w-6 h-6" />, 
      focus: "Creative Tech", 
      desc: "Leveraging the talent from ITB to drive innovation in AI, IoT, and creative software design in the 'Paris van Java'." 
    },
    { 
      name: "Surabaya", 
      icon: <Ship className="w-6 h-6" />, 
      focus: "Maritime & Trade", 
      desc: "Digitizing the logistics backbone of the East. Smart port solutions and supply chain tracking for the archipelago." 
    },
  ];

  const services = [
    {
      title: "Super App Development",
      desc: "Architecting massive, multi-service ecosystems similar to Gojek/Grab. Seamless integration of payment, ride-hailing, and food delivery.",
      icon: <Smartphone className="w-10 h-10 text-primary" />,
      tags: ["Microservices", "High Scale"]
    },
    {
      title: "Sharia FinTech",
      desc: "Building ethical, Sharia-compliant financial platforms. P2P lending and investment apps tailored for the world's largest Muslim population.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      tags: ["Islamic Finance", "OJK Compliant"]
    },
    {
      title: "Archipelago Logistics",
      desc: "Solving the 17,000-island challenge. Route optimization algorithms and warehouse management systems for last-mile delivery.",
      icon: <MapPin className="w-10 h-10 text-primary" />,
      tags: ["Supply Chain", "Geolocation"]
    },
    {
      title: "SME Digitalization (UMKM)",
      desc: "Empowering 'Warungs' and local businesses with POS systems, digital bookkeeping (Kasir), and e-commerce onboarding.",
      icon: <ShoppingCart className="w-10 h-10 text-primary" />,
      tags: ["UMKM Go Digital", "POS"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-red-900/20 via-background to-background z-0"></div>
        <NusantaraAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">Indonesia Division</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              NUSANTARA <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-red-300 to-primary animate-glow-pulse-text">
                RISING.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy empowers the <span className="text-white font-bold">Emerald of the Equator</span>. 
              We build the digital bridges connecting 17,000 islands to the global economy.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Maju Bersama (Let's Go) <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                Local Case Studies
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Archipelago" */}
          <div className="relative hidden lg:block h-[650px] w-full animate-float">
             {/* Ring of Fire Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] border border-primary/10 rounded-[100%] animate-spin-slow" style={{animationDuration: '80s'}}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[400px] border border-dashed border-red-500/20 rounded-[100%] animate-spin-slow" style={{animationDuration: '60s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/0/03/Indonesia_location_map.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
             
             {/* Interactive Points */}
             <div className="absolute top-[65%] left-[30%] group cursor-pointer"> {/* Jakarta */}
                <div className="w-5 h-5 bg-gradient-to-r from-primary to-red-500 rounded-full shadow-[0_0_30px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-8 -mt-6 glass-strong px-4 py-2 rounded-r-full border-l-2 border-primary text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   Jakarta HQ
                </div>
             </div>
             
             <div className="absolute top-[70%] left-[50%] group cursor-pointer"> {/* Bali */}
                <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_20px_5px_rgba(34,197,94,0.6)] animate-pulse" style={{animationDelay: '1.5s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY INDONESIA --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Gotong Royong <span className="text-gradient-gold">Innovation</span></h2>
            <p className="text-gray-400 text-lg">
              We embody the spirit of "Gotong Royong" (Mutual Cooperation). We don't just work *for* you; we work *with* you to build the digital future of Indonesia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Hyper-Localization", icon: <Flag className="w-8 h-8" />, desc: "We understand the diversity of the market. From Bahasa Indonesia localization to cultural nuances in UX design." },
              { title: "Mobile-First Nation", icon: <Smartphone className="w-8 h-8" />, desc: "Indonesia is mobile-first. We build lightweight, high-performance PWA and Native apps optimized for local data networks." },
              { title: "Scale & Speed", icon: <Zap className="w-8 h-8" />, desc: "Ready for the traffic of 270 million people. Our scalable cloud architectures ensure you stay online during Harbolnas." }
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
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Strategic Presence</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">Archipelago</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Sabang to Merauke</p>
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
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-900/20 rounded-full blur-[80px]"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>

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
                           <div className="h-full w-full bg-gradient-to-r from-red-500 to-primary animate-loading-bar"></div>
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
                   <Layers className="w-24 h-24 text-primary" />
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
         {/* Indonesia Flag Stylized Background Colors */}
         <div className="absolute inset-0 flex flex-col">
            <div className="h-1/2 w-full bg-red-900/20"></div> {/* Red Top */}
            <div className="h-1/2 w-full bg-white/5"></div>   {/* White Bottom */}
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-red-600 rounded-full mb-8 shadow-glow">
               <Coffee className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Let's Digitalize <span className="text-gradient-gold">Indonesia.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy to build technology that serves the unique needs of the archipelago.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">Country Director</div>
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

export default IndonesiaLocationPage;