import Header from "@/components/Header"; // SOLUTION: Changed to Header for consistency
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Target,
  Award,
  Lightbulb,
  Star,
  Sparkles,
  Rocket,
  Heart,
  TrendingUp,
  Mail,
  Phone,
  MessageCircle,
  Code,
  Globe,
  Zap,
  Shield,
  LayoutGrid,
  Briefcase,
  Handshake,
  Megaphone,
  Feather,
  ArrowRight,
  Monitor,
  Linkedin,
  Twitter,
  ChevronsRight,
  ClipboardCheck,
  Gem,
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";
// If you are using Next.js, use 'next/head' instead of react-helmet-async
// import { Helmet } from 'react-helmet-async'; // Install react-helmet-async if you use React Router

// --- INTERFACES ---
interface ValueData {
  icon: React.ReactElement;
  title: string;
  description: string;
  gradient: string; // Tailwind gradient class
}

interface TeamMemberData {
  name: string;
  role: string;
  image: string; // Path to team member image
  bio: string;
  skills: string[];
  socials?: {
    linkedin?: string;
    twitter?: string;
  }
}

interface AchievementData {
  icon: React.ReactElement;
  targetNumber: number; // Renamed to targetNumber for animation
  label: string;
}

interface JourneyStepData {
  year: string;
  title: string;
  description: string;
  milestone: string;
}

// NEW INTERFACES FOR SOLUTIONS OVERVIEW (Tree-like structure)
interface SolutionOffering {
    name: string;
    keywords?: string[]; // Keywords associated with this specific offering
    icon?: React.ElementType; // Optional icon for the offering
}

interface SolutionSubCategory {
    name: string;
    icon?: React.ElementType; // Optional icon for the sub-category
    offerings: SolutionOffering[];
}

interface SolutionCategory {
    id: string;
    name: string;
    icon: React.ElementType; // Icon for the main category
    description: string;
    subCategories: SolutionSubCategory[];
}

interface DifferentiatorData {
  icon: React.ReactElement;
  title: string;
  description: string;
}

