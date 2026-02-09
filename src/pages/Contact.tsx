import { useState, useEffect } from "react";
import Navigation from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  Sparkles,
  MessageCircle,
  Rocket,
  Star,
  Award,
  Users,
  CheckCircle,
  Globe,
  Heart,
  Zap,
  Target
} from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{id: number, x: number, y: number}>>([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: ""
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    const response = await fetch('https://godsy-server.onrender.com/api/contact/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if (response.ok) {
      toast({
        title: "Message sent successfully! 🚀",
        description: "Our team will review your inquiry and get back to you within 24 hours.",
      });
      // Reset form
      setFormData({
        firstName: "", lastName: "", email: "", company: "",
        service: "", budget: "", message: ""
      });
    } else {
      throw new Error(result.message || "Failed to send message");
    }
  } catch (error: any) {
    toast({
      variant: "destructive",
      title: "Oops! Something went wrong",
      description: error.message,
    });
  } finally {
    setIsSubmitting(false);
  }
};

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "Email Us",
      info: "techgodsy@gmail.com",
      description: "Send us an email and we'll respond within 24 hours",
      link: "mailto:techgodsy@gmail.com",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: "Call Us",
      info: "+91 80932 37123",
      description: "Mon-Sat from 9:30 AM to 6:30 PM IST",
      link: "tel:+918093237123",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-primary" />,
      title: "WhatsApp",
      info: "Chat with us instantly",
      description: "Get quick responses on WhatsApp",
      link: "https://wa.me/+918093237123",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-primary">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
      title: "Instagram",
      info: "@godsy.tech",
      description: "Follow us for updates and inspiration",
      link: "https://www.instagram.com/godsy.tech/",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Visit Us",
      info: "Madhusudan Nagar, Bhubaneswar, Odisha",
      description: "Our office is open for scheduled meetings",
      link: "#",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  const services = [
    "Web Application Development",
    "Mobile App Development (iOS/Android)", 
    "Graphics Design & Branding",
    "UI/UX Design",
    "Backend Development",
    "E-commerce Solutions",
    "Consulting & Strategy",
    "Maintenance & Support",
    "Other"
  ];

  const budgetRanges = [
    { value: "under-50k", label: "Under ₹50,000" },
    { value: "50k-1lakh", label: "₹50,000 - ₹1,00,000" },
    { value: "1lakh-3lakh", label: "₹1,00,000 - ₹3,00,000" },
    { value: "3lakh-plus", label: "₹3,00,000+" },
    { value: "discuss", label: "Let's discuss" }
  ];

  const stats = [
    { number: "10+", label: "Projects Done", icon: <Target className="w-5 h-5" /> },
    { number: "10+", label: "Happy Clients", icon: <Heart className="w-5 h-5" /> },
    { number: "98%", label: "Success Rate", icon: <Award className="w-5 h-5" /> },
    { number: "24h", label: "Response Time", icon: <Zap className="w-5 h-5" /> }
  ];

  const features = [
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: "Free Consultation",
      description: "Get expert advice at no cost",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Rocket className="w-8 h-8 text-primary" />,
      title: "Fast Delivery",
      description: "Quick turnaround times",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Global Reach",
      description: "Serving clients worldwide",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Expert Team",
      description: "Experienced professionals",
      gradient: "from-yellow-500/20 to-orange-500/20"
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
            ✨ Contact Us
          </Badge>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in">
            Get In <span className="text-gradient-gold animate-glow-pulse">Touch</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed animate-fade-in-up mb-10">
            Ready to start your project? Let's discuss how we can help bring your 
            <span className="text-primary font-semibold"> vision to life</span> with our expert team.
          </p>

          {/* Quick Features */}
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="glass-strong p-6 rounded-xl hover-lift group overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="text-primary mb-3 flex justify-center group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-sm mb-2">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Form & Info */}
      <section className="py-24 px-4 scroll-fade relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Enhanced Contact Form */}
            <Card className="bg-gradient-card glass-strong border-primary/20 shadow-luxury hover-lift card-interactive overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-50"></div>
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <Send className="w-8 h-8 text-primary animate-float" />
                  <CardTitle className="text-3xl text-gradient-gold">Send us a message</CardTitle>
                </div>
                <p className="text-muted-foreground text-lg">Fill out the form below and we'll get back to you within 24 hours.</p>
              </CardHeader>
              <CardContent className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-medium text-muted-foreground">First Name *</Label>
                      <Input 
                        id="firstName" 
                        name="firstName" 
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="glass border-primary/30 focus:border-primary transition-colors"
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-medium text-muted-foreground">Last Name *</Label>
                      <Input 
                        id="lastName" 
                        name="lastName" 
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="glass border-primary/30 focus:border-primary transition-colors"
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email Address *</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      className="glass border-primary/30 focus:border-primary transition-colors"
                      required 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-sm font-medium text-muted-foreground">Company (Optional)</Label>
                    <Input 
                      id="company" 
                      name="company" 
                      value={formData.company}
                      onChange={handleInputChange}
                      className="glass border-primary/30 focus:border-primary transition-colors"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-sm font-medium text-muted-foreground">Service Interested In *</Label>
                    <select 
                      id="service" 
                      name="service" 
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 glass border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-foreground"
                      required
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="budget" className="text-sm font-medium text-muted-foreground">Project Budget</Label>
                    <select 
                      id="budget" 
                      name="budget" 
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 glass border border-primary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-foreground"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range.value} value={range.value}>{range.label}</option>
                      ))}

                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-muted-foreground">Project Details *</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                      className="min-h-[140px] glass border-primary/30 focus:border-primary transition-colors resize-none"
                      required 
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full text-lg py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary/80 hover-rainbow group"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-3 group-hover:animate-bounce" />
                        Send Message
                      </>
                    )}
                  </Button>

                </form>
              </CardContent>
            </Card>

            {/* Enhanced Contact Information */}
            <div className="space-y-8">
              <div className="animate-fade-in">
                <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
                  <Star className="w-4 h-4 mr-2 animate-sparkle" />
                  Let's Connect
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-gold">
                  Let's Start a <span className="text-gradient-rainbow">Conversation</span>
                </h2>
                <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                  We're here to help you transform your ideas into exceptional digital solutions. 
                  Whether you need a complete web application, mobile app, or stunning design work, 
                  our team is ready to bring your vision to life.
                </p>
              </div>

              <div className="grid gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="bg-gradient-card glass-strong border-primary/20 hover-lift card-interactive group overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 group-hover:scale-110 transition-transform animate-float" style={{animationDelay: `${index * 0.2}s`}}>
                          {info.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2 text-gradient-gold">{info.title}</h3>
                          <p className="text-foreground mb-2 font-medium">{info.info}</p>
                          <p className="text-muted-foreground text-sm">{info.description}</p>
                          {info.link !== "#" && (
                            <a 
                              href={info.link} 
                              target={info.link.startsWith('http') ? '_blank' : undefined}
                              rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="inline-flex items-center mt-3 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                            >
                              Get in touch
                              <Send className="w-3 h-3 ml-1" />
                            </a>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Enhanced Quick Stats */}
              <Card className="bg-gradient-card glass-strong border-primary/20 shadow-luxury">
                <CardContent className="p-8">
                  <h3 className="font-semibold mb-6 text-xl text-gradient-gold flex items-center">
                    <Award className="w-6 h-6 mr-3 text-primary animate-spin" />
                    Why Choose Godsy?
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center group hover-lift">
                        <div className="text-primary mb-2 flex justify-center group-hover:scale-110 transition-transform">
                          {stat.icon}
                        </div>
                        <div className="text-2xl font-bold text-gradient-gold mb-1">{stat.number}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Google Maps Section */}
          <div className="mt-16">
            <Card className="bg-gradient-card glass-strong border-primary/20 shadow-luxury overflow-hidden">
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="w-8 h-8 text-primary animate-float" />
                  <CardTitle className="text-3xl text-gradient-gold">Find Us</CardTitle>
                </div>
                <p className="text-muted-foreground text-lg">Visit our office in Bhubaneswar, Odisha</p>
              </CardHeader>
              <CardContent className="p-0 relative z-10">
                <div className="w-full h-[450px] overflow-hidden rounded-b-lg">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3791.096431232868!2d85.8294388752922!3d20.285042481184597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19090069a9e991%3A0x79f9a2326986a08b!2sCorenova%20Agency%20pvt%20ltd!5e1!3m2!1sen!2sin!4v1753440909776!5m2!1sen!2sin" 
                    width="100%" 
                    height="450" 
                    style={{border:0}} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Corenova Agency Office Location"
                    className="w-full h-full"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      

      {/* Enhanced CTA Section */}
      <section className="py-24 px-4 bg-gradient-hero scroll-fade relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40"></div>
        
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full animate-float blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full animate-float-reverse blur-xl"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="animate-bounce-in mb-8">
            <Rocket className="w-20 h-20 text-primary mx-auto animate-float shadow-glow" />
          </div>
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 text-gradient-gold">
            Ready to Get <span className="text-gradient-rainbow">Started?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto">
            Join hundreds of satisfied clients who have transformed their businesses with our digital solutions. 
            Let's discuss your project today and make it a reality.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button size="lg" className="text-xl px-12 py-6 shadow-luxury hover:shadow-glow transition-all btn-magnetic hover-lift bg-gradient-to-r from-primary to-primary/80 hover-rainbow group">
              <MessageCircle className="mr-3 w-6 h-6 group-hover:animate-bounce" />
              Schedule Free Consultation
            </Button>
            <Button size="lg" variant="outline" className="text-xl px-12 py-6 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground btn-magnetic glass-strong">
              <Star className="mr-3 w-5 h-5" />
              View Our Work
            </Button>
          </div>
          
          {/* Enhanced Quick Contact Options */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a href="mailto:techgodsy@gmail.com" className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
                <Mail className="w-5 h-5 mr-3" />
                <span className="font-medium">techgodsy@gmail.com</span>
            </a>
            <a href="tel:+918093237123 " className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
              <Phone className="w-5 h-5 mr-3" />
              <span className="font-medium">+91 80932 37123</span>
            </a>
            <a href="https://www.instagram.com/godsy.tech/" target="_blank" rel="noopener noreferrer" className="flex items-center text-muted-foreground hover:text-primary transition-colors hover-lift glass-strong px-6 py-3 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-3">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span className="font-medium">@godsy.tech</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;