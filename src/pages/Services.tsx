import Navigation from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Code, 
  Smartphone, 
  Palette, 
  Globe, 
  Database, 
  Shield, 
  Zap, 
  Users, 
  CheckCircle,
  Star,
  Sparkles,
  Rocket,
  ArrowRight,
  Lightbulb,
  Target,
  Award,
  Mail,
  Phone,
  MessageCircle,
  Play,
  TrendingUp,
  Heart,
  Cloud,
  Monitor,
  Calculator,
  FileText
} from "lucide-react";
import { useState, useEffect } from "react";

const Services = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  // Sparkle effect
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 10 }, (_, i) => ({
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

  const mainServices = [
    {
      icon: <Globe className="w-8 h-8 text-black" />,
      title: "Digital Marketing",
      description: "Complete digital marketing solutions to boost your online presence and drive results with SEO, social media, and advertising.",
      features: ["SEO Optimization", "Social Media Marketing", "Google Ads", "Content Marketing", "Email Marketing", "Analytics & Reporting"],
      price: "Starting from ₹4,999",
      originalPrice: "₹7,999",
      popular: true,
      gradient: "from-blue-500/20 to-cyan-500/20",
      deliveryTime: "2-4 weeks"
    },
    {
      icon: <Code className="w-8 h-8 text-black" />,
      title: "Web Development",
      description: "Custom web applications built with modern technologies like React, Node.js, and cloud platforms for scalable digital experiences.",
      features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Scalable Architecture", "Cloud Deployment", "24/7 Support"],
      price: "Starting from ₹14,999",
      originalPrice: "₹19,999",
      popular: false,
      gradient: "from-green-500/20 to-emerald-500/20",
      deliveryTime: "4-8 weeks"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-black" />,
      title: "Mobile App Development",
      description: "Native iOS and Android apps that deliver exceptional user experiences across all devices with cutting-edge features.",
      features: ["Native Development", "Cross-Platform", "App Store Optimization", "Push Notifications", "Offline Support", "Analytics Integration"],
      price: "Starting from ₹49,999",
      originalPrice: "₹69,999",
      popular: false,
      gradient: "from-purple-500/20 to-pink-500/20",
      deliveryTime: "6-12 weeks"
    },
    {
      icon: <Palette className="w-8 h-8 text-black" />,
      title: "UI/UX Design",
      description: "Stunning visual designs that capture your brand essence and engage your audience with modern aesthetics and user-centered approach.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design", "Design Systems", "Usability Testing"],
      price: "Starting from ₹7,999",
      originalPrice: "₹12,999",
      popular: false,
      gradient: "from-pink-500/20 to-rose-500/20",
      deliveryTime: "3-6 weeks"
    },
    {
      icon: <Shield className="w-8 h-8 text-black" />,
      title: "Legal Solutions",
      description: "Comprehensive legal services for businesses including compliance, documentation, and regulatory requirements management.",
      features: ["Business Registration", "Contract Drafting", "Compliance Management", "Legal Documentation", "IP Protection", "Legal Consultation"],
      price: "Starting from ₹9,999",
      originalPrice: "₹15,999",
      popular: false,
      gradient: "from-indigo-500/20 to-blue-500/20",
      deliveryTime: "1-3 weeks"
    },
    {
      icon: <Calculator className="w-10 h-10 text-black" />,
      title: "GST & Tax Solutions",
      description: "Complete GST registration, filing, and tax management services to ensure compliance and optimize your business taxation.",
      features: ["GST Registration", "Monthly Filing", "Tax Planning", "Compliance Management", "Return Filing", "Tax Consultation"],
      price: "Starting from ₹2,999",
      originalPrice: "₹4,999",
      popular: false,
      gradient: "from-orange-500/20 to-red-500/20",
      deliveryTime: "1-2 weeks"
    }
  ];

  const additionalServices = [
    {
      icon: <Cloud className="w-5 h-5 text-black" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment services",
      price: "Starting from ₹8,999",
      gradient: "from-blue-500/20 to-indigo-500/20"
    },
    {
      icon: <Monitor className="w-5 h-5 text-black" />,
      title: "Graphics Design",
      description: "Brand identity, logos, and marketing materials design",
      price: "Starting from ₹2,999",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Calculator className="w-5 h-5 text-black" />,
      title: "Business Consulting",
      description: "Strategic business planning and growth consulting",
      price: "Starting from ₹5,999",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <FileText className="w-5 h-5 text-black" />,
      title: "Content Writing",
      description: "Professional content creation for web and marketing",
      price: "Starting from ₹1,999",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Research",
      description: "We understand your business goals, target audience, and project requirements through detailed consultation and market research.",
      icon: <Lightbulb className="w-8 h-8 text-primary" />,
      duration: "1-2 weeks",
      color: "from-yellow-400/20 to-orange-400/20"
    },
    {
      step: "02",
      title: "Strategic Planning",
      description: "Our team creates a comprehensive project roadmap with timelines, milestones, and technical specifications tailored to your needs.",
      icon: <Target className="w-8 h-8 text-primary" />,
      duration: "1 week",
      color: "from-blue-400/20 to-cyan-400/20"
    },
    {
      step: "03",
      title: "Creative Design",
      description: "We craft beautiful, user-centric designs that align with your brand and enhance user experience across all touchpoints.",
      icon: <Palette className="w-8 h-8 text-primary" />,
      duration: "2-3 weeks",
      color: "from-purple-400/20 to-pink-400/20"
    },
    {
      step: "04",
      title: "Development & Coding",
      description: "Our developers bring designs to life using cutting-edge technologies, best practices, and clean, maintainable code.",
      icon: <Code className="w-8 h-8 text-primary" />,
      duration: "4-8 weeks",
      color: "from-green-400/20 to-emerald-400/20"
    },
    {
      step: "05",
      title: "Quality Testing",
      description: "Rigorous testing ensures your solution is bug-free, secure, performs optimally, and meets all quality standards.",
      icon: <Shield className="w-8 h-8 text-primary" />,
      duration: "1-2 weeks",
      color: "from-red-400/20 to-pink-400/20"
    },
    {
      step: "06",
      title: "Launch & Support",
      description: "We deploy your solution with care and provide ongoing support, maintenance, and updates to ensure continued success.",
      icon: <Rocket className="w-8 h-8 text-primary" />,
      duration: "Ongoing",
      color: "from-indigo-400/20 to-purple-400/20"
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Expert Team",
      description: "Skilled professionals with years of experience"
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising quality"
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: "Client Focus",
      description: "Your success is our top priority"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: "Scalable Solutions",
      description: "Built to grow with your business"
    }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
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
            ✨ Our Services
          </Badge>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in">
            Digital <span className="text-gradient-gold animate-glow-pulse">Solutions</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-up mb-10">
            Comprehensive <span className="text-primary font-semibold">digital transformation services</span> to accelerate your business growth 
            and drive <span className="text-primary font-semibold">exceptional results</span> in the modern digital landscape.
          </p>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="glass-strong p-4 rounded-xl hover-lift group">
                <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Enhanced Main Services */}
      <section className="py-24 px-4 scroll-fade relative">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Core Services
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Premium <span className="text-gradient-rainbow">Digital Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform your business with our cutting-edge solutions designed for the Indian market
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-gray-800 to-black p-6 rounded-2xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-500 group cursor-pointer relative overflow-hidden backdrop-blur-sm"
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black px-4 py-2 shadow-glow animate-pulse-slow">
                      <Star className="w-4 h-4 mr-2 animate-sparkle" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                {/* Enhanced Gold Light Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
                
                {/* Glowing Border Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="mb-4">
                    <div className="bg-gradient-to-r from-yellow-400 to-amber-500 p-3 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">{service.title}</h3>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-2"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                      <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-xs text-gray-400 line-through">{service.originalPrice}</span>
                    <Badge variant="secondary" className="bg-green-500/10 text-green-400 text-xs">Save 17%</Badge>
                    </div>
                    
                  <div className="flex items-baseline mb-3">
                    <span className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">{service.price}</span>
                    <span className="text-yellow-400 ml-1">/-</span>
                  </div>
                  
                  <div className="text-xs text-gray-400 mb-3">⏱️ Delivery: {service.deliveryTime}</div>
                  
                  <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-semibold py-2 rounded-lg transition-all duration-300 group-hover:scale-105">
                    Get Started
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Enhanced Additional Services */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Zap className="w-4 h-4 mr-2 animate-bounce" />
              Additional Services
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Specialized <span className="text-gradient-rainbow">Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Extend your capabilities with our expert specialized offerings
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800 to-black p-4 rounded-xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-500 group cursor-pointer relative overflow-hidden backdrop-blur-sm">
                {/* Enhanced Gold Light Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-all duration-500`}></div>
                
                {/* Glowing Border Effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent blur-xl"></div>
                
                <div className="relative z-10 text-center">
                  <div className="mb-3">
                    <div className="bg-gradient-to-r from-yellow-400 to-amber-500 p-2 rounded-lg w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">{service.title}</h3>
                  
                  <p className="text-gray-300 text-xs mb-3 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex items-baseline justify-center mb-3">
                    <span className="text-lg font-black bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">{service.price}</span>
                    <span className="text-yellow-400 ml-1">/-</span>
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-medium py-1.5 rounded-md transition-all duration-300 group-hover:scale-105 text-sm">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultra Enhanced Our Process */}
      <section className="py-24 px-4 scroll-fade relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Rocket className="w-4 h-4 mr-2 animate-bounce" />
              Our Process
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Proven <span className="text-gradient-rainbow">Methodology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A systematic approach that ensures exceptional results and client satisfaction
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-bold group-hover:scale-110 transition-transform shadow-glow animate-pulse-slow">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4 flex justify-center group-hover:scale-110 transition-transform duration-500">
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-3 text-gradient-gold">{step.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{step.description}</p>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        ⏱️ {step.duration}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
            Let's discuss how we can bring your vision to life with our expert services. 
            Get a free consultation and transform your digital presence today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary/80 hover-rainbow group">
              <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
              Get Free Consultation
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-6 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground btn-magnetic glass-strong">
              <Play className="mr-3 w-5 h-5" />
              View Portfolio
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

export default Services;