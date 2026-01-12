import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, ShieldCheck, 
  ArrowRight, Star, Flag, Flower, Smartphone, Server, Cpu, IndianRupee
} from "lucide-react";

// --- CUSTOM ASSETS & COMPONENTS ---

// 1. Abstract "Lotus & Chakra" Background
const BharatAbstract = () => (
  <svg className="absolute right-[-10%] bottom-0 h-[85vh] w-auto opacity-10 pointer-events-none z-0 select-none" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Lotus Petal Shapes */}
    <path d="M400 600 C 300 500, 300 300, 400 100 C 500 300, 500 500, 400 600 Z" fill="url(#goldGradient)" />
    <path d="M400 600 C 200 550, 100 400, 200 250 C 300 350, 350 500, 400 600 Z" fill="url(#goldGradient)" fillOpacity="0.5" />
    <path d="M400 600 C 600 550, 700 400, 600 250 C 500 350, 450 500, 400 600 Z" fill="url(#goldGradient)" fillOpacity="0.5" />
    
    {/* Chakra / Wheel of Progress */}
    <circle cx="400" cy="350" r="50" stroke="url(#goldGradient)" strokeWidth="2" fill="none" className="animate-spin-slow" />
    <path d="M400 300 L 400 400" stroke="url(#goldGradient)" strokeWidth="1" />
    <path d="M350 350 L 450 350" stroke="url(#goldGradient)" strokeWidth="1" />
    
    {/* Digital Nodes */}
    <circle cx="400" cy="100" r="8" fill="#F59E0B" className="animate-ping" />
    
    <defs>
      <linearGradient id="goldGradient" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee (Bangalore/Gurgaon Vibes)
