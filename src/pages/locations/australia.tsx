import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import { 
  Globe, MapPin, Briefcase, Users, Rocket, MessageCircle, Mail, Phone, 
  Code, ShoppingCart, BarChart, Landmark, Sun, Waves, Gem, Cpu, 
  ArrowRight, ShieldCheck, Zap, Database, Server
} from "lucide-react";

// --- CUSTOM COMPONENTS & ASSETS ---

// 1. Abstract "Sails" Background (Sydney Opera House inspired)
const AbstractSails = () => (
  <svg className="absolute right-0 bottom-0 h-[80vh] w-auto opacity-20 pointer-events-none z-0 select-none" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M550 600C550 600 500 400 600 300C700 200 800 100 800 600H550Z" fill="url(#goldGradient)" />
    <path d="M300 600C300 600 350 350 500 250C650 150 750 600 750 600H300Z" fill="url(#goldGradient)" fillOpacity="0.6" />
    <path d="M50 600C50 600 150 450 300 350C450 250 550 600 550 600H50Z" fill="url(#goldGradient)" fillOpacity="0.3" />
    <defs>
      <linearGradient id="goldGradient" x1="400" y1="0" x2="400" y2="600" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F59E0B" />
        <stop offset="1" stopColor="#F59E0B" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

// 2. Infinite Tech Marquee
const TechMarquee = () => {
  const techs = ["React", "AWS", "Node.js", "Python", "Docker", "Kubernetes", "Flutter", "Terraform", "GraphQL", "Next.js", "Azure", "CyberSecurity"];
  return (
    <div className="w-full overflow-hidden py-4 bg-black/20 border-y border-white/5 backdrop-blur-sm">
      <div className="flex animate-scroll whitespace-nowrap gap-12">
        {[...techs, ...techs, ...techs].map((tech, i) => (
          <span key={i} className="text-xl font-bold text-white/20 uppercase tracking-widest hover:text-primary transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---

const AustraliaLocationPage = () => {
  const [activeCity, setActiveCity] = useState<number | null>(null);

  // --- MOUSE MAGNET EFFECT LOGIC ---
  const handleMagnetic = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  // --- DATA ---
  const localContact = { name: "Liam O'Connor", email: "australia@godsy.com", phone: "+61 2 8000 9999" };
  
  const cities = [
    { 
      name: "Sydney", 
      icon: <Landmark className="w-6 h-6" />, 
      focus: "FinTech & Banking", 
      desc: "Powering the financial heart of the nation with secure, high-frequency trading platforms and blockchain solutions." 
    },
    { 
      name: "Melbourne", 
      icon: <Cpu className="w-6 h-6" />, 
      focus: "SaaS & Innovation", 
      desc: "Partnering with St Kilda Road startups and creative agencies to build world-class SaaS products." 
    },
    { 
      name: "Perth", 
      icon: <Gem className="w-6 h-6" />, 
      focus: "Mining & Resources", 
      desc: "Delivering IoT, automation, and cloud infrastructure for the resources sector in WA." 
    },
    { 
      name: "Brisbane", 
      icon: <Sun className="w-6 h-6" />, 
      focus: "GreenTech & Bio", 
      desc: "Supporting Queensland's push into sustainable energy and biotechnology with data analytics." 
    },
  ];

  const services = [
    {
      title: "Enterprise Cloud Architecture",
      desc: "We migrate legacy Australian systems to AWS/Azure with data sovereignty (hosting in Sydney Regions) ensuring compliance with Australian Privacy Principles (APP).",
      icon: <Zap className="w-10 h-10 text-primary" />,
      tags: ["AWS Sydney Region", "Data Sovereignty"]
    },
    {
      title: "FinTech & Blockchain",
      desc: "Secure payment gateway integrations (NPP/PayID) and blockchain ledgers tailored for the bustling Sydney financial ecosystem.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      tags: ["PayID Integration", "Bank Grade Security"]
    },
    {
      title: "E-Commerce Scaling",
      desc: "Headless commerce solutions for Aussie retailers looking to expand globally while maintaining local logistics integrations (AusPost, StarTrack).",
      icon: <ShoppingCart className="w-10 h-10 text-primary" />,
      tags: ["Shopify Plus", "Headless"]
    },
    {
      title: "Digital Transformation",
      desc: "End-to-end modernization for government and private sectors, ensuring accessibility (WCAG 2.1) and mobile-first experiences.",
      icon: <Database className="w-10 h-10 text-primary" />,
      tags: ["GovTech", "Modernization"]
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden text-white font-sans selection:bg-primary selection:text-black">
      <Navigation />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background z-0"></div>
        <AbstractSails />
        
        {/* Animated Particles */}
        <div className="particles absolute inset-0 opacity-30">
           {[...Array(15)].map((_,i) => <div key={i} className="particle" />)}
        </div>

        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md mb-6 hover:bg-primary/20 transition-colors cursor-default">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <span className="text-primary font-bold tracking-wide text-sm uppercase">Live in Australia</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Digital Mastery <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary animate-glow-pulse-text">
                Down Under
              </span>
            </h1>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed max-w-xl">
              From the boardrooms of Sydney to the mines of Pilbara, Godsy delivers 
              <span className="text-white font-semibold"> Silicon Valley engineering </span> 
              infused with <span className="text-white font-semibold"> Australian resilience</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" 
                className="group relative px-8 py-4 bg-primary text-black font-bold rounded-lg overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.6)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
                </span>
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </Link>
              
              <Link to="/portfolio" className="px-8 py-4 rounded-lg border border-white/20 hover:bg-white/5 hover:border-primary/50 transition-all font-semibold flex items-center gap-2">
                <Rocket className="w-5 h-5 text-primary"/>
                View Case Studies
              </Link>
            </div>
          </div>

          {/* Abstract Map Graphic */}
          <div className="relative hidden lg:block h-[600px] w-full animate-float">
             {/* Decorative Circles */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full animate-spin-slow"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-primary/20 rounded-full animate-spin-slow" style={{animationDirection: 'reverse'}}></div>
             
             {/* Map Silhouette */}
             <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-cover opacity-10 mix-blend-overlay"></div>
             
             {/* Australia Highlight */}
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Globe className="w-64 h-64 text-primary opacity-20" strokeWidth={0.5} />
                <div className="absolute top-10 right-10 p-4 glass-strong rounded-xl border border-primary/30 animate-bounce-in">
                   <div className="text-2xl font-bold text-white">99.9%</div>
                   <div className="text-xs text-primary uppercase">Uptime Guarantee</div>
                </div>
             </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-primary/50">
          <ArrowRight className="w-6 h-6 rotate-90" />
        </div>
      </section>

      <TechMarquee />

      {/* --- CULTURAL IDENTITY SECTION --- */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Built on <span className="text-gradient-gold">Aussie Values</span></h2>
            <p className="text-gray-400 text-lg">
              We understand that doing business in Australia is unique. It's about trust, straight talk, and getting the job done without the waffle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Fair Dinkum Transparency", icon: <MessageCircle className="w-8 h-8" />, desc: "No hidden fees, no tech jargon designed to confuse. Just honest, straight-up consulting and clear deliverables." },
              { title: "Ingenuity & Resilience", icon: <Sun className="w-8 h-8" />, desc: "Like the landscape, your tech needs to survive anything. We build redundant, self-healing systems that never say die." },
              { title: "Mateship Partnership", icon: <Users className="w-8 h-8" />, desc: "We don't act like a distant vendor. We embed ourselves in your team, celebrating your wins as our own." }
            ].map((item, idx) => (
              <div key={idx} className="group p-8 rounded-2xl glass border border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-black/50 rounded-xl flex items-center justify-center text-primary mb-6 border border-white/10 group-hover:border-primary/50 transition-colors shadow-lg">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- REGIONAL HUBS (INTERACTIVE) --- */}
      <section className="py-24 bg-dark-lighter relative overflow-hidden">
        {/* Background Mesh */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Footprint</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2">Regional <span className="text-white">Expertise</span></h2>
            </div>
            <div className="hidden md:block w-1/3 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* List */}
            <div className="space-y-4">
              {cities.map((city, idx) => (
                <div 
                  key={idx}
                  onMouseEnter={() => setActiveCity(idx)}
                  className={`p-6 rounded-xl cursor-pointer transition-all duration-300 border ${activeCity === idx ? 'bg-primary/10 border-primary/50 translate-x-4' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${activeCity === idx ? 'bg-primary text-black' : 'bg-black/40 text-gray-400'}`}>
                      {city.icon}
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold ${activeCity === idx ? 'text-primary' : 'text-white'}`}>{city.name}</h3>
                      <p className="text-sm text-gray-500 uppercase tracking-wider">{city.focus}</p>
                    </div>
                    <ArrowRight className={`ml-auto w-5 h-5 transition-transform ${activeCity === idx ? 'opacity-100 text-primary translate-x-0' : 'opacity-0 -translate-x-4'}`} />
                  </div>
                  <div className={`overflow-hidden transition-all duration-300 ${activeCity === idx ? 'max-h-24 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-gray-300 border-l-2 border-primary/30 pl-4">{city.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Visualizer (Right Side) */}
            <div className="relative hidden lg:flex items-center justify-center glass-strong rounded-3xl border border-white/10 p-8">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl"></div>
               {activeCity !== null ? (
                 <div className="text-center animate-fade-in-up">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary to-yellow-600 rounded-full blur-[50px] opacity-40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10">
                      <div className="text-6xl mb-4">{cities[activeCity].icon}</div>
                      <h3 className="text-4xl font-bold text-white mb-2">{cities[activeCity].name}</h3>
                      <p className="text-primary text-xl">{cities[activeCity].focus}</p>
                    </div>
                 </div>
               ) : (
                 <div className="text-center text-gray-500">
                    <MapPin className="w-16 h-16 mx-auto mb-4 opacity-20" />
                    <p>Hover over a city to explore local expertise</p>
                 </div>
               )}
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Engineered for the <span className="text-gradient-gold">Australian Economy</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't use cookie-cutter templates. Our solutions are architected to meet specific Australian regulatory standards and market demands.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group relative bg-secondary/30 rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-luxury overflow-hidden">
              {/* Hover Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="p-4 bg-black rounded-xl border border-white/10 group-hover:scale-110 transition-transform shadow-lg">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{service.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-xs font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary-glow">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-strong rounded-3xl p-12 md:p-20 text-center border border-primary/30 shadow-[0_0_50px_-10px_rgba(245,158,11,0.2)]">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Ready to go <span className="text-primary italic">Global</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Whether you're a startup in Surry Hills or an enterprise in Perth, 
              Godsy is the partner you need to scale. Let's have a yarn.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
               <div className="flex items-center gap-4 px-8 py-4 bg-black/40 rounded-xl border border-white/10">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 uppercase">Your Contact</div>
                    <div className="text-lg font-bold text-white">{localContact.name}</div>
                  </div>
               </div>

               <div className="w-px h-12 bg-white/10 hidden md:block"></div>

               <div className="flex gap-4">
                  <a href={`mailto:${localContact.email}`} className="btn-gold-gradient text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">
                    Email Us
                  </a>
                  <a href={`tel:${localContact.phone}`} className="px-8 py-4 rounded-xl font-bold border border-white/20 hover:bg-white/10 transition-colors flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Call Now
                  </a>
               </div>
            </div>
            
            <p className="mt-8 text-sm text-gray-500">
              Servicing NSW, VIC, QLD, WA, SA, ACT, TAS & NT.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AustraliaLocationPage;