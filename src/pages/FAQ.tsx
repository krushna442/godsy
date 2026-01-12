import Navigation from "@/components/Header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Clock, 
  Shield, 
  Zap, 
  Sparkles,
  HelpCircle,
  Phone,
  Mail,
  ArrowRight,
  Star,
  Award,
  Users,
  Rocket,
  CheckCircle
} from "lucide-react";
import { useState, useEffect } from "react";

const FAQ = () => {
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [openItem, setOpenItem] = useState<string>("");

  // Sparkle effect
  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 8 }, (_, i) => ({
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

  const faqs = [
    {
      question: "What types of projects do you work on?",
      answer: "We specialize in web applications, mobile apps (iOS and Android), and graphics design. Our expertise includes e-commerce platforms, business management systems, healthcare apps, fintech solutions, and comprehensive branding packages. We work with startups, SMEs, and enterprises across various industries including healthcare, finance, retail, and technology.",
      category: "Services",
      popular: true
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while complex web applications can take 3-6 months. Mobile apps typically require 3-5 months, and design projects range from 1-4 weeks. We provide detailed timelines during our initial consultation and keep you updated throughout the development process.",
      category: "Timeline",
      popular: true
    },
    {
      question: "What is your development process?",
      answer: "Our process includes 6 key phases: Discovery (understanding your needs), Planning (creating roadmaps), Design (UI/UX creation), Development (coding and building), Testing (quality assurance), and Launch (deployment and support). We maintain transparent communication throughout each phase with regular updates and milestone reviews.",
      category: "Process",
      popular: false
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes! We offer comprehensive post-launch support including bug fixes, security updates, performance optimization, and feature enhancements. Our support plans range from basic maintenance to full-service ongoing development partnerships. We also provide 24/7 monitoring for critical applications.",
      category: "Support",
      popular: true
    },
    {
      question: "What technologies do you use?",
      answer: "We use modern, industry-standard technologies including React, Next.js, Vue.js, Node.js, TypeScript, React Native, Flutter, and various cloud platforms like AWS and Vercel. We choose technologies based on your specific project requirements, scalability needs, and long-term maintenance considerations.",
      category: "Technology",
      popular: false
    },
    {
      question: "How do you handle project pricing?",
      answer: "We offer transparent, competitive pricing with no hidden costs. Our web applications start at ₹9,999, mobile apps at ₹69,999, and design projects at ₹2,999. We provide detailed quotes after understanding your needs and offer flexible payment terms to accommodate different budgets.",
      category: "Pricing",
      popular: true
    },
    {
      question: "Can you work with our existing team?",
      answer: "Absolutely! We offer team augmentation services where our developers integrate seamlessly with your existing team. We're experienced in collaborating with in-house teams and can adapt to your preferred workflows, development practices, and communication channels.",
      category: "Collaboration",
      popular: false
    },
    {
      question: "Do you sign NDAs and protect intellectual property?",
      answer: "Yes, we take intellectual property protection very seriously. We're happy to sign NDAs and ensure all your proprietary information remains confidential. Your code, ideas, and business information are fully protected under our strict confidentiality agreements and secure development practices.",
      category: "Security",
      popular: false
    },
    {
      question: "What makes Godsy different from other agencies?",
      answer: "Our combination of technical expertise, creative design skills, and business understanding sets us apart. We focus on delivering solutions that not only look great but also drive real business results. Our transparent communication, competitive pricing, and client-first approach ensure successful long-term partnerships.",
      category: "Company",
      popular: true
    },
    {
      question: "How do we get started?",
      answer: "Getting started is easy! Contact us through WhatsApp (+91 80932 37123), email (techgodsy@gmail.com), or our website to schedule a free consultation. We'll discuss your project goals, provide initial recommendations, and create a detailed proposal tailored to your specific needs and budget.",
      category: "Getting Started",
      popular: true
    }
  ];

  const features = [
    {
      icon: <MessageCircle className="w-8 h-8 text-primary" />,
      title: "Free Consultation",
      description: "Get expert advice and project estimates at no cost",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Clock className="w-8 h-8 text-primary" />,
      title: "On-Time Delivery",
      description: "We respect deadlines and deliver projects when promised",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "IP Protection",
      description: "Your ideas and code are fully protected and confidential",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Fast Response",
      description: "We respond to inquiries within 24 hours",
      gradient: "from-yellow-500/20 to-orange-500/20"
    }
  ];

  const categories = [
    { name: "All", count: faqs.length },
    { name: "Services", count: faqs.filter(f => f.category === "Services").length },
    { name: "Pricing", count: faqs.filter(f => f.category === "Pricing").length },
    { name: "Timeline", count: faqs.filter(f => f.category === "Timeline").length },
    { name: "Support", count: faqs.filter(f => f.category === "Support").length }
  ];

  const popularFaqs = faqs.filter(faq => faq.popular);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Enhanced Particle Background */}
      <div className="particles">
        {[...Array(12)].map((_, i) => (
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
            ✨ FAQ
          </Badge>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in">
            Frequently Asked <span className="text-gradient-gold animate-glow-pulse">Questions</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-up mb-10">
            Find answers to <span className="text-primary font-semibold">common questions</span> about our services, 
            process, and partnerships. Get all the information you need to make an informed decision.
          </p>

          {/* Quick Stats */}
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="glass-strong p-4 rounded-xl hover-lift group">
              <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-gradient-gold mb-1">{faqs.length}</div>
              <p className="text-xs text-muted-foreground">FAQs Available</p>
            </div>
            <div className="glass-strong p-4 rounded-xl hover-lift group">
              <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                <Star className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-gradient-gold mb-1">{popularFaqs.length}</div>
              <p className="text-xs text-muted-foreground">Popular Topics</p>
            </div>
            <div className="glass-strong p-4 rounded-xl hover-lift group">
              <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-gradient-gold mb-1">24h</div>
              <p className="text-xs text-muted-foreground">Response Time</p>
            </div>
            <div className="glass-strong p-4 rounded-xl hover-lift group">
              <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="text-2xl font-bold text-gradient-gold mb-1">100%</div>
              <p className="text-xs text-muted-foreground">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features */}
      <section className="py-24 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-30"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <Award className="w-4 h-4 mr-2 animate-spin" />
              Why Choose Us
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Our <span className="text-gradient-rainbow">Commitment</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We're dedicated to providing exceptional service and support at every step
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover-lift card-interactive group overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <CardContent className="p-8 text-center relative z-10">
                  <div className="mb-6 flex justify-center group-hover:scale-125 transition-transform duration-500 animate-float" style={{animationDelay: `${index * 0.2}s`}}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-gradient-gold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced FAQ Accordion */}
      <section className="py-24 px-4 scroll-fade relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
              <HelpCircle className="w-4 h-4 mr-2 animate-bounce" />
              Questions & Answers
            </Badge>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient-gold">
              Get Your <span className="text-gradient-rainbow">Answers</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Everything you need to know about working with us
            </p>
          </div>
          
          <Card className="bg-gradient-card glass-strong border-primary/20 shadow-luxury">
            <CardContent className="p-10">
              <Accordion 
                type="single" 
                collapsible 
                className="w-full space-y-4"
                value={openItem}
                onValueChange={setOpenItem}
              >
                {faqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`} 
                    className="border border-primary/10 rounded-lg px-6 py-2 hover:border-primary/30 transition-colors bg-card/50 backdrop-blur-sm"
                  >
                    <AccordionTrigger className="text-left hover:text-primary transition-colors font-semibold flex items-center">
                      <div className="flex items-center space-x-3">
                        {faq.popular && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                            <Star className="w-3 h-3 mr-1" />
                            Popular
                          </Badge>
                        )}
                        <span>{faq.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pt-4 pl-4 border-l-2 border-primary/20">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Still Have Questions */}
      <section className="py-24 px-4 bg-gradient-hero scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40"></div>
        
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full animate-float blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full animate-float-reverse blur-xl"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8">
            <MessageCircle className="w-20 h-20 text-primary mx-auto animate-float shadow-glow" />
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-gradient-gold">
            Still Have <span className="text-gradient-rainbow">Questions?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto">
            Can't find the answer you're looking for? Our team is here to help with personalized assistance.
            Get in touch and we'll respond within 24 hours.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary/80 hover-rainbow group">
              <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
              Contact Support
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-6 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground btn-magnetic glass-strong">
              <Phone className="mr-3 w-5 h-5" />
              Schedule Call
            </Button>
          </div>
          
          {/* Enhanced Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a href="mailto:techgodsy@gmail.com " className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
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

      {/* Enhanced Quick Contact Info */}
      <section className="py-16 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-20"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Card className="bg-gradient-card glass-strong border-border hover-lift card-interactive">
              <CardContent className="p-8">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4 animate-float" />
                <h3 className="text-lg font-semibold mb-2 text-gradient-gold">Email Support</h3>
                <p className="text-muted-foreground mb-2">techgodsy@gmail.com</p>
                <p className="text-sm text-muted-foreground">Response within 24 hours</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card glass-strong border-border hover-lift card-interactive">
              <CardContent className="p-8">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4 animate-float" style={{animationDelay: '0.5s'}} />
                <h3 className="text-lg font-semibold mb-2 text-gradient-gold">Phone Support</h3>
                <p className="text-muted-foreground mb-2">+91 80932 37123</p>
                <p className="text-sm text-muted-foreground">Mon-Sat, 9:30 AM - 6:30 PM</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card glass-strong border-border hover-lift card-interactive">
              <CardContent className="p-8">
                <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4 animate-float" style={{animationDelay: '1s'}} />
                <h3 className="text-lg font-semibold mb-2 text-gradient-gold">WhatsApp Chat</h3>
                <p className="text-muted-foreground mb-2">Available on WhatsApp</p>
                <p className="text-sm text-muted-foreground">Instant responses during business hours</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;