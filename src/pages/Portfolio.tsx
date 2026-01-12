import Navigation from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ExternalLink, 
  Github, 
  Star,
  Sparkles,
  Rocket,
  Award,
  TrendingUp,
  Heart,
  Target,
  Zap,
  Users,
  Mail,
  Phone,
  MessageCircle,
  Eye,
  Code,
  Palette,
  Smartphone,
  Globe
} from "lucide-react";
import { useState, useEffect } from "react";

const Portfolio = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  // Sparkle effect
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 12 }, (_, i) => ({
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

  // Enhanced scroll animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains('stats-section')) {
              setStatsVisible(true);
            }
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    document.querySelectorAll('.scroll-fade').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "EcommerceHub",
      category: "Web Application",
      description: "A comprehensive e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payment processing, and advanced analytics dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redux", "Material-UI"],
      liveUrl: "https://ecommercehub-demo.vercel.app",
      githubUrl: "https://github.com/godsy/ecommercehub",
      featured: true,
      status: "Live",
      client: "RetailCorp India",
      duration: "3 months",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "HealthTracker Pro",
      category: "Mobile App",
      description: "Cross-platform health monitoring app with fitness tracking, meal planning, doctor consultations, and seamless integration with wearable devices for comprehensive wellness management.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      technologies: ["React Native", "Firebase", "Redux", "HealthKit", "Google Fit", "Push Notifications"],
      liveUrl: "https://healthtracker-pro.app",
      githubUrl: "https://github.com/godsy/healthtracker",
      featured: false,
      status: "Live",
      client: "WellnessTech",
      duration: "4 months",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "TechStartup Branding",
      category: "Graphics Design",
      description: "Complete brand identity design including modern logo, business cards, website design, and comprehensive marketing materials for an innovative tech startup.",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      technologies: ["Adobe Creative Suite", "Figma", "Brand Strategy", "UI/UX Design", "Print Design"],
      liveUrl: "https://techstartup-branding.showcase",
      githubUrl: "#",
      featured: false,
      status: "Completed",
      client: "InnovateNow",
      duration: "2 months",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "TaskFlow Manager",
      category: "Web Application",
      description: "Advanced project management platform with team collaboration features, real-time updates, time tracking, resource management, and comprehensive analytics dashboard.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Express", "PostgreSQL", "Socket.io", "Chart.js", "JWT"],
      liveUrl: "https://taskflow-manager.com",
      githubUrl: "https://github.com/godsy/taskflow",
      featured: true,
      status: "Live",
      client: "ProductiveCorp",
      duration: "5 months",
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "FoodieDelight",
      category: "Mobile App",
      description: "Feature-rich food delivery app with real-time order tracking, multiple payment options, restaurant management system, and AI-powered recommendations.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
      technologies: ["Flutter", "Firebase", "Google Maps", "Payment Gateway", "AI/ML", "Push Notifications"],
      liveUrl: "https://foodiedelight.app",
      githubUrl: "https://github.com/godsy/foodiedelight",
      featured: false,
      status: "Live",
      client: "FoodTech Solutions",
      duration: "6 months",
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      title: "Corporate Website Redesign",
      category: "Graphics Design",
      description: "Modern corporate website redesign with focus on user experience, conversion optimization, accessibility, and mobile-first responsive design approach.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      technologies: ["UI/UX Design", "Figma", "Prototyping", "Responsive Design", "A/B Testing"],
      liveUrl: "https://corporate-redesign.showcase",
      githubUrl: "#",
      featured: false,
      status: "Completed",
      client: "GlobalCorp India",
      duration: "3 months",
      gradient: "from-indigo-500/20 to-purple-500/20"
    },
    {
      title: "FinanceFlow Dashboard",
      category: "Web Application",
      description: "Comprehensive financial management dashboard with real-time data visualization, expense tracking, investment portfolio management, and automated reporting.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "D3.js", "Tailwind CSS", "API Integration"],
      liveUrl: "https://financeflow-dashboard.com",
      githubUrl: "https://github.com/godsy/financeflow",
      featured: true,
      status: "Live",
      client: "FinTech Innovations",
      duration: "4 months",
      gradient: "from-teal-500/20 to-blue-500/20"
    },
    {
      title: "EduLearn Platform",
      category: "Mobile App",
      description: "Educational mobile app with interactive courses, video streaming, progress tracking, gamification elements, and offline content accessibility.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
      technologies: ["React Native", "Node.js", "MongoDB", "Video Streaming", "Gamification", "Offline Sync"],
      liveUrl: "https://edulearn-platform.app",
      githubUrl: "https://github.com/godsy/edulearn",
      featured: false,
      status: "Live",
      client: "EduTech Solutions",
      duration: "5 months",
      gradient: "from-pink-500/20 to-rose-500/20"
    }
  ];

  const categories = [
    { name: "All", icon: <Star className="w-4 h-4" />, count: projects.length },
    { name: "Web Application", icon: <Globe className="w-4 h-4" />, count: projects.filter(p => p.category === "Web Application").length },
    { name: "Mobile App", icon: <Smartphone className="w-4 h-4" />, count: projects.filter(p => p.category === "Mobile App").length },
    { name: "Graphics Design", icon: <Palette className="w-4 h-4" />, count: projects.filter(p => p.category === "Graphics Design").length }
  ];

  const stats = [
    { number: "10+", label: "Projects Completed", icon: <Target className="w-6 h-6" /> },
    { number: "10+", label: "Happy Clients", icon: <Heart className="w-6 h-6" /> },
    { number: "98%", label: "Success Rate", icon: <Award className="w-6 h-6" /> },
    { number: "24/7", label: "Support Available", icon: <Users className="w-6 h-6" /> }
  ];

  const achievements = [
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Excellence in Design",
      description: "Award-winning designs recognized by industry leaders",
      gradient: "from-yellow-500/20 to-orange-500/20"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Lightning Fast Delivery",
      description: "Consistently delivering projects ahead of schedule",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "100% Client Satisfaction",
      description: "Every client becomes a long-term partner",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Code className="w-8 h-8 text-primary" />,
      title: "Cutting-edge Technology",
      description: "Using the latest tech stack for optimal results",
      gradient: "from-purple-500/20 to-pink-500/20"
    }
  ];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Enhanced Particle Background */}
      <div className="particles">
        {[...Array(18)].map((_, i) => (
          <div key={i} className="particle" />
        ))}
      </div>

      {/* Sparkle Effect */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute w-2 h-2 bg-primary/60 rounded-full animate-sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <Navigation />
      
      {/* Ultra Enhanced Hero Section */}
      <section className="pt-24 pb-20 px-4 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 animate-gradient"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full animate-float blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/5 rounded-full animate-float-reverse blur-xl"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/5 rounded-full animate-float blur-xl"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <Badge variant="secondary" className="mb-8 bg-primary/10 text-primary border-primary/20 hover-glow glass-strong px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2 animate-sparkle" />
            ✨ Our Portfolio
          </Badge>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in">
            Our <span className="text-gradient-gold animate-glow-pulse">Work</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-up mb-10">
            Showcasing our <span className="text-primary font-semibold">latest projects</span> and the 
            <span className="text-primary font-semibold"> innovative solutions</span> we've delivered for our clients across various industries.
          </p>

          {/* Achievement Grid */}
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="glass-strong p-6 rounded-xl hover-lift group overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="text-primary mb-3 flex justify-center group-hover:scale-110 transition-transform">
                    {achievement.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{achievement.title}</h3>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Filter Categories */}
      <section className="py-8 px-4 scroll-fade relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Project Categories
            </Badge>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={category.name === selectedCategory ? "default" : "outline"}
                className={`rounded-full px-6 py-3 transition-all duration-300 hover-lift btn-magnetic ${
                  category.name === selectedCategory 
                    ? 'bg-gradient-to-r from-primary to-primary/80 shadow-glow' 
                    : 'glass border-primary/30 hover:bg-primary hover:text-primary-foreground'
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
                <Badge variant="secondary" className="ml-2 bg-primary-foreground/10">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Enhanced Projects Grid */}
      <section className="py-12 px-4 scroll-fade relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card 
                key={index} 
                className={`bg-gradient-card glass-strong border-primary/20 shadow-luxury hover-lift card-interactive group overflow-hidden relative ${project.featured ? 'ring-2 ring-primary/50' : ''}`}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {project.featured && (
                  <div className="absolute -top-3 -right-3 z-20">
                    <Badge className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-3 py-1 shadow-glow animate-pulse-slow">
                      <Star className="w-3 h-3 mr-1 animate-sparkle" />
                      Featured
                    </Badge>
                  </div>
                )}
                
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge 
                      variant="secondary" 
                      className={`glass backdrop-blur-sm ${
                        project.status === 'Live' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="flex-1 glass backdrop-blur-sm hover-glow"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                      <Button 
                        size="sm" 
                        variant="secondary"
                        className="glass backdrop-blur-sm hover-glow"
                        asChild
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                      {project.category}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      ⏱️ {project.duration}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-gradient-gold">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="text-xs text-muted-foreground mb-4">
                    <span className="font-medium">Client:</span> {project.client}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-primary/30 hover-lift">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs border-primary/30">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter scroll-fade relative overflow-hidden stats-section">
        <div className="absolute inset-0 bg-gradient-mesh opacity-20"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <TrendingUp className="w-4 h-4 mr-2 animate-pulse" />
              Our Impact
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Numbers That <span className="text-gradient-rainbow">Matter</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence reflected in measurable results
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover-lift">
                <div className="text-primary mb-4 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float" style={{animationDelay: `${index * 0.5}s`}}>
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
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 px-4 bg-gradient-hero scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40"></div>
        
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full animate-float blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full animate-float-reverse blur-xl"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8">
            <Rocket className="w-20 h-20 text-primary mx-auto animate-float shadow-glow" />
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-gradient-gold">
            Ready to <span className="text-gradient-rainbow">Start Your Project?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto">
            Join our growing list of satisfied clients and let's create something amazing together. 
            Transform your ideas into reality with our expert team.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary/80 hover-rainbow group">
              <Rocket className="mr-3 w-6 h-6 group-hover:animate-bounce" />
              Start Your Project
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-6 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground btn-magnetic glass-strong">
              <Eye className="mr-3 w-5 h-5" />
              View All Work
            </Button>
          </div>
          
          {/* Enhanced Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a href="mailto:techgodsy@gmail.com" className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
              <Mail className="w-5 h-5 mr-3" />
              <span className="font-medium">techgodsy@gmail.com</span>
            </a>
            <a href="tel:+918093237123" className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
              <Phone className="w-5 h-5 mr-3" />
              <span className="font-medium">+91 80932 37123</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;