// --- About Component ---
const About = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number, size: number, delay: number}>>([]);
  const [statsVisible, setStatsVisible] = useState(false); // To trigger stats animation

  // SOLUTION: Refs are now correctly used by attaching them to their respective sections.
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);
  const missionVisionRef = useRef<HTMLElement>(null);
  const whatWeDoRef = useRef<HTMLElement>(null);
  const whyGodsyRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);

  // Sparkle effect for general background
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 15 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 2,
      }));
      setSparkles(newSparkles);
    };

    generateSparkles();
    const interval = setInterval(generateSparkles, 3000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Specific trigger for stats count animation, only triggers once.
            if (entry.target.classList.contains('stats-section')) {
              setStatsVisible(true);
            }
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    // Observe all sections or elements with `scroll-animate` class
    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []); // SOLUTION: Dependency array is empty to ensure this effect runs only once on mount.

  // Stats Counter Animation Component
  const AnimatedNumber = ({ targetNumber, duration = 2000 }: { targetNumber: number; duration?: number }) => {
    const [currentNumber, setCurrentNumber] = useState(0);

    useEffect(() => {
      if (!statsVisible) return;

      let start: DOMHighResTimeStamp | null = null;
      let animationFrameId: number;

      const step = (timestamp: DOMHighResTimeStamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        setCurrentNumber(Math.floor(progress * targetNumber));

        if (progress < 1) {
          animationFrameId = window.requestAnimationFrame(step);
        } else {
          setCurrentNumber(targetNumber); // Ensure it lands on the exact target
        }
      };

      animationFrameId = window.requestAnimationFrame(step);
      
      return () => {
        window.cancelAnimationFrame(animationFrameId); // Cleanup animation frame on unmount
      };
    }, [targetNumber, duration, statsVisible]);

    return <div className="inline-block">{currentNumber}</div>;
  };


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
  const values: ValueData[] = [
    {
      icon: <Target className="w-9 h-9 text-primary-glow" />,
      title: "Innovation First",
      description: "We relentlessly pursue cutting-edge technologies and creative solutions to stay ahead and redefine digital possibilities.",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Users className="w-9 h-9 text-primary-glow" />,
      title: "Client-Centric",
      description: "Your vision is our blueprint. We foster deep partnerships, ensuring transparent communication and tailored solutions that exceed expectations.",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <Award className="w-9 h-9 text-primary-glow" />,
      title: "Quality Driven",
      description: "Excellence is non-negotiable. We meticulously craft every detail, delivering robust, high-performing, and aesthetically pleasing digital products.",
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      icon: <Lightbulb className="w-9 h-9 text-primary-glow" />,
      title: "Creative Solutions",
      description: "We thrive on challenges, transforming complex problems into elegant, intuitive, and impactful digital experiences that captivate and convert.",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Gem className="w-9 h-9 text-primary-glow" />,
      title: "Integrity & Trust",
      description: "Building relationships on honesty, respect, and reliability. We are committed to ethical practices and earning your complete trust.",
      gradient: "from-red-500/20 to-rose-500/20"
    },
    {
      icon: <ClipboardCheck className="w-9 h-9 text-primary-glow" />,
      title: "Continuous Learning",
      description: "The digital world evolves, and so do we. Our team is dedicated to constant learning and adaptation to deliver future-proof solutions.",
      gradient: "from-teal-500/20 to-blue-500/20"
    }
  ];

  const team: TeamMemberData[] = [
    {
      name: "B Balaram",
      role: "CEO & Founder",
      image: "/images/team/balaram.jpg",
      bio: "Visionary leader with 5+ years of experience in digital transformation, guiding Godsy to new heights with strategic insight and relentless innovation.",
      skills: ["Strategy", "Leadership", "Innovation", "Business Development"],
      socials: { linkedin: "https://www.linkedin.com/in/balarambagarty/", twitter: "#" }
    },
    {
      name: "N Khilar",
      role: "MD",
      image: "/images/team/tpatra.jpg",
      bio: "A technical maestro passionate about building scalable, robust, and secure solutions that stand the test of time and technology.",
      skills: ["Full-Stack Dev", "Cloud Architecture", "DevOps", "Cybersecurity"],
      socials: { linkedin: "https://www.linkedin.com/in/tejswini-patra-b73891280/", twitter: "#" }
    },
    {
      name: "Alibha Sahoo",
      role: "Lead Designer",
      image: "/images/team/alibha.jpg",
      bio: "Creative force who crafts beautiful, intuitive user experiences, transforming concepts into captivating and user-friendly digital interfaces.",
      skills: ["UI/UX Design", "Branding", "Prototyping", "Graphic Design"],
      socials: { linkedin: "https://www.linkedin.com/in/alibha-sahoo-b84570222/", twitter: "#" }
    },
    {
      name: "T Patro",
      role: "Project Manager",
      image: "/images/team/nkhilar.jpg",
      bio: "Results-driven manager ensuring projects are delivered on time, within budget, and exceed expectations through meticulous planning and agile methodologies.",
      skills: ["Agile Management", "Communication", "Risk Management", "Client Relations"],
      socials: { linkedin: "https://www.linkedin.com/in/niranjan-khilar-501174249/", twitter: "#" }
    },
    {
      name: "S K Dash",
      role: "Backend Developer",
      image: "", // Example of missing image to demonstrate fallback
      bio: "Expert in crafting powerful and efficient backend systems, ensuring seamless data flow and robust application performance.",
      skills: ["Node.js", "Databases", "APIs", "System Architecture"],
      socials: { linkedin: "#", twitter: "#" }
    },
    {
      name: "M Sahoo",
      role: "Frontend Developer",
      image: "", // Example of missing image
      bio: "Bringing designs to life with pixel-perfect precision and dynamic user interfaces for an engaging front-end experience.",
      skills: ["React", "Next.js", "UI Development", "Responsive Design"],
      socials: { linkedin: "#", twitter: "#" }
    },
  ];

  const achievements: AchievementData[] = [
    { icon: <Code className="w-6 h-6" />, targetNumber: 25, label: "Projects Completed" },
    { icon: <Heart className="w-6 h-6" />, targetNumber: 15, label: "Happy Clients" },
    { icon: <Award className="w-6 h-6" />, targetNumber: 99, label: "Success Rate" },
    { icon: <TrendingUp className="w-6 h-6" />, targetNumber: 1, label: "Years Experience" },
    { icon: <Users className="w-6 h-6" />, targetNumber: 12, label: "Team Members" }
  ];

  const journey: JourneyStepData[] = [
    {
      year: "2024",
      title: "The Genesis: A Bold Vision",
      description: "Godsy was founded with a singular purpose: to revolutionize digital solutions in Bhubaneswar and beyond, fueled by innovation and a passion for technology.",
      milestone: "Company Inception"
    },
    {
      year: "2025",
      title: "Laying Foundation: First Achievements",
      description: "Successfully delivered our initial suite of bespoke web applications and critical mobile solutions, establishing our reputation for reliability and quality.",
      milestone: "10+ Core Projects"
    },
    {
      year: "2024-2025",
      title: "Strategic Expansion & Service Diversification",
      description: "Expanded our expert team, diversified into advanced digital marketing, UI/UX, and cloud services, broadening our impact and client base.",
      milestone: "Enhanced Service Portfolio"
    },
    {
      year: "Future Forward",
      title: "Global Ambition & Continuous Evolution",
      description: "Continuously pushing technological boundaries, exploring AI and emerging tech to deliver future-proof solutions and achieve global leadership in digital transformation.",
      milestone: "Driving Future Tech"
    }
  ];

  const missionVisionData = {
    mission: {
      icon: <Briefcase className="w-10 h-10 text-primary-glow" />,
      title: "Our Mission",
      description: "To empower businesses globally with cutting-edge, tailor-made digital solutions that not only drive exponential growth but also foster sustainable innovation, enhance operational excellence, and create enduring value for all stakeholders. We strive to bridge the gap between technology and creativity, enabling organizations to transform their visions into reality through intelligent automation, data-driven insights, and human-centric design. Our mission is to build a smarter, more connected, and inclusive digital future—where innovation, integrity, and impact go hand in hand."
    },
    vision: {
      icon: <Lightbulb className="w-10 h-10 text-primary-glow" />,
      title: "Our Vision",
      description: "To be recognized as a paramount global leader in digital transformation — celebrated for our unmatched creativity, relentless pursuit of technical excellence, and unwavering commitment to driving client success, societal progress, and sustainable innovation. We aspire to redefine industry standards, empower businesses through transformative technologies, and inspire a future where digital advancement uplifts communities and creates lasting global impact."
    }
  };

  const servicesOverview: SolutionCategory[] = [
    {
      id: "software-web",
      name: "Software & Web Development",
      icon: Code,
      description: "Crafting robust, scalable, and intuitive digital platforms tailored to your unique business needs and user demands.",
      subCategories: [
        { name: "Web Application Development", icon: Globe, offerings: [{ name: "Custom Web Apps" }, { name: "Progressive Web Apps (PWAs)" }, { name: "E-commerce & SaaS Solutions" }] },
        { name: "Mobile App Development", icon: Monitor, offerings: [{ name: "Native iOS/Android Apps" }, { name: "Cross-Platform (React Native)" }, { name: "App Modernization" }] },
        { name: "Backend & API Development", icon: Code, offerings: [{ name: "Microservices Architecture" }, { name: "Secure API Integrations" }, { name: "Database Design & Optimization" }] },
      ],
    },
    {
      id: "digital-marketing",
      name: "Digital Marketing & Growth",
      icon: Megaphone,
      description: "Driving online visibility, engagement, and conversion through strategic, data-driven, and highly effective marketing campaigns.",
      subCategories: [
        { name: "Search Engine Optimization (SEO)", icon: TrendingUp, offerings: [{ name: "Technical SEO & Audits" }, { name: "Content & Keyword Strategy" }, { name: "Local SEO" }] },
        { name: "Paid Media (PPC)", icon: Zap, offerings: [{ name: "Google Ads Campaigns" }, { name: "Social Media Advertising" }, { name: "Remarketing" }] },
        { name: "Social Media Marketing", icon: Users, offerings: [{ name: "Organic Content Creation" }, { name: "Community Management" }, { name: "Influencer Outreach" }] },
        { name: "Content Marketing", icon: Feather, offerings: [{ name: "Blog Posts & Articles" }, { name: "Video Scripts & Infographics" }, { name: "Email Campaigns" }] },
      ],
    },
    {
      id: "design-ux",
      name: "UI/UX & Graphic Design",
      icon: Feather,
      description: "Creating captivating visual experiences and intuitive user interfaces that deeply resonate with your target audience and elevate your brand.",
      subCategories: [
        { name: "User Experience (UX) Design", icon: Lightbulb, offerings: [{ name: "User Research" }, { name: "Wireframing & Prototyping" }, { name: "Usability Testing" }] },
        { name: "User Interface (UI) Design", icon: LayoutGrid, offerings: [{ name: "Web & Mobile Interface Design" }, { name: "Design Systems" }, { name: "Interactive UI" }] },
        { name: "Brand & Graphic Design", icon: Star, offerings: [{ name: "Logo Design & Branding" }, { name: "Marketing Collateral" }, { name: "Illustrations" }] },
      ],
    },
  ];

  const whyGodsyDifferentiators: DifferentiatorData[] = [
    {
      icon: <Zap className="w-8 h-8 text-primary-glow" />,
      title: "Agile Development",
      description: "Our iterative, flexible methodologies ensure rapid deployment, continuous improvement, and adaptability to evolving market needs, putting you ahead."
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-glow" />,
      title: "Robust Security",
      description: "We embed industry-leading security protocols into every layer of development, safeguarding your data and ensuring uncompromised digital asset integrity."
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary-glow" />,
      title: "Strategic Partnership",
      description: "More than a vendor, we're your trusted growth partner. We provide proactive insights, dedicated support, and collaborative strategies for your enduring success."
    },
    {
      icon: <Monitor className="w-8 h-8 text-primary-glow" />,
      title: "Scalable Solutions",
      description: "Our architectures are built for tomorrow. We engineer future-proof systems that grow seamlessly with your business, effortlessly handling increasing demands and innovation."
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-white font-sans">
      {/* Enhanced Particle Background */}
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

      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="pt-24 pb-20 px-4 bg-gradient-hero relative overflow-hidden scroll-animate min-h-[60vh] flex items-center justify-center text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 via-transparent to-primary/5 animate-gradient z-0"></div>
        <div className="absolute top-1/4 left-[5%] w-20 h-20 bg-gradient-to-br from-primary-glow/20 to-transparent rounded-full animate-float blur-xl opacity-60"></div>
        <div className="absolute bottom-[15%] right-[8%] w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-full animate-float-reverse blur-xl opacity-60"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary-glow border-primary/20 hover-glow glass-strong px-4 py-2 scroll-animate animate-bounce-in text-base md:text-lg">
            <Sparkles className="w-5 h-5 mr-2 animate-sparkle-fast" />
            Unveiling Our Digital Journey
          </Badge>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight text-white scroll-animate animate-fade-in-up drop-shadow-lg">
            About <span className="text-gradient-gold animate-glow-pulse-text">Godsy</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            We are a passionate collective of <strong className="text-primary-glow font-bold">innovators</strong>,
            <strong className="text-primary-glow font-bold"> expert developers</strong>, and
            <strong className="text-primary-glow font-bold"> visionary designers</strong> dedicated to transforming ambitious ideas into exceptional digital realities. Based in the vibrant tech hub of <strong className="text-primary-glow font-bold">Bhubaneswar, India</strong>, our impact resonates with clients globally.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section ref={missionVisionRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-10 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Briefcase className="w-5 h-5 mr-2 animate-pulse" />
              Our Purpose & Aspirations
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Driving <span className="text-gradient-rainbow">Digital Excellence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our core beliefs and long-term aspirations that meticulously guide every project and foster every partnership, building a legacy of innovation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-gradient-card glass-strong border-primary/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden card-interactive hover-tilt-light scroll-animate animate-fade-in-left">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
              <CardContent className="p-10 text-center relative z-10">
                <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon">{missionVisionData.mission.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gradient-gold">{missionVisionData.mission.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">{missionVisionData.mission.description}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-card glass-strong border-primary/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden card-interactive hover-tilt-light scroll-animate animate-fade-in-right">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
              <CardContent className="p-10 text-center relative z-10">
                <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon-reverse">{missionVisionData.vision.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gradient-gold">{missionVisionData.vision.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">{missionVisionData.vision.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story & Achievements Section */}
      <section ref={storyRef} className="py-24 px-4 bg-background scroll-animate relative border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="scroll-animate animate-fade-in-left">
              <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
                <Rocket className="w-5 h-5 mr-2 animate-bounce" />
                Our Dynamic Narrative
              </Badge>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-8 text-gradient-gold">Our Inspiring Journey</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
  Founded in <strong className="text-primary-glow font-bold">2025</strong>, 
  <strong className="text-primary-glow font-bold"> Godsy</strong> was born from a singular conviction — 
  that <strong className="text-primary-glow font-bold">technology should be a boundless catalyst</strong> 
  for human creativity, innovation, and growth. 
  What started as a passionate idea in the heart of 
  <strong className="text-primary-glow font-bold"> Bhubaneswar</strong> has evolved into a 
  future-focused digital powerhouse — driven by curiosity, design excellence, and a relentless pursuit of perfection.
</p>

<p className="text-lg text-muted-foreground mb-10 leading-relaxed">
  Today, we stand at the forefront of digital transformation, seamlessly integrating 
  <strong className="text-primary-glow font-bold"> cutting-edge technologies </strong> 
  with <strong className="text-primary-glow font-bold"> strategic creative intelligence </strong>. 
  From <strong className="text-primary-glow font-bold"> bespoke web platforms </strong> 
  and <strong className="text-primary-glow font-bold"> mobile ecosystems </strong> 
  to <strong className="text-primary-glow font-bold"> immersive brand identities </strong> 
  and <strong className="text-primary-glow font-bold"> AI-powered business solutions </strong>, 
  every project we deliver is a reflection of our dedication to 
  innovation, performance, and meaningful user experiences.
</p>

<p className="text-lg text-muted-foreground mb-10 leading-relaxed">
  Our team of visionary designers, engineers, and strategists collaborate at the intersection of 
  <strong className="text-primary-glow font-bold"> art, data, and technology </strong> — 
  crafting digital experiences that don’t just look stunning but also 
  <strong className="text-primary-glow font-bold"> drive measurable impact </strong>. 
  We believe in the power of bold ideas and intelligent execution to shape the 
  <strong className="text-primary-glow font-bold"> future of digital experiences </strong> globally.
</p>

<p className="text-lg text-muted-foreground mb-10 leading-relaxed">
  At <strong className="text-primary-glow font-bold">Godsy</strong>, 
  we don’t just build products — we build possibilities. 
  Our mission is to empower businesses to transcend boundaries, 
  embrace innovation with confidence, and unlock 
  <strong className="text-primary-glow font-bold"> limitless growth in the digital era </strong>. 
  Together, we’re not just designing the future — we’re 
  <strong className="text-primary-glow font-bold"> engineering a smarter world </strong>.
</p>

            </div>
            <div className="scroll-animate animate-fade-in-right stats-section">
              <Card className="bg-gradient-card glass-strong border-primary/30 shadow-luxury hover-lift card-luxury group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
                <CardContent className="p-10 relative z-10">
                  <h3 className="text-2xl font-bold mb-8 text-gradient-gold text-center">Our Remarkable Achievements</h3>
                  <div className="grid grid-cols-2 gap-8">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="text-center group/stat">
                        <div className="text-primary-glow mb-3 flex justify-center group-hover/stat:scale-125 transition-transform duration-500 animate-float-icon" style={{animationDelay: `${index * 0.1}s`}}>{achievement.icon}</div>
                        <div className="text-4xl font-extrabold mb-2 text-gradient-gold animate-bounce-in" style={{animationDelay: `${index * 0.2}s`}}>
                          <AnimatedNumber targetNumber={achievement.targetNumber} />{achievement.label === "Success Rate" ? "%" : "+"}
                        </div>
                        <div className="text-sm text-muted-foreground">{achievement.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section ref={journeyRef} className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20 scroll-animate animate-fade-in-up">
              <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
                <TrendingUp className="w-5 h-5 mr-2 animate-pulse" />
                Our Evolution
              </Badge>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
                Milestones & <span className="text-gradient-rainbow">Significant Achievements</span>
              </h2>
            </div>
            <div className="relative">
                {/* Central line for desktop */}
                <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 w-1 h-full bg-primary/20 rounded-full">
                    <div className="absolute top-0 w-full h-full bg-gradient-to-b from-primary-glow/50 via-primary/30 to-primary-glow/50 animate-line-glow"></div>
                </div>
                {/* Timeline items container */}
                <div className="space-y-16 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-16">
                    {journey.map((item, index) => (
                        <div key={index} className={`relative lg:flex ${index % 2 === 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                            {/* Card content */}
                            <div className="w-full lg:w-1/2 scroll-animate animate-fade-in-up" style={{animationDelay: `${index * 0.15}s`}}>
                                <Card className="bg-gradient-card glass-strong border-primary/20 shadow-luxury hover-lift card-interactive group overflow-hidden relative z-10">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8 animate-bg-pulse"></div>
                                    <CardContent className="p-8 relative z-10">
                                        <div className="text-5xl font-extrabold text-primary-glow/30 mb-4 group-hover:text-primary-glow/50 transition-colors">{item.year}</div>
                                        <h3 className="text-xl font-bold mb-3 text-gradient-gold">{item.title}</h3>
                                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{item.description}</p>
                                        <Badge variant="secondary" className="bg-primary/10 text-primary-glow px-3 py-1"><ChevronsRight className="w-4 h-4 mr-1 text-primary-glow"/>{item.milestone}</Badge>
                                    </CardContent>
                                </Card>
                            </div>
                            {/* Desktop timeline connector and dot */}
                            <div className={`hidden lg:flex w-1/2 items-center justify-center ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'}`}>
                                <div className="absolute w-6 h-6 bg-primary-glow border-4 border-background rounded-full z-20 shadow-gold animate-pulse-slow-border"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section ref={valuesRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden border-b border-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Award className="w-5 h-5 mr-2 animate-spin-slow" />
              Our Core Ethos
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Principles That <span className="text-gradient-rainbow">Steer Our Success</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up" style={{animationDelay: `${0.1 * index}s`}}>
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-bg-pulse`}></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float-icon" style={{animationDelay: `${index * 0.05}s`}}>{value.icon}</div>
                  <h3 className="text-xl font-bold mb-3 text-gradient-gold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Godsy Section */}
      <section ref={whyGodsyRef} className="py-24 px-4 bg-dark-lighter scroll-animate relative overflow-hidden border-b border-primary/10">
          <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-20 scroll-animate animate-fade-in-up">
                  <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
                      <Handshake className="w-5 h-5 mr-2 animate-pulse" />
                      Our Unique Edge
                  </Badge>
                  <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
                      Your Partner for <span className="text-gradient-rainbow">Unrivaled Digital Success</span>
                  </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                  {whyGodsyDifferentiators.map((differentiator, index) => (
                      <div key={index} className="scroll-animate animate-fade-in-up" style={{ animationDelay: `${0.1 * index}s` }}>
                          <div className="text-center p-6 rounded-2xl group hover:bg-card/50 transition-colors duration-300">
                              <div className="mb-6 flex justify-center text-primary-glow group-hover:scale-125 transition-transform duration-500 animate-float-icon">
                                  {differentiator.icon}
                              </div>
                              <h3 className="text-xl font-bold mb-3 text-gradient-gold">{differentiator.title}</h3>
                              <p className="text-muted-foreground text-sm leading-relaxed">{differentiator.description}</p>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Our Team Section */}
      <section ref={teamRef} className="py-24 px-4 bg-background scroll-animate relative overflow-hidden stats-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 animate-gradient-slow-reverse z-0"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary/20 px-4 py-2 hover-lift animate-bounce-in text-base md:text-lg">
              <Users className="w-5 h-5 mr-2 animate-bounce" />
              Our Visionaries
            </Badge>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 text-gradient-gold">
              Meet The <span className="text-gradient-rainbow">Driving Force</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
            {team.map((member, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden scroll-animate animate-fade-in-up" style={{animationDelay: `${0.1 * index}s`}}>
                <CardContent className="p-8 text-center relative z-10 flex flex-col items-center">
                  <div className="mb-6 relative">
                    <img
                      // SOLUTION: Added robust DiceBear API fallback for missing images.
                      src={member.image || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(member.name)}&backgroundType=gradientLinear&backgroundColor=b6e3f4,c0aede,d1d4f9&size=128`}
                      alt={`Profile of ${member.name}`}
                      className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-500 shadow-luxury hover:shadow-glow border-4 border-primary/20 hover:border-primary-glow/50"
                    />
                    <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-primary-glow animate-pulse-border transition-all duration-500"></div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gradient-gold">{member.name}</h3>
                  <p className="text-primary-glow text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-xs mb-4 leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300 ease-in-out">{member.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center mt-auto">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="bg-primary/10 text-primary-glow text-xs px-2 py-1 hover:scale-105 transition-transform">{skill}</Badge>
                    ))}
                  </div>
                  {member.socials && (
                    <div className="flex justify-center gap-4 mt-6">
                      {member.socials.linkedin && (
                        // SOLUTION: Added accessibility and security attributes to external links.
                        <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn of ${member.name}`} className="text-muted-foreground hover:text-blue-500 transition-colors transform hover:scale-125">
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {member.socials.twitter && (
                        <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label={`Twitter of ${member.name}`} className="text-muted-foreground hover:text-blue-400 transition-colors transform hover:scale-125">
                          <Twitter className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-24 px-4 bg-gradient-hero scroll-animate relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8 scroll-animate animate-fade-in-up">
            <Rocket className="w-24 h-24 text-primary-glow mx-auto animate-float-icon shadow-gold drop-shadow-lg" />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ready to <span className="text-gradient-rainbow">Ignite Your Digital Future?</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Let's collaborate and forge something truly extraordinary together.
            Join us in pioneering the next wave of digital transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button size="lg" className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary-glow hover-rainbow group rounded-2xl font-bold" onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/contact" aria-label="Start a Project with Godsy">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                Start Your Project
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-6 border-primary/50 text-primary-glow hover:bg-primary/20 hover:text-white btn-magnetic glass-strong shadow-card hover:shadow-luxury rounded-2xl font-bold" onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave} asChild>
              <a href="/careers" aria-label="Join Our Team at Godsy">
                <Users className="mr-3 w-5 h-5" />
                Join Our Team
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;