const TechMarquee = () => {
  const techs = ["India Stack", "UPI Integration", "ONDC", "Aadhaar API", "SaaS", "GCC Setup", "NASSCOM", "AWS Mumbai", "React", "Flutter", "AI/ML"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/40 border-y border-white/5 backdrop-blur-md">
      <div className="flex animate-scroll whitespace-nowrap gap-16">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 group cursor-default">
            <Cpu className="w-3 h-3 text-primary/50 group-hover:text-primary transition-colors" />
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

const IndiaLocationPage = () => {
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
  const localContact = { name: "B Balaram", email: "india@godsy.com", phone: "+91 80932 37123" };
  
  const cities = [
    { 
      name: "Bengaluru", 
      icon: <Cpu className="w-6 h-6" />, 
      focus: "Silicon Valley of Asia", 
      desc: "The epicenter of innovation. We partner with unicorns in Koramangala and enterprises in Whitefield to build global SaaS products." 
    },
    { 
      name: "Mumbai", 
      icon: <IndianRupee className="w-6 h-6" />, 
      focus: "FinTech & Enterprise", 
      desc: "Driving the financial capital's digital pulse. Secure banking infrastructure and high-scale trading platforms for BKC giants." 
    },
    { 
      name: "Hyderabad", 
      icon: <Server className="w-6 h-6" />, 
      focus: "Cyber City", 
      desc: "Leveraging Cyberabad's infrastructure to set up massive Global Capability Centers (GCCs) and biotech research platforms." 
    },
    { 
      name: "Delhi NCR", 
      icon: <Landmark className="w-6 h-6" />, 
      focus: "Policy & Consumer", 
      desc: "From Gurgaon's corporate towers to Noida's manufacturing hubs, we digitize the supply chains feeding a billion consumers." 
    },
  ];

  const services = [
    {
      title: "India Stack Integration",
      desc: "Seamlessly integrate UPI, Aadhaar eKYC, and DigiLocker into your applications. We build for the Digital India ecosystem.",
      icon: <Smartphone className="w-10 h-10 text-primary" />,
      tags: ["UPI 2.0", "Aadhaar", "OCEN"]
    },
    {
      title: "GCC Setup & Operation",
      desc: "Establish your Global Capability Center in India. We handle the tech infrastructure, talent acquisition, and operational workflows.",
      icon: <Globe className="w-10 h-10 text-primary" />,
      tags: ["Offshore", "BOT Model"]
    },
    {
      title: "SaaS Product Engineering",
      desc: "End-to-end product development. From MVP to IPO, we engineer scalable SaaS platforms that compete in the US and European markets.",
      icon: <Code className="w-10 h-10 text-primary" />,
      tags: ["Multi-tenant", "Microservices"]
    },
    {
      title: "ONDC & E-Commerce",
      desc: "Join the Open Network for Digital Commerce revolution. We build buyer/seller apps that democratize digital trade.",
      icon: <ShoppingCart className="w-10 h-10 text-primary" />,
      tags: ["Hyperlocal", "Open Network"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-orange-900/20 via-background to-background z-0"></div>
        <BharatAbstract />
        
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
              <span className="text-gray-300 font-bold tracking-wide text-sm uppercase">India Headquarters</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tight">
              DIGITAL <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-green-400 animate-glow-pulse-text">
                BHARAT.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-10 leading-relaxed max-w-xl">
              Godsy architects the future of the <span className="text-white font-bold">World's Largest Democracy</span>. 
              Scale, speed, and innovation for a billion connected lives.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/contact" 
                className="btn-gold-gradient px-10 py-5 text-black text-lg font-bold rounded-lg shadow-gold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Innovate Now <ArrowRight className="w-5 h-5"/>
              </Link>
              <Link to="/portfolio" className="px-10 py-5 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 text-lg font-semibold flex items-center justify-center gap-2 transition-all">
                <Rocket className="w-5 h-5 text-primary"/>
                Indian Projects
              </Link>
            </div>
          </div>

          {/* 3D Map Visualization - The "Subcontinent" */}
          <div className="relative hidden lg:block h-[650px] w-full animate-float">
             {/* Chakra Background */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full animate-spin-slow" style={{animationDuration: '100s'}}></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border-2 border-dashed border-blue-500/20 rounded-full animate-spin-slow" style={{animationDuration: '60s', animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/b/bb/India_location_map.svg')] bg-no-repeat bg-center bg-contain opacity-20 filter invert drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]"></div>
             
             {/* Interactive Points */}
             <div className="absolute top-[70%] left-[45%] group cursor-pointer"> {/* Bengaluru */}
                <div className="w-6 h-6 bg-gradient-to-r from-primary to-orange-500 rounded-full shadow-[0_0_30px_5px_rgba(245,158,11,0.8)] animate-pulse"></div>
                <div className="absolute ml-8 -mt-6 glass-strong px-4 py-2 rounded-r-full border-l-2 border-primary text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                   Tech Capital (BLR)
                </div>
             </div>
             
             <div className="absolute top-[40%] left-[40%] group cursor-pointer"> {/* Delhi */}
                <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_20px_5px_rgba(34,197,94,0.6)] animate-pulse" style={{animationDelay: '1.5s'}}></div>
             </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* --- WHY GODSY INDIA --- */}
      <section className="py-24 relative bg-dark-lighter">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Atmanirbhar <span className="text-gradient-gold">Excellence</span></h2>
            <p className="text-gray-400 text-lg">
              We combine the ingenuity of "Jugaad" with the precision of global engineering standards. Building world-class tech, right here in India.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Scale for Billions", icon: <Users className="w-8 h-8" />, desc: "Systems architected to handle the massive concurrency of the Indian population. We don't just build; we scale." },
              { title: "Frugal Innovation", icon: <Flower className="w-8 h-8" />, desc: "High-impact solutions optimized for cost-efficiency without compromising on quality or security." },
              { title: "Global-Local Hybrid", icon: <Globe className="w-8 h-8" />, desc: "International best practices applied to local contexts. We understand the nuances of Bharat vs. India." }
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
                 <span className="text-primary font-bold uppercase tracking-widest text-sm">Nationwide Presence</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mt-2">The <span className="text-white">Subcontinent</span></h2>
            </div>
            <div className="mt-4 md:mt-0 text-right">
               <p className="text-gray-400">Serving clients from</p>
               <p className="text-xl font-bold text-white">Kashmir to Kanyakumari</p>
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
                  <div className="absolute top-0 right-0 w-64 h-64 bg-orange-900/20 rounded-full blur-[80px]"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-900/20 rounded-full blur-[80px]"></div>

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
                           <div className="h-full w-full bg-gradient-to-r from-orange-500 via-white to-green-500 animate-loading-bar"></div>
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
                   <Cpu className="w-24 h-24 text-primary" />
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
         {/* Indian Flag Stylized Background Colors */}
         <div className="absolute inset-0 flex flex-col">
            <div className="h-1/3 w-full bg-orange-600/20"></div> {/* Saffron */}
            <div className="h-1/3 w-full bg-white/5"></div>       {/* White */}
            <div className="h-1/3 w-full bg-green-600/20"></div>  {/* Green */}
         </div>
         <div className="absolute inset-0 bg-background/80 backdrop-blur-xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-white/10 shadow-2xl">
            <div className="inline-flex justify-center items-center w-16 h-16 bg-gradient-to-br from-primary to-orange-600 rounded-full mb-8 shadow-glow">
               <IndianRupee className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
               Jai Hind! Let's <span className="text-gradient-gold">Transform.</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
               Partner with Godsy to build the future of India, today.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               {/* Contact Card */}
               <div className="flex items-center gap-4 px-8 py-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">India Head</div>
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

export default IndiaLocationPage;