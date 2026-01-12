import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, PoundSterling, Cloud, Server, Umbrella, Cpu
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Digital Clockwork" Background (Big Ben / Industrial Revolution inspired)
const ClockworkAbstract = () => (
  <svg className="absolute right-[-5%] top-[10%] h-[80vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Ring */}
    <circle cx="300" cy="300" r="280" stroke="url(#goldGradient)" strokeWidth="2" strokeDasharray="10 10" className="animate-spin-slow" style={{animationDuration: '60s'}} />
    {/* Inner Gear */}
    <circle cx="300" cy="300" r="200" stroke="url(#goldGradient)" strokeWidth="1" strokeDasharray="4 4" className="animate-spin-slow" style={{animationDirection: 'reverse', animationDuration: '40s'}} />
    {/* Central Hub */}
    <circle cx="300" cy="300" r="50" fill="url(#goldGradient)" fillOpacity="0.2" className="animate-pulse" />
    {/* Clock Hands (Abstract Network Lines) */}
    <path d="M300 300L300 50" stroke="url(#goldGradient)" strokeWidth="4" strokeLinecap="round" />
    <path d="M300 300L450 450" stroke="url(#goldGradient)" strokeWidth="2" strokeLinecap="round" />
    
    <defs>
      <linearGradient id="goldGradient" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (London Tech City Vibes)
const TechMarquee = () => {
  const techs = ["Open Banking", "GDPR Compliant", "React", "Python", "FinTech", "AWS London", "Azure UK South", "Sage", "Xero API", "Blockchain"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <div className="w-2 h-2 rounded-full bg-primary/50 group-hover:bg-primary transition-colors"></div>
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

const UKLocationPage = () => {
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
  const localContact = { name: "Eleanor Vance", email: "uk@godsy.com", phone: "+44 (0)20 7946 0000" };
  
  const cities = [
    { 
      name: "London", 
      icon: <Landmark className="w-6 h-6" />, 
      focus: "Global FinTech HQ", 
      desc: "Partnering with Canary Wharf giants and Shoreditch startups to redefine Open Banking and secure trading infrastructure." 
    },
    { 
      name: "Manchester", 
      icon: <ShoppingCart className="w-6 h-6" />, 
      focus: "Media & E-Commerce", 
      desc: "Driving the Northern Powerhouse with scalable Magento/Shopify solutions and high-traffic media platforms." 
    },
    { 
      name: "Edinburgh", 
      icon: <Server className="w-6 h-6" />, 
      focus: "Data Science & AI", 
      desc: "Leveraging Scotland's academic excellence to build world-class AI models and data analytics pipelines." 
    },
    { 
      name: "Cambridge", 
      icon: <Cpu className="w-6 h-6" />, 
      focus: "Deep Tech & Bio", 
      desc: "Supporting the 'Silicon Fen' with specialized software for biotechnology and hardware integration." 
    },
  ];

  const services = [
    {
      title: "FinTech & Open Banking",
      desc: "Secure API integrations compliant with PSD2 and UK Open Banking standards. We build the infrastructure for the next generation of neobanks.",
      icon: <PoundSterling className="w-10 h-10 text-primary" />,
      tags: ["PSD2", "ISO 27001", "Security"]
    },
    {
      title: "GDPR & Data Sovereignty",
      desc: "Bulletproof data handling strategies ensuring your software remains fully compliant with UK-GDPR and Data Protection Act 2018.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      tags: ["GDPR", "Compliance", "Privacy"]
    },
    {
      title: "Legacy Modernization",
      desc: "We specialize in migrating institutional legacy systems (Mainframe/On-Prem) to modern Cloud Architectures (AWS London/Azure UK South).",
      icon: <Cloud className="w-10 h-10 text-primary" />,
      tags: ["Cloud Migration", "Microservices"]
    },
    {
      title: "Bespoke Software",
      desc: "Tailor-made digital solutions engineered with British precision. From internal dashboards to customer-facing apps.",
      icon: <Code className="w-10 h-10 text-primary" />,
      tags: ["React", "Node.js", "Enterprise"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-950/40 via-background to-background z-0"></div>
        <ClockworkAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">United Kingdom Division</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              TRADITION. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                INNOVATION.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy combines the heritage of <span className="text-white font-bold">British Engineering</span> with the speed of the modern digital economy. Precision, Reliability, and Scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                Our UK Portfolio
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Royal Hub" */}
          <div className="relative hidden lg:block h-[600px] w-full animate-float">
             {/* Glowing Rings */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-primary/20 rounded-full animate-spin-slow"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] border border-dashed border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '40s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/2c/United_Kingdom_map_of_districts_%282011%29.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"></div>
             
             {/* Data Points */}
             <div className="absolute top-[65%] left-[55%] group cursor-pointer"> {/* London */}
                <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-6 -mt-6 glass-strong px-3 py-1 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">London HQ</div>
             </div>
             
             <div className="absolute top-[50%] left-[45%] group cursor-pointer"> {/* Manchester */}
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_20px_5px_rgba(59,130,246,0.8)] animate-pulse" style={{animationDelay: '1s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY UK --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">World-Class <span className="text-gradient-gold">British Standard</span></h2>
            <p className="text-gray-400 text-lg">
              We understand the nuances of the UK market—from the fast-paced trading floors of the City to the creative hubs of the North.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Precision Engineering", icon: <Cpu className="w-8 h-8" />, desc: "We don't do 'patchwork'. We build scalable, architecturally sound software designed to last and perform." },
              { title: "Regulatory Mastery", icon: <Umbrella className="w-8 h-8" />, desc: "Navigate the complex landscape of Brexit regulations, GDPR, and FCA compliance with our expert guidance." },
              { title: "Rapid Innovation", icon: <Rocket className="w-8 h-8" />, desc: "Leverage our agile teams to deploy MVPs faster, capitalizing on market trends before the competition." }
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
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Regional Expertise</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">United Kingdom</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Land's End to John o' Groats</p>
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
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/20 rounded-full blur-[80px]"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"></div>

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
                           <div className="h-full w-2/3 bg-gradient-to-r from-blue-500 to-primary animate-loading-bar"></div>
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
                   <Flag className="w-24 h-24 text-primary" />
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
         {/* Union Jack Stylized Background Colors */}
         <div className="absolute inset-0 flex flex-col">
            <div className="h-1/3 w-full bg-blue-900/10"></div>
            <div className="h-1/3 w-full bg-white/5"></div>
            <div className="h-1/3 w-full bg-red-900/10"></div>
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-yellow-600 rounded-full mb-8 shadow-glow">
               <PoundSterling className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Ready to <span className="text-gradient-gold">Scale Up?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy for digital solutions that are as reliable as they are revolutionary.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">UK Director</div>
                    <div className="text-lg font-bold text-white">{localContact.name}</div>
                  </div>
               </div>

               <div className="w-px h-12 bg-white/10 hidden md:block"></div>

               <div className="flex gap-4 w-full md:w-auto">
                  <a href={`mailto:${localContact.email}`} className="flex-1 md:flex-none btn-gold-gradient text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg text-center">
                    Email Us
                  </a>
                  <a href={`tel:${localContact.phone}`} className="flex-1 md:flex-none px-8 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-5 h-5" /> 020 7946 0000
                  </a>
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default UKLocationPage;