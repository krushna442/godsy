import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, Palmtree, Anchor, Coffee, Flower2, TrendingUp, Monitor
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Pearl & Lotus" Background
const PearlAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[85vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ocean Waves */}
    <path d="M0 700C150 700 150 600 300 600C450 600 450 700 600 700" stroke="url(#goldGradient)" strokeWidth="2" fill="none" />
    <path d="M0 750C150 750 150 650 300 650C450 650 450 750 600 750" stroke="url(#goldGradient)" strokeWidth="2" fill="none" opacity="0.5" />
    
    {/* Lotus/Pearl Geometry */}
    <path d="M300 500C300 500 400 300 300 100C200 300 300 500 300 500Z" fill="url(#goldGradient)" fillOpacity="0.2" />
    <circle cx="300" cy="300" r="50" fill="url(#goldGradient)" className="animate-pulse" />
    
    {/* Rays */}
    <path d="M300 100L450 50" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="5 5" />
    <path d="M300 100L150 50" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="5 5" />
    
    <defs>
      <linearGradient id="goldGradient" x1="300" y1="0" x2="300" y2="800" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Colombo Tech Vibes)
const TechMarquee = () => {
  const techs = ["Port City Colombo", "Apparel Tech", "Virtusa", "99x", "SLASSCOM", "AgriTech", "FinTech", "React", "AWS APAC", "Python", "Tourism Tech"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Flower2 className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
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

const SriLankaLocationPage = () => {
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
  const localContact = { name: "Nimal Perera", email: "srilanka@godsy.com", phone: "+94 11 200 8888" };
  
  const cities = [
    { 
      name: "Colombo", 
      icon: <Building className="w-6 h-6" />, // Using standard Lucide Building icon
      focus: "Commerce & Tech", 
      desc: "The commercial heartbeat. We partner with conglomerates in World Trade Center and startups in Port City to drive fintech and logistics innovation." 
    },
    { 
      name: "Kandy", 
      icon: <Landmark className="w-6 h-6" />, 
      focus: "Knowledge & Heritage", 
      desc: "Leveraging the talent pool from Peradeniya to build knowledge-based systems and educational technology platforms." 
    },
    { 
      name: "Galle", 
      icon: <Anchor className="w-6 h-6" />, 
      focus: "Tourism & Creative", 
      desc: "Empowering the Southern coast with hospitality booking engines, digital nomad infrastructure, and creative design services." 
    },
    { 
      name: "Jaffna", 
      icon: <Code className="w-6 h-6" />, 
      focus: "Emerging Tech", 
      desc: "Supporting the northern tech renaissance with software engineering hubs and remote development teams." 
    },
  ];

  const services = [
    {
      title: "Apparel & Manufacturing Tech",
      desc: "Advanced ERPs and IoT solutions for Sri Lanka's world-class garment industry (MAS, Brandix ecosystems). Optimization from factory floor to export.",
      icon: <Briefcase className="w-10 h-10 text-primary" />,
      tags: ["ERP", "Supply Chain", "IoT"]
    },
    {
      title: "Tourism 2.0 Digitalization",
      desc: "Immersive VR tours, seamless booking gateways, and AI-driven travel itineraries to revitalize the island's hospitality sector.",
      icon: <Palmtree className="w-10 h-10 text-primary" />,
      tags: ["Booking Engines", "VR/AR"]
    },
    {
      title: "Tea & AgriTech",
      desc: "Blockchain traceability for Ceylon Tea. From the hill country plantations to the global cup, ensuring authenticity and premium value.",
      icon: <Coffee className="w-10 h-10 text-primary" />,
      tags: ["Traceability", "AgriTech"]
    },
    {
      title: "BPO & Remote Teams",
      desc: "Access Sri Lanka's high-literacy, English-speaking talent pool. We build dedicated remote engineering teams that integrate seamlessly.",
      icon: <Users className="w-10 h-10 text-primary" />,
      tags: ["Staff Augmentation", "Remote"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-teal-900/20 via-background to-background z-0"></div>
        <PearlAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">Sri Lanka Division</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              AYUBOWAN <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                FUTURE.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy empowers the <span className="text-white font-bold">Pearl of the Indian Ocean</span> with world-class digital infrastructure. Blending island ingenuity with global tech standards.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                Island Portfolio
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Emerald Isle" */}
          <div className="relative hidden lg:block h-[650px] w-full animate-float">
             {/* Lotus Pattern Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '100s'}}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-dashed border-teal-500/20 rounded-full animate-spin-slow" style={{animationDuration: '60s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/9/96/Sri_Lanka_location_map.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
             
             {/* Interactive Points */}
             <div className="absolute top-[60%] left-[35%] group cursor-pointer"> {/* Colombo */}
                <div className="w-5 h-5 bg-gradient-to-r from-primary to-teal-400 rounded-full shadow-[0_0_30px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-8 -mt-6 glass-strong px-4 py-2 rounded-r-full border-l-2 border-primary text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   Colombo Tech City
                </div>
             </div>
             
             <div className="absolute top-[62%] left-[45%] group cursor-pointer"> {/* Kandy */}
                <div className="w-3 h-3 bg-teal-500 rounded-full shadow-[0_0_20px_5px_rgba(20,184,166,0.6)] animate-pulse" style={{animationDelay: '1.5s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY SRI LANKA --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Resilience Meets <span className="text-gradient-gold">Innovation</span></h2>
            <p className="text-gray-400 text-lg">
              We leverage Sri Lanka's high literacy, adaptability, and rapidly growing tech ecosystem to build solutions that compete on the global stage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Lion Spirit", icon: <Flag className="w-8 h-8" />, desc: "Fearless innovation. We tackle complex challenges with the determination and pride that defines the nation." },
              { title: "Cost-Effective Excellence", icon: <TrendingUp className="w-8 h-8" />, desc: "Get premium, Silicon Valley-grade code without the exorbitant price tag, leveraging the Colombo advantage." },
              { title: "Hospitality in Service", icon: <HeartIcon className="w-8 h-8" />, desc: "The famous Sri Lankan hospitality extends to our support. We care deeply about your project's success." }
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
                 <Palmtree className="w-5 h-5 text-primary" />
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Island-Wide Coverage</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">Democratic Republic</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Point Pedro to Dondra Head</p>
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
                  <div className="absolute top-0 right-0 w-64 h-64 bg-teal-900/20 rounded-full blur-[80px]"></div>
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
                           <div className="h-full w-full bg-gradient-to-r from-teal-500 to-primary animate-loading-bar"></div>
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
                   <Monitor className="w-24 h-24 text-primary" />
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
         {/* Sri Lanka Flag Stylized Background Colors */}
         <div className="absolute inset-0 flex">
            <div className="w-1/5 h-full flex flex-col">
                 <div className="h-full w-1/2 bg-teal-900/20"></div> {/* Green Strip */}
                 <div className="h-full w-1/2 bg-orange-900/20"></div> {/* Orange Strip */}
            </div>
            <div className="w-4/5 h-full bg-red-900/20"></div> {/* Maroon */}
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-yellow-600 rounded-full mb-8 shadow-glow">
               <Anchor className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Let's Build the <span className="text-gradient-gold">New Ceylon.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy for world-class digital solutions grounded in Sri Lankan values.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">Country Manager</div>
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

// Helper Icon
const Building = ({className}:{className?:string}) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
)

const HeartIcon = ({className}:{className?:string}) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
)

export default SriLankaLocationPage;