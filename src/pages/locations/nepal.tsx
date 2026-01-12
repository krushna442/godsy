import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, Mountain, Tent, Smartphone, Cpu, Cloud
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Digital Himalayas" Background
const HimalayaAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[85vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Mountain Peaks */}
    <path d="M400 600L200 300L0 600" fill="url(#goldGradient)" fillOpacity="0.3" />
    <path d="M600 600L400 200L200 600" fill="url(#goldGradient)" fillOpacity="0.5" />
    <path d="M800 600L600 250L400 600" fill="url(#goldGradient)" fillOpacity="0.4" />
    
    {/* Snow Caps (Geometric) */}
    <path d="M400 200L450 275L350 275Z" fill="#fff" fillOpacity="0.1" />
    <path d="M200 300L240 360L160 360Z" fill="#fff" fillOpacity="0.1" />
    
    {/* Digital Grid Overlay */}
    <path d="M0 600H800" stroke="url(#goldGradient)" strokeWidth="2" />
    <path d="M100 600L400 100" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="5 5" opacity="0.5" />
    <path d="M700 600L400 100" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="5 5" opacity="0.5" />
    
    <defs>
      <linearGradient id="goldGradient" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Kathmandu Tech Vibes)
const TechMarquee = () => {
  const techs = ["Digital Nepal", "eSewa Integration", "Khalti API", "React", "Python", "Outsourcing Hub", "Flutter", "AWS", "Tourism Tech", "FinTech"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Mountain className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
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

const NepalLocationPage = () => {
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
  const localContact = { name: "Binod Sharma", email: "nepal@godsy.com", phone: "+977 1 400 0000" };
  
  const cities = [
    { 
      name: "Kathmandu", 
      icon: <Briefcase className="w-6 h-6" />, 
      focus: "Business & Tech HQ", 
      desc: "The heartbeat of the nation. We partner with banks in Durbar Marg and startups in Thamel to drive the digital economy." 
    },
    { 
      name: "Lalitpur", 
      icon: <Code className="w-6 h-6" />, 
      focus: "Innovation & Arts", 
      desc: "Home to Pulchowk Campus and the 'Silicon Valley' of Nepal (Jhamsikhel/Sanepa). The hub for engineers and creatives." 
    },
    { 
      name: "Pokhara", 
      icon: <Tent className="w-6 h-6" />, 
      focus: "Tourism & Remote", 
      desc: "Empowering the tourism capital with booking platforms and supporting a growing community of remote digital nomads." 
    },
    { 
      name: "Butwal", 
      icon: <Cpu className="w-6 h-6" />, 
      focus: "Emerging Trade", 
      desc: "Digitalizing the trade crossroads of Western Nepal with logistics software and SME digital transformation." 
    },
  ];

  const services = [
    {
      title: "Global Outsourcing (BPO/ITO)",
      desc: "Tap into Nepal's young, English-speaking talent pool. We build high-performance dedicated teams for global clients at competitive rates.",
      icon: <Globe className="w-10 h-10 text-primary" />,
      tags: ["Staff Augmentation", "Remote Teams"]
    },
    {
      title: "Tourism & Trekking Tech",
      desc: "Custom booking engines for trekking agencies. Interactive maps, itinerary planners, and payment gateways for the Himalayan adventure sector.",
      icon: <Mountain className="w-10 h-10 text-primary" />,
      tags: ["Travel Tech", "Booking Systems"]
    },
    {
      title: "FinTech & Digital Wallets",
      desc: "Integration with eSewa, Khalti, and Fonepay. Secure banking apps and microfinance platforms for the unbanked population.",
      icon: <Smartphone className="w-10 h-10 text-primary" />,
      tags: ["Mobile Banking", "Payment Gateways"]
    },
    {
      title: "E-Commerce Ecosystems",
      desc: "Scalable online stores integrated with local logistics (Pathao/Tootle). Helping Nepali retail brands go digital.",
      icon: <ShoppingCart className="w-10 h-10 text-primary" />,
      tags: ["Daraz Integration", "WooCommerce"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-background to-background z-0"></div>
        <HimalayaAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">Nepal Division</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              SCALING <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                SUMMITS.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy empowers the <span className="text-white font-bold">Land of Himalayas</span> with digital infrastructure as robust as the mountains themselves.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                Local Case Studies
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Roof of the World" */}
          <div className="relative hidden lg:block h-[650px] w-full animate-float">
             {/* Mandala Pattern Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '100s'}}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-dashed border-red-500/20 rounded-full animate-spin-slow" style={{animationDuration: '60s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/9/93/Nepal_location_map.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
             
             {/* Interactive Points */}
             <div className="absolute top-[55%] left-[45%] group cursor-pointer"> {/* Kathmandu */}
                <div className="w-5 h-5 bg-gradient-to-r from-primary to-red-500 rounded-full shadow-[0_0_30px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-8 -mt-6 glass-strong px-4 py-2 rounded-r-full border-l-2 border-primary text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                   Kathmandu Tech Hub
                </div>
             </div>
             
             <div className="absolute top-[53%] left-[35%] group cursor-pointer"> {/* Pokhara */}
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_20px_5px_rgba(59,130,246,0.6)] animate-pulse" style={{animationDelay: '1.5s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY NEPAL --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Sherpa <span className="text-gradient-gold">Guidance</span></h2>
            <p className="text-gray-400 text-lg">
              Just as Sherpas guide climbers to the summit, we guide your business through the complexities of digital transformation with resilience and expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Himalayan Resilience", icon: <Mountain className="w-8 h-8" />, desc: "Systems built to last. We design redundant, offline-first capabilities suited for Nepal's unique connectivity landscape." },
              { title: "Global Standards", icon: <Globe className="w-8 h-8" />, desc: "We bring international coding standards (ISO/CMMI) to local projects, ensuring your tech is world-class." },
              { title: "Youth Innovation", icon: <Rocket className="w-8 h-8" />, desc: "Leveraging the immense creativity of Nepal's youth to build modern, user-centric mobile applications." }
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
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Nationwide Coverage</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">Federal Republic</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Mechi to Mahakali</p>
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
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900/20 rounded-full blur-[80px]"></div>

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
                        <span className="text-xs text-gray-500 font-mono uppercase">Node Active</span>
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
                   <Cloud className="w-24 h-24 text-primary" />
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
         {/* Nepal Flag Stylized Background Colors */}
         <div className="absolute inset-0 flex flex-col">
            <div className="h-full w-full bg-red-900/30 clip-path-polygon"></div> 
            {/* Note: Real Nepal flag is non-rectangular, simulating vibes with deep red */}
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-yellow-600 rounded-full mb-8 shadow-glow">
               <ShieldCheck className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Namaste! Let's <span className="text-gradient-gold">Innovate.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy for digital solutions that elevate your business to the top of the world.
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

export default NepalLocationPage;