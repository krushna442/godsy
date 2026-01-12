import { Link } from "react-router-dom";
import Header from "@/components/Header";
// import Footer from "@/components/Footer"; // Removed as per comment, usually App.tsx handles this now.
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger
} from "@/components/ui/accordion";
import {
  Code,
  Smartphone,
  Palette,
  ArrowRight,
  Star,
  CheckCircle,
  Globe,
  Zap,
  Shield,
  Users,
  Sparkles,
  Rocket,
  Target,
  Award,
  TrendingUp,
  Heart,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  Lightbulb,
  Cloud,
  Monitor,
  LayoutGrid,
  Feather,
  Megaphone,
  Newspaper,
  CalendarDays,
  Gem,
  ClipboardList,
  BarChart as ChartBar,
  Workflow,
  // New icons for Technology Stack (Lucide):
  Database,
  Settings,
  CodeSquare,
  PieChart,
  Brush,
  // Social Media Icons
  // Removed Facebook, Instagram, Linkedin from import as they are no longer used in the Hero section.
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

// Assuming types.ts defines NavLinkItem and possible icon types
interface NavLinkItem {
    href: string;
    label: string;
    icon?: React.ElementType; // Lucide icon component
    subLinks?: NavLinkItem[];
}

interface ServiceCardData {
  icon: React.ReactElement;
  title: string;
  description: string;
  features?: string[];
  price: string;
  popular?: boolean;
}

interface TechnologyData {
    name: string;
    level: number;
    icon: string; // Changed to string for emojis or specific char for simplicity, if Lucide, would be React.ElementType
    color: string;
}

interface ProcessStepData {
    step: string;
    title: string;
    description: string;
    icon: React.ReactElement;
    duration: string;
}

interface FeatureData {
    icon: React.ReactElement;
    title: string;
    description: string;
}

interface TestimonialData {
    name: string;
    role: string;
    image: string;
    content: string;
    rating: number;
    company?: string;
}

interface StatData {
    number: string;
    label: string;
    icon: React.ReactElement;
}

interface PortfolioItem {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    category: "All" | "Web Development" | "Mobile Apps" | "UI/UX Design" | "Digital Marketing";
    link?: string;
}

interface FAQItem {
    question: string;
    answer: string;
}

interface BlogPostItem {
    id: string;
    title: string;
    summary: string;
    image: string;
    date: string;
    category: string;
    link: string;
}

// --- NEW INTERFACES FOR SOLUTIONS HUB ---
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
// --- END NEW INTERFACES ---

// --- NEW INTERFACE FOR HERO SLIDER ---
interface HeroSlideData {
    id: string;
    tagline: string;
    mainTitle: string; // "MyDigital Crown" / "Crafting Your Digital"
    highlightTitle: string; // "Digital Marketing" / "Masterpiece"
    subTitle: string; // "Company In India" / "Across India"
    description: string;
    cta1Text: string;
    cta1Link: string;
    cta2Text: string;
    cta2Link: string;
    image: string; // Path to your hero image
    gemIconColor: string; // Tailwind class for the Gem icon color
    highlightGradient: string; // Tailwind class for the highlight title gradient
}
// --- END NEW INTERFACE ---

// --- NEW INTERFACE FOR ABOUT SECTION CORE PRINCIPLES ---
interface CorePrincipleData {
    icon: React.ReactElement;
    title: string;
    description: string;
}
// --- END NEW INTERFACE ---

// --- NEW INTERFACE FOR TECHNOLOGY CATEGORIES ---
interface TechnologyCategoryData {
    id: string;
    name: string;
    icon: React.ElementType; // Lucide icon for the category
    description: string;
    technologies: TechnologyData[];
}
// --- END NEW INTERFACE ---


const Index = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [activeCategory, setActiveCategory] = useState<PortfolioItem['category']>('All');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const statsRef = useRef<HTMLDivElement>(null); // Ref for the stats section visibility (now used in About)
  const faqRef = useRef<HTMLDivElement>(null);
  const solutionsHubRef = useRef<HTMLDivElement>(null); // Ref for Solutions Hub

  // Hero Slider Auto-advance
  const heroSlides: HeroSlideData[] = [
    {
        id: "1",
        tagline: "Digital Marketing Solutions Designed for Your Success",
        mainTitle: "Godsy Tech",
        highlightTitle: "Digital Marketing", // This will get the gradient
        subTitle: "Company In Odisha",
        description: "Our team is committed to collaborating with your business to craft the ideal strategy and deliver high-quality campaigns, creatives, and landing pages that drive profitable growth.",
        cta1Text: "Contact Us",
        cta1Link: "/contact",
        cta2Text: "Know More",
        cta2Link: "/services",
        image: "../images/godsy3.svg", // Replaced placeholder
        gemIconColor: "text-yellow-400",
        highlightGradient: "from-yellow-300 via-yellow-400 to-yellow-500" // Applies to highlightTitle
    },
    {
        id: "2",
        tagline: "Innovating Web & Mobile Experiences",
        mainTitle: "Godsy Tech",
        highlightTitle: "Blueprint", // This will get the gradient
        subTitle: "for Tomorrow",
        description: "From stunning web applications to intuitive mobile apps, we build scalable and secure solutions that elevate your brand and engage your users.",
        cta1Text: "Our Projects",
        cta1Link: "/portfolio",
        cta2Text: "Web Services",
        cta2Link: "/services/web-development",
        image: "images/godsy1.svg", // Replaced placeholder
        gemIconColor: "text-blue-400",
        highlightGradient: "from-blue-400 via-blue-500 to-blue-600" // Applies to highlightTitle
    },
    {
        id: "3",
        tagline: "Award-Winning UI/UX & Graphic Design",
        mainTitle: "Visualizing Your",
        highlightTitle: "Brand's Future", // This will get the gradient
        subTitle: "with Creative Design",
        description: "We bring your vision to life with captivating UI/UX and bespoke graphic designs, ensuring a memorable and impactful presence in the digital landscape.",
        cta1Text: "View Designs",
        cta1Link: "/portfolio",
        cta2Text: "Design Services",
        cta2Link: "/services/ui-ux-design",
        image: "images/godsy2.svg", // Filled in missing image
        gemIconColor: "text-pink-400",
        highlightGradient: "from-pink-400 via-pink-500 to-pink-600" // Applies to highlightTitle
    },
  ];

  const currentSlide = heroSlides[currentSlideIndex];

  // Hero Slider Navigation Functions
  const goToNextSlide = () => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
  };

  const goToPrevSlide = () => {
      setCurrentSlideIndex((prevIndex) =>
          (prevIndex - 1 + heroSlides.length) % heroSlides.length
      );
  };

  const goToSlide = (index: number) => {
      setCurrentSlideIndex(index);
  };

  // Magnetic Button Effect Handler - Updated to handle both button and anchor elements
  const handleMagneticMouseMove = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    const rect = targetElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    targetElement.style.setProperty('--mouse-x', `${x / rect.width * 100}%`);
    targetElement.style.setProperty('--mouse-y', `${y / rect.height * 100}%`);
  };

  const handleMagneticMouseLeave = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const targetElement = e.currentTarget;
    targetElement.style.setProperty('--mouse-x', '50%'); // Reset to center
    targetElement.style.setProperty('--mouse-y', '50%'); // Reset to center
  };
  
  const testimonials: TestimonialData[] = [
    {
      name: "BALARAM BAGARTY",
      role: "CEO, TechStart Inc.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      content: "Godsy transformed our business with an incredible web application. Their team's expertise and attention to detail exceeded our expectations. Truly a **Best Software Company in India**!",
      rating: 5,
      company: "CORENOVA AGENCY PVT LTD"
    },
    {
      name: "NIRANJAN KHILAR",
      role: "Founder, CORENOVA AGENCY PVT LTD",
      image: "https://randomuser.me/api/portraits/men/44.jpg",
      content: "The mobile app they developed for us has been a game-changer. Professional, reliable, and delivered exactly what we needed. Best **Mobile app devlopment company in Bhubaneswar**.",
      rating: 5,
      company: "CORENOVA AGENCY PVT LTD"
    },
    {
      name: "TEJOSWINI PATRA",
      role: "HUMAN RESOURCE MANAGER, CORENOVA AGENCY PVT LTD",
      image: "https://randomuser.me/api/portraits/women/67.jpg",
      content: "Their design work is absolutely stunning. They captured our brand perfectly and created designs that truly resonate with our audience. Top **UI/UX graphic design** expertise.",
      rating: 5,
      company: "CORENOVA AGENCY PVT LTD"
    },
    {
      name: "SUBHRANSU SWAIN",
      role: "DEVELOPER, CORENOVA AGENCY PVT LTD",
      image: "https://randomuser.me/api/portraits/men/78.jpg",
      content: "Outstanding technical expertise and project management. They delivered our complex platform ahead of schedule. A truly reliable **Web Development Company in India**.",
      rating: 5,
      company: "CORENOVA AGENCY PVT LTD"
    },
    {
      name: "PRIYA SHARMA",
      role: "Marketing Director, Global Brands",
      image: "https://randomuser.me/api/portraits/women/42.jpg",
      content: "The digital marketing strategy implemented by Godsy Tech boosted our online engagement significantly. Highly recommend their innovative approach! The **Best Digital Marketing Company in Odisha**.",
      rating: 5,
      company: "DIGITAL INNOVATORS"
    }
  ];

  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    const slideTimer = setInterval(goToNextSlide, 7000); // Auto-advance hero slides

    return () => {
      clearInterval(testimonialTimer);
      clearInterval(slideTimer); // Clear slide timer on unmount
    };
  }, [testimonials.length, heroSlides.length]); // Corrected dependencies

  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setSparkles(newSparkles);
    };

    generateSparkles();
    const interval = setInterval(generateSparkles, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('stats-section')) { // This now targets the stats within "About Godsy"
              setStatsVisible(true);
            }
          } else {
            // entry.target.classList.remove('is-visible'); // Optional: uncomment to re-trigger animations
          }
        }
      },
      observerOptions
    );

    // Observe all scroll-animate elements
    document.querySelectorAll('.scroll-animate').forEach(el => observer.observe(el));

    // Explicitly observe refs if needed for specific triggers
    if (statsRef.current) { observer.observe(statsRef.current); } // Observe statsRef here for About section stats
    if (faqRef.current) { observer.observe(faqRef.current); }
    if (solutionsHubRef.current) { observer.observe(solutionsHubRef.current); } // Observe solutions hub

    return () => observer.disconnect();
  }, []);

  const corePrinciples: CorePrincipleData[] = [
    {
        icon: <Lightbulb className="w-8 h-8 text-primary-glow" />,
        title: "Innovation Driven",
        description: "We constantly explore cutting-edge technologies to deliver forward-thinking and unique solutions for our clients."
    },
    {
        icon: <Users className="w-8 h-8 text-primary-glow" />,
        title: "Client-Centric Approach",
        description: "Your vision is our mission. We collaborate closely, ensuring solutions are tailored, transparent, and meet your exact needs."
    },
    {
        icon: <Award className="w-8 h-8 text-primary-glow" />,
        title: "Excellence in Execution",
        description: "From concept to deployment, we maintain the highest standards of quality, security, and performance in every project."
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-primary-glow" />,
        title: "Sustainable Growth",
        description: "We build scalable solutions designed to adapt and grow with your business, ensuring long-term success and digital relevance."
    }
  ];

  const services: ServiceCardData[] = [
    {
      icon: <Megaphone className="w-10 h-10 text-background" />,
      title: "Digital Marketing",
      description: "As a leading **Digital Marketing Agency in India** and **Digital Marketing Agency in Bhubaneswar**, we boost your online presence with comprehensive strategies. We deliver **Best Online marketing in India** and **Best Online marketing in Bhubaneswar**, ensuring **Best Internet Marketing** that drives real results. Our services include **Digital advertising**, **Web marketing**, and robust **Online promotion**, making us the **Top Digital Marketing Agency In India**.",
      features: [
        "**SEO (Search Optimization)** to rank higher (e.g., in Bhubaneswar and India)",
        "**PPC (Pay Per Click)** for instant, targeted traffic",
        "**Email marketing** for effective customer retention",
        "**Social media marketing** across all major platforms",
        "**Content marketing** for engaging narratives (blogs, videos, infographics)",
        "**Affiliate marketing** to expand your reach",
        "Google Ads & Facebook Ads management",
        "Utilizing Google Analytics, HubSpot, and SEMrush for insights",
        "In-depth **Target audience** analysis for B2B and B2C digital marketing"
      ],
      price: "Starting from ₹4,999",
      popular: true,
    },
    {
      icon: <Code className="w-10 h-10 text-background" />,
      title: "Web Development",
      description: "We are the **Best Software Company in India** and **Best Software Company in Bhubaneswar** for **Web Development**. Our expertise in **Front-end development**, **Back-end development**, and **Full-stack development** creates professional **E-commerce websites** and custom web applications that drive business growth. We specialize in robust **Website programming**.",
      features: [
        "Responsive Design & CMS Integration (WordPress, Shopify)",
        "Custom Web Apps with HTML, JavaScript, and Python expertise",
        "Secure & Scalable E-commerce Solutions (for India & Bhubaneswar)",
        "Advanced Website programming and database integration",
        "API Development and Seamless Integration",
        "**Web Devlopment service in Bhubaneswar** and **Web Devlopment service in India**"
      ],
      price: "Starting from ₹14,999",
    },
    {
      icon: <Smartphone className="w-10 h-10 text-background" />,
      title: "Mobile App Development",
      description: "As a premier **Mobile app devlopment company in India** and **Mobile app devlopment company in Bhubaneswar**, we craft native and cross-platform mobile applications that deliver exceptional user experiences. We are experts in **Mobile application Devlopment in India** and **Mobile application Devlopment in Bhubaneswar**, including specialized **E-commerce apps Devlopment in Bhubaneswar**.",
      features: [
        "iOS & Android Native App Development",
        "React Native for efficient Cross-Platform Apps",
        "Seamless App Store & Google Play Publishing",
        "Performance Optimization & Scalability",
        "Dedicated **UI/UX graphic design for mobile apps**"
      ],
      price: "Starting from ₹49,999",
    },
    {
      icon: <Feather className="w-10 h-10 text-background" />,
      title: "UI/UX Design & Graphics",
      description: "We offer **Best Graphic Design** services, specializing in **UI design** and **UX design** to create beautiful, intuitive interfaces. Our expertise covers comprehensive **Web design**, iconic **Logo design**, impactful **Poster design**, informative **Infographic design**, and captivating **Social media graphics**. We are a trusted **Graphic design agency**.",
      features: [
        "User Research & Wireframing for optimal user flows",
        "Interactive Prototyping & Usability Testing",
        "Strong Brand Identity & Style Guide creation",
        "Stunning **3D illustration** & **Digital illustration services**",
        "Visual design for both web and mobile platforms"
      ],
      price: "Starting from ₹7,999",
    },
    {
      icon: <ClipboardList className="w-10 h-10 text-background" />,
      title: "Legal Solutions",
      description: "Your trusted **Legal Solutions Company** offering **Best legal solutions for small businesses** and **Affordable legal help for startups**. We provide comprehensive **Legal document preparation services** and expert **Business legal solutions** to protect your business interests and ensure full compliance.",
      features: [
        "Business & Contract Law Advisory",
        "Intellectual Property Rights protection",
        "Company Incorporation & Regulatory Compliance",
        "Startup Legal Guidance & Support",
        "Dispute Resolution & Litigation Support"
      ],
      price: "Starting from ₹9,999",
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-background" />,
      title: "GST & Tax Solutions",
      description: "Reliable **GST & Tax in India** services to help you stay compliant, minimize liabilities, and streamline your financial operations. We offer specialized **GST registration for small businesses** and seamless **GST compliance for startups** in India.",
      features: [
        "GST Registration & Timely Filing",
        "Comprehensive Income Tax Return Filing",
        "Strategic Tax Planning & Advisory",
        "Compliance & Audit Support Services",
        "Financial Consulting & Reporting"
      ],
      price: "Starting from ₹2,999",
    },
  ];

  // Data for the "India Digital Marketing Strategy" styled services section
  const digitalMarketingServicesList = [
    {
      step: "01",
      title: "Search Engine Optimization (SEO)",
      description: "SEO is the backbone of any digital strategy. As a leading SEO Company, we help businesses rank higher on search engines like Google, making them more visible to potential customers.",
    },
    {
      step: "02",
      title: "Social Media Marketing (SMM)",
      description: "We craft engaging social media campaigns across platforms like Facebook, Instagram, and LinkedIn that drive engagement and build your brand image.",
    },
    {
      step: "03",
      title: "Pay-Per-Click (PPC)",
      description: "Running targeted PPC campaigns can drive instant traffic and improve conversion rates. We design cost-effective ads that resonate with your audience.",
    },
    {
      step: "04",
      title: "Web Design And Development",
      description: "A professional website can make or break your online presence. As a Website Design Company, we build visually stunning, user-friendly, and responsive websites that convert visitors into customers.",
    }
  ];

  // REDESIGNED TECHNOLOGY STACK DATA
  const technologyCategories: TechnologyCategoryData[] = [
    {
        id: "frontend",
        name: "Frontend Development",
        icon: CodeSquare,
        description: "Crafting intuitive and engaging user interfaces that bring your brand to life with modern web technologies.",
        technologies: [
            { name: "React", level: 95, icon: "⚛️", color: "from-blue-400 to-blue-600" },
            { name: "Next JS", level: 85, icon: "➡️", color: "from-gray-700 to-gray-900" },
            { name: "Vue.js", level: 75, icon: "💚", color: "from-green-500 to-green-700" },
            { name: "HTML", level: 90, icon: "🌐", color: "from-orange-500 to-red-500" },
            { name: "CSS/Tailwind", level: 88, icon: "🌬️", color: "from-cyan-400 to-teal-600" },
            { name: "JavaScript", level: 85, icon: "⚡", color: "from-yellow-300 to-yellow-500" },
            { name: "TypeScript", level: 88, icon: "🔷", color: "from-blue-500 to-indigo-600" },
        ]
    },
    {
        id: "backend",
        name: "Backend & DevOps",
        icon: Settings, // Using Settings for backend/infrastructure
        description: "Building robust, scalable, and secure server-side applications and managing cloud infrastructure for seamless operations.",
        technologies: [
            { name: "Node.js", level: 90, icon: "🟢", color: "from-green-400 to-green-600" },
            { name: "Python", level: 80, icon: "🐍", color: "from-yellow-400 to-blue-700" },
            { name: "Java", level: 70, icon: "☕", color: "from-red-500 to-orange-500" },
            { name: "Spring Boot", level: 65, icon: "🍃", color: "from-green-600 to-green-800" },
            { name: "AWS", level: 75, icon: "☁️", color: "from-orange-400 to-orange-600" },
            { name: "Docker", level: 70, icon: "🐳", color: "from-blue-500 to-blue-700" },
            { name: "Kubernetes", level: 60, icon: "☸️", color: "from-blue-400 to-blue-600" },
        ]
    },
    {
        id: "databases",
        name: "Databases & Data",
        icon: Database,
        description: "Designing efficient database architectures and implementing solutions for data storage, retrieval, and analysis.",
        technologies: [
  { name: "MongoDB", level: 78, icon: "🍃", color: "from-green-500 to-green-700" },
  { name: "PostgreSQL", level: 75, icon: "🐘", color: "from-blue-600 to-blue-800" },
  { name: "MySQL", level: 70, icon: "🐬", color: "from-blue-400 to-blue-600" },
  { name: "Firebase Firestore", level: 82, icon: "🔥", color: "from-yellow-400 to-red-500" },
  { name: "Redis", level: 76, icon: "🚀", color: "from-red-500 to-red-700" },
  { name: "Cassandra", level: 72, icon: "💠", color: "from-indigo-500 to-indigo-700" },
  { name: "SQLite", level: 68, icon: "🧱", color: "from-gray-500 to-gray-700" },
  
]

    },
    {
        id: "uiux",
        name: "UI/UX & Design",
        icon: Brush,
        description: "Creating intuitive user experiences and visually stunning interfaces that captivate and convert.",
        technologies: [
            { name: "Figma", level: 92, icon: "📐", color: "from-red-400 to-pink-500" },
            { name: "Adobe XD", level: 80, icon: "🅧", color: "from-purple-500 to-indigo-500" },
            { name: "Sketch", level: 75, icon: "🎨", color: "from-orange-400 to-red-400" },
            { name: "Adobe Photoshop", level: 88, icon: "🖌️", color: "from-blue-500 to-indigo-600" },
            { name: "Adobe Illustrator", level: 84, icon: "✏️", color: "from-yellow-400 to-orange-500" },
            { name: "Canva", level: 86, icon: "🎭", color: "from-cyan-400 to-blue-500" },
            { name: "Framer", level: 78, icon: "⚡", color: "from-violet-500 to-purple-700" },
            { name: "Blender", level: 72, icon: "🌀", color: "from-orange-500 to-amber-600" },
            { name: "Miro", level: 79, icon: "🧠", color: "from-yellow-300 to-orange-400" },
            { name: "Notion", level: 83, icon: "📓", color: "from-gray-500 to-gray-700" },
        ]
    },
    {
        id: "marketing",
        name: "Marketing & CMS",
        icon: PieChart,
        description: "Driving digital growth with strategic marketing tools, powerful analytics, and flexible content management systems.",
        technologies: [
            { name: "Google Analytics", level: 80, icon: "📊", color: "from-purple-500 to-indigo-700" },
            { name: "SEMrush", level: 70, icon: "🔍", color: "from-blue-300 to-cyan-500" },
            { name: "WordPress", level: 70, icon: "📝", color: "from-blue-500 to-indigo-500" },
            { name: "Shopify", level: 75, icon: "🛍️", color: "from-green-400 to-emerald-600" },
            { name: "Google Tag Manager", level: 68, icon: "🏷️", color: "from-sky-400 to-blue-500" },
            { name: "Ahrefs", level: 72, icon: "🧭", color: "from-indigo-500 to-blue-600" },
            { name: "Google Ads", level: 78, icon: "💰", color: "from-green-500 to-emerald-700" },
            { name: "Meta Ads Manager", level: 73, icon: "📱", color: "from-blue-600 to-indigo-700" },
            { name: "Google Data Studio (Looker)", level: 70, icon: "📈", color: "from-blue-500 to-cyan-600" },
        ]
    }
  ];

  const process: ProcessStepData[] = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We analyze your requirements, conduct market research, and create a detailed project roadmap for your next big idea.",
      icon: <Lightbulb className="w-8 h-8 text-primary-glow" />,
      duration: "1-2 weeks",
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Creating intuitive wireframes, stunning mockups, and interactive prototypes for optimal user experience and aesthetic appeal.",
      icon: <Palette className="w-8 h-8 text-primary-glow" />,
      duration: "2-3 weeks",
    },
    {
      step: "03",
      title: "Development",
      description: "Building your solution with clean, scalable code, adhering to industry best practices in **Front-end development** and **Back-end development**.",
      icon: <Code className="w-8 h-8 text-primary-glow" />,
      duration: "4-8 weeks",
    },
    {
      step: "04",
      title: "Testing & Launch",
      description: "Rigorous testing, quality assurance, and smooth deployment to production, ensuring perfection and stability.",
      icon: <Rocket className="w-8 h-8 text-primary-glow" />,
      duration: "1-2 weeks",
    },
    {
        step: "05",
        title: "Support & Optimization",
        description: "Ongoing maintenance, dedicated support, and continuous performance optimization to ensure long-term success and growth.",
        icon: <Monitor className="w-8 h-8 text-primary-glow" />,
        duration: "Ongoing",
    }
  ];

  const features: FeatureData[] = [
    {
      icon: <Zap className="w-8 h-8 text-primary-glow" />,
      title: "Lightning Fast Delivery",
      description: "Optimized workflows ensure rapid deployment without compromising quality, getting your project to market sooner.",
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-glow" />,
      title: "Robust Security & Reliability",
      description: "Enterprise-grade security standards and dependable performance you can trust, protecting your assets and data.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary-glow" />,
      title: "Dedicated Client Support",
      description: "Our team is always here when you need us, providing responsive and expert assistance every step of the way.",
    },
    {
        icon: <Award className="w-8 h-8 text-primary-glow" />,
        title: "Award-Winning Expertise",
        description: "Leverage our team's certified skills and industry recognition for your projects, ensuring top-tier results.",
    },
    {
        icon: <CheckCircle className="w-8 h-8 text-primary-glow" />,
        title: "Quality Assurance",
        description: "Comprehensive testing and rigorous quality checks ensure flawless performance and exceptional user experience.",
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-primary-glow" />,
        title: "Scalable Solutions",
        description: "Build for the future with solutions designed to grow seamlessly with your business needs and evolving demands.",
    }
  ];

  const stats: StatData[] = [
    { number: "10+", label: "Projects Completed", icon: <Target className="w-6 h-6" /> },
    { number: "10+", label: "Happy Clients", icon: <Heart className="w-6 h-6" /> },
    { number: "98%", label: "Success Rate", icon: <Award className="w-6 h-6" /> },
    { number: "1+", label: "Years Experience", icon: <TrendingUp className="w-6 h-6" /> }
  ];

  const portfolioItems: PortfolioItem[] = [
    {
      id: "1",
      title: "E-commerce Platform Redesign",
      description: "Revamped a large-scale e-commerce platform for a fashion brand, improving user experience and conversion rates by 25%. A complete E-commerce website solution.",
      image: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe API", "E-commerce website"],
      category: "Web Development",
      link: "#"
    },
    {
      id: "2",
      title: "Fitness Mobile App",
      description: "Developed a cross-platform mobile application for personal trainers and their clients, featuring workout tracking and video calls. Expert Mobile app devlopment.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["React Native", "iOS Development", "Android Development", "Mobile application Devlopment"],
      category: "Mobile Apps",
      link: "#"
    },
    {
      id: "3",
      title: "Interactive SaaS Dashboard",
      description: "Designed and prototyped a data visualization dashboard for a SaaS product, focusing on clarity and user control. Strong UI design and UX design principles applied.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["Figma", "UI design", "UX design", "Web design"],
      category: "UI/UX Design",
      link: "#"
    },
    {
      id: "4",
      title: "Local Business SEO Campaign",
      description: "Implemented a comprehensive SEO strategy for a local service business, boosting local search rankings and organic traffic by 150%. Achieving Best Online marketing in Bhubaneswar.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2902&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["Google Analytics", "SEMrush", "SEO (Search Engine Optimization)", "Online promotion"],
      category: "Digital Marketing",
      link: "#"
    },
    {
      id: "5",
      title: "Custom CRM Web Application",
      description: "Developed a bespoke CRM solution tailored for a B2B sales team, streamlining client management and sales processes using Full-stack development.",
      image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["React", "Express.js", "PostgreSQL", "Full-stack development", "JavaScript", "Python"],
      category: "Web Development",
      link: "#"
    },
    {
      id: "6",
      title: "Social Media Campaign for Startup",
      description: "Designed and executed a viral social media campaign that generated 1M+ impressions and 10k leads for a new tech startup. Expert Digital advertising and Social media marketing.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Replaced placeholder
      technologies: ["Facebook Ads", "Social media marketing", "Digital advertising", "Web marketing"],
      category: "Digital Marketing",
      link: "#"
    },
    {
        id: "7",
        title: "Healthcare Data Dashboard",
        description: "Created a secure and interactive dashboard for visualizing patient data, improving medical insights and operational efficiency. Leveraging Front-end development and Back-end development expertise.",
        image: "images/health.jpg",
        technologies: ["Angular", "Python", "D3.js", "AWS", "Front-end development", "Back-end development"],
        category: "Web Development",
        link: "#"
    },
    {
        id: "8",
        title: "Fintech Mobile Wallet UI",
        description: "Designed a sleek and secure mobile wallet interface, focusing on ease of use and visual clarity for financial transactions. Top-tier UI/UX graphic design.",
        image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        technologies: ["Figma", "UI/UX graphic design for mobile apps", "Web design", "Logo design"],
        category: "UI/UX Design",
        link: "#"
    }
  ];

  const filteredPortfolio = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  const categories = ["All", "Web Development", "Mobile Apps", "UI/UX Design", "Digital Marketing"];

  const faqs: FAQItem[] = [
    {
      question: "What types of businesses do you work with for software development?",
      answer: "We work with a diverse range of businesses, from startups and small enterprises to large corporations across various industries, providing tailored digital solutions like Front-end development, Back-end development, and Full-stack development to meet their unique needs."
    },
    {
      question: "How long does a typical web development project take for an E-commerce website?",
      answer: "Project timelines vary depending on complexity and scope. A simple **E-commerce website** might take 4-6 weeks, while a complex web application or mobile app could take several months. We provide a detailed timeline after the discovery phase, covering all aspects of Website programming."
    },
    {
      question: "What is your pricing model for Digital Marketing Agency services?",
      answer: "Our pricing is project-based, tailored to your specific requirements. We offer transparent quotes after an initial consultation and project scope definition. We offer competitive rates for Best Online marketing in India and Best Online marketing in Bhubaneswar, including **SEO**, **PPC**, and **Social media marketing**."
    },
    {
      question: "Do you offer post-launch support and maintenance for Mobile app development?",
      answer: "Absolutely! We believe in long-term partnerships. We offer comprehensive post-launch support, maintenance, and optimization services to ensure your **Mobile app development** solution remains secure, up-to-date, and performs optimally. We are a reliable Mobile application Devlopment in India."
    },
    {
        question: "How do you ensure data security for our Legal Solutions?",
        answer: "Data security is paramount. For all our **Business legal solutions** and **Legal document preparation services**, we implement industry-standard security protocols, encryption, regular audits, and secure coding practices to protect your data and ensure compliance with relevant regulations. We are a trusted Legal Solutions Company."
    },
    {
        question: "Can you integrate new features with our existing web marketing systems?",
        answer: "Yes, our solutions are designed with flexibility in mind. We have extensive experience in integrating new applications and platforms with existing databases, CRM systems, ERPs, and third-party APIs for **Web marketing** and **Online promotion**. We also offer expert Digital media strategies."
    }
  ];

  const blogPosts: BlogPostItem[] = [
    {
      id: "1",
      title: "The Future of AI in Web Development & Website Programming",
      summary: "Explore how artificial intelligence is revolutionizing Web Development and Website programming, from automated coding to personalized user experiences. Discover how tools like Python and JavaScript are leveraging AI for Full-stack development.",
      image: "https://guptadeepak.com/content/images/size/w2000/2024/07/The-Future-of-AI-and-Its-Impact-on-Humanity.webp",
      date: "2024-03-15",
      category: "Technology",
      link: "/blog/ai-in-web-development"
    },
    {
      id: "2",
      title: "5 Essential SEO Strategies for Small Businesses & Online Promotion",
      summary: "Learn actionable **SEO (Search Optimization)** tips that can significantly boost your small business's online visibility and attract more customers. Master Online promotion tactics and use Google Analytics effectively. We are the Best Digital Marketing Company in India.",
      image: "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      date: "2024-03-01",
      category: "Digital Marketing",
      link: "/blog/seo-for-small-businesses"
    },
    {
      id: "3",
      title: "Designing for Impact: Principles of Modern UI/UX & Web Design",
      summary: "Dive into the core principles of modern **UI/UX design** and **Web design** that captivate users and drive engagement. Explore trends in Logo design, Poster design, and Social media graphics, brought to you by our expert Graphic design agency.",
      image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      date: "2024-02-20",
      category: "Design",
      link: "/blog/modern-ui-ux-principles"
    }
  ];

  // --- NEW DATA FOR SOLUTIONS HUB (Tree-like structure) ---
  const solutionsHub: SolutionCategory[] = [
    {
      id: "software-dev",
      name: "Software & Web Development",
      icon: Code,
      description: "As the Best Software Company in India and the Best Software Company in Bhubaneswar, we excel in crafting robust digital platforms through Custom Software Product Engineering, specializing in full-cycle development that transforms complex business requirements into high-performance, scalable solutions. We architect intricate backend systems built for speed and data security while delivering captivating user interfaces (UI/UX) using modern frameworks, ensuring that every solution is not only functionally superior but also highly intuitive and user-centric, guaranteeing peak performance and long-term viability for our clients.",
      subCategories: [
        {
          name: "Web Development Services",
          icon: Globe,
          offerings: [
            { name: "Front-end Development", keywords: ["HTML", "JavaScript", "React", "Next.js"] },
            { name: "Back-end Development", keywords: ["Python", "Node.js", "Java", "Spring Boot"] },
            { name: "Full-stack Development", keywords: ["Website programming", "Web Devlopment Company in India", "Custom Web Apps"] },
            { name: "E-commerce Website Solutions", keywords: ["Shopify", "E-commerce apps Devlopment in Bhubaneswar", "Secure Payment Gateways"] },
          ],
        },
        {
          name: "Mobile App Development",
          icon: Smartphone,
          offerings: [
            { name: "Android App Development", keywords: ["Native Android", "Mobile app devlopment company in India"] },
            { name: "iOS App Development", keywords: ["Native iOS", "Mobile application Devlopment in Bhubaneswar"] },
            { name: "Cross-Platform Apps", keywords: ["React Native", "Flutter"] },
          ],
        },
      ],
    },
    {
      id: "digital-marketing",
      name: "Digital Marketing & Growth",
      icon: Megaphone,
      description: "We are the Top Digital Marketing Agency In India and the Top Digital Marketing Agency In Bhubaneswar, providing the Best Online marketing by crafting data-driven strategies that guarantee impactful results. We achieve this by seamlessly integrating high-performance SEO and targeted PPC to expand your online reach, while deploying engaging Social Media Marketing and sophisticated Conversion Rate Optimization (CRO) techniques to efficiently nurture and convert qualified leads into loyal, long-term customers, ensuring a superior and measurable return on investment (ROI).",
      subCategories: [
        {
          name: "Online Strategy & SEO",
          icon: Target,
          offerings: [
            { name: "SEO (Search Engine Optimization)", keywords: ["Best Online marketing in India", "Local SEO", "Technical SEO"] },
            { name: "PPC (Pay Per Click) Campaigns", keywords: ["Digital advertising", "Google Ads", "Conversion Optimization"] },
            { name: "Social Media Marketing", keywords: ["Web marketing", "Online promotion", "Content Curation"] },
            { name: "Content Marketing Strategy", keywords: ["Digital media strategies", "HubSpot", "Blog Management", "Video Marketing"] },
          ],
        },
        {
          name: "Advertising & Analytics",
          icon: ChartBar,
          offerings: [
            { name: "Google Ads Management", keywords: ["Search Ads", "Display Ads", "Remarketing"] },
            { name: "Social Media Ad Campaigns", keywords: ["Facebook Ads", "Instagram Ads", "LinkedIn Ads"] },
            { name: "Advanced Analytics & Reporting", keywords: ["Google Analytics", "SEMrush", "Custom Dashboards"] },
            { name: "Email Marketing Automation", keywords: ["Email marketing", "CRM Integration", "Lead Nurturing"] },
            { name: "Affiliate Marketing Programs", keywords: ["Affiliate marketing", "Partner Network Management"] },
          ],
        },
      ],
    },
    {
      id: "design-ux",
      name: "UI/UX & Graphic Design",
      icon: Feather,
      description: "We are the creative Graphic design agency delivering the Best Graphic Design solutions that capture attention and drive recognition. Our expertise goes beyond aesthetics; we craft visually captivating and strategically aligned designs, from impactful branding and marketing collateral to intuitive user interfaces (UI), ensuring your brand communicates effectively, maintains a consistent, exceptional look across all digital touchpoints, and resonates deeply with your target audience to foster trust and engagement.",
      subCategories: [
        {
          name: "User Experience Design",
          icon: Palette,
          offerings: [
            { name: "User Research & Analysis" },
            { name: "Wireframing & Prototyping" },
            { name: "UI Design (User Interface)" },
            { name: "UX Design (User Experience)" },
            { name: "Usability Testing & Iteration" },
            { name: "Web Design & Responsiveness" },
            { name: "Mobile App UI/UX Design", keywords: ["UI/UX graphic design for mobile apps"] },
          ],
        },
        {
          name: "Visual & Brand Identity",
          icon: Gem,
          offerings: [
            { name: "Logo Design & Branding Guidelines" },
            { name: "Poster Design & Marketing Collateral" },
            { name: "Infographic Design" },
            { name: "Social Media Graphics & Templates" },
            { name: "3D Illustration & Digital Artwork", keywords: ["Digital illustration services"] },
            { name: "Motion Graphics & Animation" },
          ],
        },
      ],
    },
    {
      id: "legal-tax",
      name: "Legal & Compliance",
      icon: ClipboardList,
      description: "We stand as a comprehensive Legal Solutions Company and expert provider of GST & Tax in India services, offering essential business support designed to navigate the complexities of corporate governance and financial regulations. Our expertise ensures total compliance with all statutory requirements, meticulously managing everything from corporate legal documentation and advisory to precise GST filing, income tax planning, and internal audits, ultimately protecting your interests, minimizing liabilities, and allowing your business to operate with confidence and stability.",
      subCategories: [
        {
          name: "Business Legal Services",
          icon: Shield,
          offerings: [
            { name: "Business Formation & Registration" },
            { name: "Contract Drafting & Review" },
            { name: "Intellectual Property Protection" },
            { name: "Startup Legal Guidance", keywords: ["Best legal solutions for small businesses", "Affordable legal help for startups"] },
            { name: "Compliance & Regulatory Advisory", keywords: ["Business legal solutions"] },
          ],
        },
        {
          name: "Tax & Financial Compliance",
          icon: Cloud,
          offerings: [
            { name: "GST Registration & Filing", keywords: ["GST registration for small businesses", "GST compliance for startups"] },
            { name: "Income Tax Return (ITR) Filing" },
            { name: "Strategic Tax Planning & Advisory" },
            { name: "Audit Support & Representation" },
            { name: "Financial Consulting & Reporting" },
          ],
        },
      ],
    },
  ];


  return (
    <div className="min-h-screen bg-background relative overflow-hidden text-foreground">
      {/* Global Particle Background */}
      <div className="particles">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Sparkle Effect */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute w-2 h-2 bg-primary-glow/60 rounded-full animate-sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
            }}
          />
        ))}
      </div>

      <Header />

      {/* Hero Section - Slider Style */}
      <section className="min-h-screen bg-black flex items-center px-4 py-16 sm:py-0 overflow-hidden relative">
        {/* 
          Background video: 
          For this to work, place your video file at `public/images/hero_bg.mp4`
          I've also added a poster image as a fallback for slow connections or unsupported browsers.
        */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/images/hero bg2.mp4" 
          poster=""
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Subtle overlay to enhance contrast for text */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Main Slider Container */}
        <div className="max-w-8xl mx-auto w-full relative z-10 py-20 lg:py-0 px-4">
          <div
            key={currentSlide.id}
            className="relative transition-all duration-1000 ease-out"
          >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              {/* Left Content */}
              <div
                className="text-center lg:text-left order-2 lg:order-1 scroll-animate animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-gray-700 mb-6 sm:mb-8 text-sm sm:text-base font-medium tracking-wide text-white transition-all duration-300">
                  <Gem className={`w-4 h-4 mr-2 ${currentSlide.gemIconColor}`} />
                  <span>{currentSlide.tagline}</span>
                </div>

                <h1
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-4 sm:mb-6 md:mb-8"
                >
                  <span className="block text-white mb-2">
                    {currentSlide.mainTitle}
                  </span>
                  <span
                    className={`block text-transparent bg-clip-text bg-gradient-to-r ${currentSlide.highlightGradient} mb-2`}
                  >
                    {currentSlide.highlightTitle}
                  </span>
                  <span className="block text-white">{currentSlide.subTitle}</span>
                </h1>

                <p
                  className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-6 sm:mb-10 font-light"
                  style={{ animationDelay: "0.6s" }}
                >
                  {currentSlide.description}
                </p>

                <div
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  style={{ animationDelay: "0.8s" }}
                >
                  <Link to={currentSlide.cta1Link}>
                    <Button
                      className="inline-flex items-center btn-gold-gradient px-8 py-3 rounded-full text-lg btn-magnetic"
                      onMouseMove={handleMagneticMouseMove}
                      onMouseLeave={handleMagneticMouseLeave}
                    >
                      {currentSlide.cta1Text}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>

                  <Link to={currentSlide.cta2Link}>
                    <Button
                      variant="outline"
                      className="inline-flex items-center btn-outline-gold px-8 py-3 rounded-full text-lg btn-magnetic"
                      onMouseMove={handleMagneticMouseMove}
                      onMouseLeave={handleMagneticMouseLeave}
                    >
                      {currentSlide.cta2Text}
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Image */}
              <div className="flex justify-center order-1 lg:order-2 lg:justify-end mt-12 lg:mt-0 scroll-animate animate-fade-in-right" style={{ animationDelay: "1s" }}>
                <div className="relative w-full max-w-lg md:max-w-xl lg:max-w-2xl">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.mainTitle}
                    className="relative w-full h-auto object-contain rounded-xl z-10 transition-transform duration-500 hover:scale-105"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Slider Navigation */}
          <div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-4 scroll-animate animate-fade-in-up"
            style={{ animationDelay: "1.2s" }}
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevSlide}
              className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <div className="flex space-x-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlideIndex
                      ? "bg-primary-glow shadow-glow scale-125" // Added shadow-glow for active dot
                      : "bg-gray-500 hover:bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextSlide}
              className="w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-300 hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
            <div className="w-8 h-12 border-2 border-gray-500 rounded-full flex justify-center items-start pt-2">
              <div className="w-1.5 h-3 bg-gray-400 rounded-full animate-scroll-indicator"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Godsy Section - REDESIGNED */}
      <section className="py-24 px-4 bg-dark relative overflow-hidden scroll-animate">
        {/* Beautiful Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 via-accent/5 to-primary/10"></div>
        <div className="absolute top-20 right-20 w-40 h-40 bg-primary-glow/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2.5s'}}></div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="max-w-8xl mx-auto relative z-10">
           {/* Section 1: Introduction with Image */}
           <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-20">
             {/* Left Content - Text first on mobile */}
             <div className="text-center lg:text-left order-2 lg:order-1 scroll-animate animate-fade-in-left">
               {/* Beautiful Badge */}
               <div className="inline-block mb-8">
                <div className="relative">
                   <div className="absolute inset-0 bg-gradient-to-r from-primary-glow to-primary rounded-full blur-sm opacity-70"></div>
                   <span className="relative text-background text-sm font-bold tracking-wide uppercase bg-gradient-to-r from-primary-glow to-primary px-6 py-3 rounded-full shadow-lg">
                     ✨ About Godsy
                   </span>
                 </div>
               </div>

               {/* Stunning Title */}
               <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                 <span className="block text-white mb-2">Your Trusted</span>
                 <span className="block bg-gradient-to-r from-primary-glow via-primary to-accent bg-clip-text text-transparent">
                   Digital Transformation Partner
                 </span>
               </h2>

               {/* Enhanced Description */}
               <p className="text-xl text-foreground/70 mb-10 leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
                 At Godsy Tech, recognized as the Best Software Company in India and Best Software Company in Bhubaneswar, we're more than just a software company; we're your dedicated <span className="text-primary-glow font-medium">digital transformation partners</span>. We empower businesses across India to achieve their digital goals through <span className="text-primary-glow font-medium">innovative technology solutions</span>, from Front-end development to Digital advertising. We're proud to be a Web Devlopment Company in Bhubaneswar and a Top Digital Marketing Agency In India.
               </p>
            </div>

             {/* Right Content - Conceptual Image (below text on mobile) */}
             <div className="">
               <div className="relative group cursor-pointer">
                 {/* Enhanced Gold Light Background Effect */}
                 {/*<div className="absolute inset-0 bg-gradient-to-br from-primary-glow/10 to-primary/10 rounded-3xl opacity-100 transition-all duration-500 group-hover:from-primary-glow/25 group-hover:via-primary/20 group-hover:to-accent/15 group-hover:scale-105 animate-glow-pulse"></div>*/}

                 {/* Multiple Layer Gold Glow Effect */}
                 {/*<div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/15 to-transparent blur-xl"></div>*/}
                 {/*<div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 bg-gradient-to-br from-primary-glow/20 via-transparent to-primary/20 blur-2xl animate-pulse" style={{animationDelay: '0.8s'}}></div>*/}

                 {/* Main Image */}
                 <img
                   src="images/business trust.svg"
                   alt="Godsy Digital Transformation"
                   className="   "
                 />
               </div>
             </div>
          </div>

           {/* Section 2: Our Core Principles */}
           <div className="mt-20 text-center scroll-animate animate-fade-in-up">
              <h3 className="text-3xl md:text-4xl font-bold text-gradient-gold mb-12">
                  Our <span className="text-gradient-rainbow">Core Principles</span>
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {corePrinciples.map((principle, index) => (
                    <Card key={index} className="bg-gradient-card glass-strong border-primary-glow/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden cursor-pointer hover-lift hover-tilt" style={{ animationDelay: `${0.1 * index}s` }}>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/10 to-transparent blur-lg"></div>
                        <CardContent className="p-6 text-center relative z-10">
                            <div className="mb-4 flex justify-center group-hover:scale-125 transition-transform duration-300 animate-float">
                                {principle.icon}
                            </div>
                            <h4 className="text-xl font-semibold text-gradient-gold mb-2 group-hover:text-primary-glow transition-colors duration-300">
                                {principle.title}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {principle.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
              </div>
           </div>

           {/* Section 3: Our Impact (Stats) */}
           <div className="mt-20 stats-section scroll-animate animate-fade-in-up" ref={statsRef}> {/* statsRef moved here */}
              <h3 className="text-3xl md:text-4xl font-bold text-gradient-gold text-center mb-12">
                  Our <span className="text-gradient-rainbow">Impact</span>
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center group hover-lift scroll-animate animate-fade-in-up" style={{ animationDelay: `${0.15 * index}s` }}>
                    <div className="text-primary-glow mb-4 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-bounce-in">
                      {stat.icon}
                    </div>
                    <div className="text-5xl md:text-6xl font-bold text-gradient-gold mb-3 animate-bounce-in group-hover:animate-pulse">
                      {statsVisible ? stat.number : "0"}
                    </div>
                    <div className="text-muted-foreground text-lg">{stat.label}</div>
                  </div>
                ))}
              </div>
           </div>

           {/* Section 4: Featured Services / Pricing Cards */}
           <div className="mt-20 text-center scroll-animate animate-fade-in-up">
              <h3 className="text-3xl md:text-4xl font-bold text-gradient-gold mb-12">
                  Our <span className="text-gradient-rainbow">Featured Services</span>
              </h3>
               <div className="grid md:grid-cols-2 gap-8">
                 {/* Digital Marketing Service (example, take first two detailed service cards) */}
                 <div className="bg-gradient-to-br from-card to-background p-8 rounded-3xl border border-primary-glow/20 hover:border-primary-glow/40 transition-all duration-500 group cursor-pointer relative overflow-hidden backdrop-blur-sm card-interactive hover-lift shadow-card hover-tilt">
                   <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/20 group-hover:via-primary/15 group-hover:to-accent/10"></div>
                   <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/20 to-transparent blur-xl"></div>

                   <div className="relative z-10 text-left">
                     <div className="flex items-center mb-6">
                       <div className="bg-gradient-to-r from-primary-glow to-primary p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                         {services[0].icon}
                       </div>
                       <h3 className="text-2xl font-bold text-white group-hover:text-primary-glow transition-colors duration-300">{services[0].title}</h3>
                     </div>
                     <p className="text-foreground/70 mb-6 text-lg leading-relaxed">
                        We offer the Best Online Marketing in India by delivering integrated, results-focused strategies that ensure your brand dominates the competitive Indian digital landscape. Our core expertise lies in SEO, where we master local and vernacular search optimization to secure top Google rankings and drive high-intent organic traffic, coupled with high-impact Social Media Marketing (SMM) that builds powerful community engagement, capitalizes on trends (like Reels and WhatsApp Business), and converts platform scrolling into direct revenue, ensuring every click translates into measurable business growth
                     </p>
                     <div className="flex items-baseline mb-2">
                       <span className="text-4xl font-black bg-gradient-to-r from-primary-glow to-primary bg-clip-text text-transparent">{services[0].price}</span>
                     </div>
                     <p className="text-muted-foreground">For Indian businesses</p>
                   </div>
                 </div>

                 {/* Web Development Service */}
                 <div className="bg-gradient-to-br from-card to-background p-8 rounded-3xl border border-primary-glow/20 hover:border-primary-glow/40 transition-all duration-500 group cursor-pointer relative overflow-hidden backdrop-blur-sm card-interactive hover-lift shadow-card hover-tilt">
                   <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/20 group-hover:via-primary/15 group-hover:to-accent/10"></div>
                   <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/20 to-transparent blur-xl"></div>

                   <div className="relative z-10 text-left">
                     <div className="flex items-center mb-6">
                       <div className="bg-gradient-to-r from-primary-glow to-primary p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                         {services[1].icon}
                       </div>
                       <h3 className="text-2xl font-bold text-white group-hover:text-primary-glow transition-colors duration-300">{services[1].title}</h3>
                     </div>
                     <p className="text-foreground/70 mb-6 text-lg leading-relaxed">
                        We are the leading Web Development Company in Bhubaneswar, specializing in creating robust, scalable, and conversion-focused E-commerce websites designed to thrive in the Indian market. Our expertise goes beyond beautiful design; we build secure, high-performance online stores optimized for mobile users, equipped with seamless payment gateway integrations (including all local wallets and UPI), and pre-configured with SEO best practices to ensure your products are easily found by customers, turning browsers into buyers and establishing your brand's digital storefront as a powerful revenue engine.
                     </p>
                     <div className="flex items-baseline mb-2">
                       <span className="text-4xl font-black bg-gradient-to-r from-primary-glow to-primary bg-clip-text text-transparent">{services[1].price}</span>
                     </div>
                     <p className="text-muted-foreground">Affordable for Indian startups</p>
                   </div>
                 </div>
               </div>
           </div>

               {/* Section 5: Enhanced CTA Button - Mobile optimized */}
               <div className="text-center mt-20 scroll-animate animate-fade-in-up">
                 <Link to="/about">
                   <div className="relative inline-block group">
                     <div className="absolute inset-0 bg-gradient-to-r from-primary-glow to-primary rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
                     <Button className="relative bg-gradient-to-r from-primary-glow to-primary hover:from-primary hover:to-primary-glow text-background font-bold lg:font-bold px-4 py-2 lg:px-10 lg:py-4 rounded-lg lg:rounded-2xl text-sm lg:text-base shadow-lg lg:shadow-luxury hover:shadow-primary-glow/25 transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1 btn-magnetic"
                             onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                       <Sparkles className="mr-1 lg:mr-3 w-4 h-4 lg:w-6 lg:h-6 group-hover:animate-rotate-once" />
                       <span className="hidden sm:inline">Learn More About Us</span>
                       <span className="sm:hidden">Learn More</span>
                       <ArrowRight className="ml-1 lg:ml-3 w-4 h-4 lg:w-6 lg:h-6 group-hover:translate-x-2 transition-transform duration-300" />
                     </Button>
                   </div>
                 </Link>
               </div>
            </div>
       </section>

      {/* Services Section - India Digital Marketing Strategy Style */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter relative overflow-hidden scroll-animate">
        {/* Beautiful Background Elements */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary-glow/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent/8 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-primary/6 rounded-full blur-2xl animate-pulse" style={{animationDelay: '4s'}}></div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="max-w-8xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Image */}
            <div className="flex justify-center lg:justify-start order-2 lg:order-1 scroll-animate animate-fade-in-left">
              <img
                src="images/meeting infront monitor.svg"
                alt="Digital Marketing Services Illustration"
                className="w-full max-w-md lg:max-w-lg object-contain rounded-3xl shadow-luxury border border-primary-glow/20 transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Right Column: Text Content and Services List */}
            <div className="text-center lg:text-left order-1 lg:order-2 scroll-animate animate-fade-in-right">
              <span className="text-primary-glow text-lg font-bold uppercase mb-4 block">
                — Our Services —
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight text-white mb-6">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-glow to-primary">
                  India Digital Marketing Strategy
                </span>
                <span className="block mt-2"> & Expert Digital Marketing Services</span>
              </h2>

              <p className="text-lg text-foreground/70 mb-10 max-w-xl mx-auto lg:mx-0">
                Looking for specialized India Digital Marketing expertise to boost your visibility in India? Explore our top-tier Digital Marketing services below, designed to deliver data-driven results. Each service is tailored to the Indian market, ensuring your business stays competitive in this growing digital landscape.
              </p>

              {/* Services List */}
              <div className="space-y-8">
                {digitalMarketingServicesList.map((service, index) => (
                  <div key={index} className="flex flex-col sm:flex-row items-start lg:items-center text-left group hover:bg-card/20 p-4 rounded-xl transition-all duration-300 hover-lift relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                    <div className="flex-shrink-0 text-3xl font-bold text-primary-glow/50 group-hover:text-primary-glow transition-colors duration-300 mr-6 mb-4 sm:mb-0 transform group-hover:scale-110 animate-float-reverse" style={{animationDelay: `${index * 0.2}s`}}>
                      {service.step}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-glow transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-base leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 ml-auto mt-4 sm:mt-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300">
                      <ArrowRight className="w-6 h-6 text-primary-glow" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise: Your Digital Blueprint (Solutions Hub) */}
      <section ref={solutionsHubRef} className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter relative overflow-hidden scroll-animate">
          {/* Background elements */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-primary-glow/10 rounded-full blur-3xl animate-float-reverse opacity-70" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/8 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse-slow" style={{animationDelay: '3s'}}></div>
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="max-w-8xl mx-auto relative z-10">
            <div className="text-center mb-20 scroll-animate animate-fade-in-up">
              <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
                <Gem className="w-4 h-4 mr-2 animate-pulse" />
                Our Expertise
              </Badge>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
                Your Digital <span className="text-gradient-rainbow">Blueprint</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Explore our interconnected ecosystem of services, designed to guide your business through every stage of digital transformation, from Front-end development to Digital media strategies. We are a trusted Software Company in Bhubaneswar.
              </p>
            </div>

            <div className="columns-1 md:columns-2 xl:columns-4 gap-8 space-y-8">
              {solutionsHub.map((category, catIndex) => (
                <Card
                  key={category.id}
                  className="break-inside-avoid bg-gradient-card glass-strong border-primary-glow/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden cursor-pointer scroll-animate animate-fade-in-up hover-tilt"
                  style={{ animationDelay: `${0.1 * catIndex}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/10 to-transparent blur-lg"></div>

                  <CardContent className="p-6 relative z-10 flex flex-col h-full">
                    <div className="flex items-center mb-6">
                      <div className="bg-gradient-to-r from-primary-glow to-primary p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                        <category.icon className="w-8 h-8 text-background group-hover:animate-pulse" />
                      </div>
                      <h3 className="text-2xl font-bold text-gradient-gold group-hover:text-primary-glow transition-colors duration-300">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-grow">
                      {category.description.split('**').map((part, i) => (
                          i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
                      ))}
                    </p>

                    <div className="space-y-6 mt-6 pt-4 border-t border-primary-glow/10 relative">
                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary-glow/20 rounded-full"></div>

                        {category.subCategories.map((subCat, subIndex) => (
                            <div key={subCat.name + subIndex} className="relative pl-6">
                                <div className="absolute left-0 top-3 h-0.5 w-4 bg-primary-glow/30 rounded-full"></div>
                                <div className="flex items-center text-lg font-semibold text-white mb-2 group-hover:text-primary-glow transition-colors duration-300">
                                    {subCat.icon && <subCat.icon className="w-5 h-5 mr-2 text-primary-glow group-hover:animate-wiggle" />}
                                    {subCat.name}
                                </div>
                                <ul className="list-none text-muted-foreground text-sm space-y-3 ml-2 border-l border-primary-glow/10 pl-6 py-2">
                                    {subCat.offerings.map((offering, offerIndex) => (
                                          <li key={offering.name + offerIndex} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:-translate-y-1/2 before:w-2 before:h-2 before:bg-primary-glow before:rounded-full group-hover:before:scale-125 transition-transform duration-300 before:shadow-gold">                                            <span className="text-foreground/80 group-hover:text-white transition-colors duration-300">
                                                {offering.name}
                                                {offering.keywords && (
                                                    <div className="flex flex-wrap gap-1 mt-1">
                                                        {offering.keywords.map((keyword, kwIndex) => (
                                                            <Badge key={kwIndex} variant="secondary" className="bg-primary/5 text-primary-glow text-xs px-2 py-0.5 hover:bg-primary/20 transition-colors duration-300">
                                                                {keyword}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-20 scroll-animate animate-fade-in-up">
                <Link to="/services">
                    <Button className="inline-flex items-center bg-gradient-to-r from-primary-glow to-primary hover:from-primary hover:to-primary-glow text-background font-bold px-10 py-5 rounded-2xl text-xl transition-all duration-300 hover:scale-105 hover:shadow-gold shadow-gold btn-magnetic"
                            onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                      Explore All Solutions
                      <ArrowRight className="ml-3 w-6 h-6" />
                    </Button>
                </Link>
            </div>
          </div>
      </section>

      {/* Our Projects & Portfolio */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter relative overflow-hidden scroll-animate">
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary-glow/10 rounded-full blur-3xl animate-float-reverse opacity-70" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/8 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/5 rounded-full blur-2xl animate-pulse-slow" style={{animationDelay: '3s'}}></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-8xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              <LayoutGrid className="w-4 h-4 mr-2 animate-pulse" />
              Our Portfolio
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Showcasing Our <span className="text-gradient-rainbow">Creative Work</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore a collection of our successful projects that highlight our expertise and dedication to innovation in Web Devlopment service in India and Mobile app devlopment company in Bhubaneswar, including award-winning E-commerce websites and UI/UX graphic design.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16 scroll-animate animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            {categories.map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category as PortfolioItem['category'])}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover-lift btn-magnetic
                            ${activeCategory === category
                                ? 'bg-gradient-to-r from-primary-glow to-primary text-background shadow-gold hover:shadow-glow border-transparent'
                                : 'border-primary-glow/30 text-primary-glow hover:bg-primary-glow/10 hover:border-primary-glow/50 glass-strong'}`}
                onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}
              >
                {category === "Web Development" && <Code className="mr-2 w-4 h-4" />}
                {category === "Mobile Apps" && <Smartphone className="mr-2 w-4 h-4" />}
                {category === "UI/UX Design" && <Feather className="mr-2 w-4 h-4" />}
                {category === "Digital Marketing" && <Megaphone className="mr-2 w-4 h-4" />}
                {category === "All" && <Sparkles className="mr-2 w-4 h-4" />}
                {category}
              </Button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredPortfolio.map((project, index) => (
              <Card key={project.id} className="bg-gradient-card glass-strong border-primary-glow/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden cursor-pointer scroll-animate animate-fade-in-up hover-tilt" style={{ animationDelay: `${0.1 * index}s` }}>
                 <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/10 to-transparent blur-lg"></div>

                <Link to={project.link || '#'} className="block relative z-10 p-4">
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                        <Badge className="bg-primary/80 text-background backdrop-blur-sm group-hover:bg-primary-glow transition-colors duration-300">
                            {project.category}
                        </Badge>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gradient-gold mb-3 transition-colors duration-300 group-hover:text-primary-glow">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="bg-primary/10 text-primary-glow border-primary-glow/20 hover:bg-primary/20 transition-all hover-lift">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center text-primary-glow group-hover:text-primary transition-colors duration-300">
                    View Project <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-20 scroll-animate animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <Link to="/portfolio">
              <Button className="inline-flex items-center bg-gradient-to-r from-primary-glow to-primary hover:from-primary hover:to-primary-glow text-background font-bold px-10 py-5 rounded-2xl text-xl transition-all duration-300 hover:scale-105 hover:shadow-gold shadow-gold btn-magnetic"
                      onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                View All Projects
                <Monitor className="ml-3 w-6 h-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter scroll-animate relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 animate-gradient"></div>
        <div className="max-w-8xl mx-auto relative">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              <Code className="w-4 h-4 mr-2 animate-pulse" />
              Our Technologies
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Powering Innovation with <span className="text-gradient-rainbow">Cutting-Edge Tech</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our diverse and robust technology stack, including Java, Python, and leading SaaS platforms, ensures we deliver scalable, secure, and high-performance solutions tailored to your unique business needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-12">
            {technologyCategories.map((category, catIndex) => (
              <div key={category.id} className="relative group scroll-animate animate-fade-in-up" style={{ animationDelay: `${0.1 * catIndex}s` }}>
                <Card className="bg-gradient-card glass-strong border-primary-glow/20 shadow-project hover:shadow-project-glow transition-all duration-500 relative overflow-hidden h-full hover-tilt">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/8 to-transparent blur-xl"></div>

                    <CardContent className="p-8 relative z-10 flex flex-col h-full">
                        <div className="flex items-center mb-6">
                            <div className="bg-gradient-to-r from-primary-glow to-primary p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                                <category.icon className="w-8 h-8 text-background group-hover:animate-spin" />
                            </div>
                            <h3 className="text-2xl font-bold text-gradient-gold group-hover:text-primary-glow transition-colors duration-300">{category.name}</h3>
                        </div>
                        <p className="text-muted-foreground text-sm mb-6 leading-relaxed flex-grow">{category.description}</p>

                        <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-primary-glow/10">
                            {category.technologies.map((tech, techIndex) => (
                                <div key={techIndex} className="bg-card/70 backdrop-blur-sm rounded-lg p-3 group hover:scale-105 transition-transform duration-300 hover-lift relative overflow-hidden border border-border group-hover:border-primary-glow/30">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center mb-2">
                                            <span className="text-lg mr-2">{tech.icon}</span>
                                            <span className="text-white text-md font-medium">{tech.name}</span>
                                        </div>
                                        <div className="relative h-2 bg-dark-lighter/50 rounded-full overflow-hidden">
                                            <div
                                                className={`absolute top-0 left-0 h-2 bg-gradient-to-r ${tech.color} rounded-full transition-all duration-1000 ease-out`}
                                                style={{ width: `0%`, transitionProperty: 'width' }}
                                                ref={(el) => {
                                                    if (el) {
                                                        setTimeout(() => {
                                                            el.style.width = `${tech.level}%`;
                                                        }, 200 * catIndex + 100);
                                                    }
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Workflow Section */}
      <section className="py-24 px-4 bg-background scroll-animate relative overflow-hidden">
        <div className="max-w-8xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              <Workflow className="w-4 h-4 mr-2 animate-bounce" />
              Our Process
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Proven <span className="text-gradient-rainbow">Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A systematic approach that ensures success from initial concept to final delivery for all our Web Development service in India and Mobile application Devlopment projects. We ensure seamless Website programming and effective Digital advertising.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {process.map((step, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-primary-glow/20 shadow-luxury hover-lift card-interactive relative group overflow-hidden cursor-pointer scroll-animate animate-fade-in-up hover-tilt" style={{ animationDelay: `${0.15 * index}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/8 to-transparent blur-xl"></div>

                <CardContent className="p-8 text-center relative z-10 transition-transform duration-300 group-hover:scale-105">
                  <div className="text-7xl font-bold text-primary-glow/30 mb-6 group-hover:text-primary-glow/50 transition-colors animate-pulse-slow">
                    {step.step}
                  </div>
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-bounce-in">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gradient-gold">{step.title}</h3>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                    {step.description.split('**').map((part, i) => ( 
                      i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
                    ))}
                  </p>
                  <Badge variant="secondary" className="bg-primary/10 text-primary-glow px-3 py-1 hover-lift">
                    ⏱️ {step.duration}
                  </Badge>
                </CardContent>

                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-card/70 border border-primary-glow/30 rounded-full flex items-center justify-center backdrop-blur-sm shadow-card z-20 animate-float-reverse">
                    <ArrowRight className="w-6 h-6 text-primary-glow animate-pulse" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter scroll-animate relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-20 animate-gradient-slow-reverse"></div>
        <div className="max-w-8xl mx-auto relative">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow">
              <Award className="w-4 h-4 mr-2 animate-spin" />
              Why Choose Us
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Excellence in <span className="text-gradient-rainbow">Digital Innovation</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We combine technical mastery with creative innovation to deliver results that exceed expectations, from Full-stack development to Digital media strategies. We are the Best Software Company in Bhubaneswar, specializing in Online promotion and E-commerce website solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden cursor-pointer relative scroll-animate animate-fade-in-up hover-tilt" style={{ animationDelay: `${0.15 * index}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/8 to-transparent blur-xl"></div>

                <CardContent className="p-10 text-center relative z-10 transition-transform duration-300 group-hover:scale-105">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gradient-gold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 bg-background scroll-animate relative overflow-hidden">
        <div className="max-w-8xl mx-auto">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              <MessageCircle className="w-4 h-4 mr-2 animate-bounce" />
              Testimonials
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Client <span className="text-gradient-rainbow">Success Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hear from our satisfied clients about their transformative experiences, from E-commerce website launches to successful Online promotion, with the Best Digital Marketing Company in Bhubaneswar and a top Web Development Company in India.
            </p>
          </div>

          <div className="relative">
            <Card className="bg-gradient-card glass-strong border-primary-glow/30 shadow-luxury max-w-5xl mx-auto overflow-hidden group cursor-pointer relative scroll-animate animate-fade-in-up">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/8 to-transparent blur-xl"></div>

              <CardContent className="p-12 relative z-10 transition-transform duration-300 group-hover:scale-105">
                <div className="flex mb-8 justify-center space-x-2">
                  {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                    <Star
                      key={`star-${testimonials[currentTestimonial].name}-${i}`}
                      className={`w-8 h-8 fill-current text-primary-glow animate-pulse-slow`}
                      style={{animationDelay: `${i * 0.2}s`}}
                    />
                  ))}
                </div>

                <blockquote className="text-2xl md:text-3xl text-center text-muted-foreground mb-10 leading-relaxed italic font-light">
                  "{testimonials[currentTestimonial].content.split('**').map((part, i) => (
                      i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
                  ))}"
                </blockquote>

                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-20 h-20 rounded-full hover-lift shadow-glow border-2 border-primary-glow/30"
                  />
                  <div className="text-center sm:text-left">
                    <div className="text-2xl font-semibold text-gradient-gold mb-1">
                      {testimonials[currentTestimonial].name}
                    </div>
                    <div className="text-muted-foreground mb-1">{testimonials[currentTestimonial].role}</div>
                    <div className="text-primary-glow text-sm font-medium">{testimonials[currentTestimonial].company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center items-center mt-10 space-x-6 scroll-animate animate-fade-in-up">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="hover-glow glass-strong border-primary-glow/30 w-12 h-12 rounded-full p-0 btn-magnetic"
                aria-label="Previous testimonial"
                onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}
              >
                <ChevronLeft className="w-5 h-5 text-primary-glow" />
              </Button>

              <div className="flex space-x-3 items-center">
                {testimonials.map((_, index) => (
                  <button
                    key={`testimonial-dot-${index}`}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-4 h-4 rounded-full transition-all duration-300 hover-lift ${
                      index === currentTestimonial
                        ? 'bg-primary-glow shadow-glow scale-125'
                        : 'bg-primary/30 hover:bg-primary/50'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="hover-glow glass-strong border-primary-glow/30 w-12 h-12 rounded-full p-0 btn-magnetic"
                aria-label="Next testimonial"
                onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}
              >
                <ChevronRight className="w-5 h-5 text-primary-glow" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) */}
      <section ref={faqRef} className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-background to-dark-lighter relative overflow-hidden scroll-animate">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary-glow/10 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent/8 rounded-full blur-3xl animate-float-reverse opacity-70" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              FAQs
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Your <span className="text-gradient-rainbow">Questions</span> Answered
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Find quick answers to the most common questions about our services and process, from Web Devlopment service in Bhubaneswar to Best Digital Marketing Company in Odisha, and Best legal solutions for small businesses.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={`faq-${index}`} value={`item-${index}`} className="mb-4 scroll-animate animate-fade-in-up" style={{ animationDelay: `${0.1 * index}s` }}>
                <Card className="bg-gradient-card glass-strong border-primary-glow/20 shadow-card hover:shadow-luxury transition-all duration-300 hover-lift group hover-tilt">
                    <AccordionTrigger className="flex items-center justify-between p-6 text-lg font-semibold text-gradient-gold hover:text-primary-glow transition-colors duration-300 text-left">
                        <span>{faq.question}</span>
                        <ArrowRight className="ml-4 w-5 h-5 text-primary-glow group-data-[state=open]:rotate-90 transition-transform duration-300 flex-shrink-0"/>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-muted-foreground leading-relaxed">
                        {faq.answer.split('**').map((part, i) => (
                            i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
                        ))}
                    </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-16 scroll-animate animate-fade-in-up">
            <p className="text-lg text-muted-foreground mb-6">
              Didn't find what you were looking for? Don't hesitate to reach out to our **Best Software Company in Bhubaneswar**!
            </p>
            <Link to="/contact">
              <Button className="inline-flex items-center bg-gradient-to-r from-primary-glow to-primary hover:from-primary hover:to-primary-glow text-background font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:scale-105 hover:shadow-gold shadow-gold btn-magnetic"
                      onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                Contact Us
                <Mail className="ml-3 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog / Insights Teaser */}
      <section className="py-24 px-4 bg-background relative overflow-hidden scroll-animate">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float-reverse opacity-70" style={{animationDelay: '0.8s'}}></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-glow/8 rounded-full blur-3xl animate-float opacity-70" style={{animationDelay: '1.8s'}}></div>
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="max-w-8xl mx-auto relative z-10">
          <div className="text-center mb-20 scroll-animate animate-fade-in-up">
            <Badge className="mb-6 bg-primary/10 text-primary-glow border-primary-glow/20 px-4 py-2 hover-lift animate-bounce-in">
              <Newspaper className="w-4 h-4 mr-2 animate-pulse" />
              Latest Insights
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Stay Ahead with Our <span className="text-gradient-rainbow">Digital Wisdom</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Read our latest articles, guides, and trends in technology and digital marketing, brought to you by the Best Digital Marketing Company in India and experts in Digital media strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogPosts.map((post, index) => (
              <Card key={post.id} className="bg-gradient-card glass-strong border-primary-glow/20 shadow-project hover:shadow-project-glow transition-all duration-500 group relative overflow-hidden cursor-pointer scroll-animate animate-fade-in-up hover-tilt" style={{ animationDelay: `${0.1 * index}s` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-glow/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:from-primary-glow/15 group-hover:via-primary/10 group-hover:to-accent/8"></div>
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-primary-glow/10 to-transparent blur-lg"></div>

                <Link to={post.link} className="block relative z-10 p-4">
                  <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                        <Badge className="bg-primary/80 text-background backdrop-blur-sm group-hover:bg-primary-glow transition-colors duration-300">
                            {post.category}
                        </Badge>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gradient-gold mb-3 transition-colors duration-300 group-hover:text-primary-glow">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {post.summary.split('**').map((part, i) => (
                      i % 2 === 1 ? <strong key={i} className="text-primary-glow">{part}</strong> : <span key={i}>{part}</span>
                    ))}
                  </p>

                  <div className="flex items-center text-primary-glow text-sm">
                    <CalendarDays className="mr-2 w-4 h-4" />
                    {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    <ArrowRight className="ml-auto w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-20 scroll-animate animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <Link to="/blog">
              <Button className="inline-flex items-center bg-gradient-to-r from-primary-glow to-primary hover:from-primary hover:to-primary-glow text-background font-bold px-10 py-5 rounded-2xl text-xl transition-all duration-300 hover:scale-105 hover:shadow-gold shadow-gold btn-magnetic"
                      onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                Read More Articles
                <Newspaper className="ml-3 w-6 h-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action (CTA) Section */}
      <section className="py-24 px-4 bg-gradient-hero scroll-animate relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40 animate-gradient"></div>

        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary-glow/20 to-transparent rounded-full animate-float blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-accent/20 to-transparent rounded-full animate-float-reverse blur-xl" style={{animationDelay: '1s'}}></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8 scroll-animate animate-fade-in-up">
            <Rocket className="w-20 h-20 text-primary-glow mx-auto animate-float shadow-glow" />
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-gradient-gold scroll-animate animate-fade-in-up">
            Ready to Build Something <span className="text-gradient-rainbow">Extraordinary?</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto scroll-animate animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            Let's transform your vision into reality with cutting-edge technology and exceptional design.
            Start your journey with a free consultation today for Web Development service in Bhubaneswar, Best Software Company in India or Digital Marketing Agency in India.
          </p>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 justify-center mb-12 scroll-animate animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <Button className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift btn-gold-gradient group" asChild
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Link to="/contact">
                <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                <span className="font-medium">Start Project</span>
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" className="text-xl px-12 py-6 btn-outline-gold btn-magnetic glass-strong shadow-card hover:shadow-luxury" asChild
                    onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Link to="/portfolio">
                <Monitor className="mr-3 w-5 h-5" />
                <span className="font-medium">View Portfolio</span>
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 scroll-animate animate-fade-in-up" style={{animationDelay: '0.9s'}}>
            <a href="mailto:techgodsy@gmail.com" aria-label="Email techgodsy@gmail.com" className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic shadow-card hover:shadow-luxury"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
                <Mail className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
                <span className="font-medium">techgodsy@gmail.com</span>
            </a>
            <a href="tel:+918093237123" aria-label="Call +91 80932 37123" className="flex items-center text-muted-foreground hover:text-primary-glow transition-colors hover-lift glass-strong px-6 py-3 rounded-full btn-magnetic shadow-card hover:shadow-luxury"
               onMouseMove={handleMagneticMouseMove} onMouseLeave={handleMagneticMouseLeave}>
              <Phone className="w-5 h-5 mr-3 text-primary-glow animate-pulse-slow" />
              <span className="font-medium">+91 80932 37123</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer is handled by the main App layout (e.g., App.tsx) */}
    </div>
  );
};

export default Index;