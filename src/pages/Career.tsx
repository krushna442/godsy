import { useState } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Header";
import PhotoGallery from "@/components/PhotoGallery";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Film, 
  PartyPopper, 
  Users, 
  Heart, 
  Coffee, 
  Gamepad2,
  Camera,
  Music,
  Pizza,
  Trophy,
  Star,
  ArrowRight,
  Briefcase,
  Clock,
  DollarSign,
  Mail,
  Globe,
  Code,
  Palette,
  Smartphone,
  Target,
  Rocket,
  Award,
  BookOpen,
  Zap
} from "lucide-react";

const Career = () => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'tours' | 'movies' | 'fun' | ''>('');
  const [selectedCategoryTitle, setSelectedCategoryTitle] = useState('');

  const openGallery = (category: 'tours' | 'movies' | 'fun', title: string) => {
    setSelectedCategory(category);
    setSelectedCategoryTitle(title);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedCategory('');
    setSelectedCategoryTitle('');
  };

  const teamActivities = [
    {
      icon: <MapPin className="w-8 h-8 text-blue-500" />,
      title: "Team Tours & Adventures",
      description: "Annual company trips to explore new destinations",
      highlights: ["Korapur", "Daringbadi", "Konark", "Puri"],
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=250&fit=crop",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Film className="w-8 h-8 text-purple-500" />,
      title: "Movie Nights & Entertainment",
      description: "Regular movie screenings and entertainment events",
      highlights: ["Weekly Movie Fridays", "Bollywood Blockbusters", "Tech Documentary Sessions", "Popcorn & Discussions"],
      image: "/images/movienights.png",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <PartyPopper className="w-8 h-8 text-green-500" />,
      title: "Fun Activities & Celebrations",
      description: "Team building activities and celebration events",
      highlights: ["Birthday Celebrations", "Gaming Tournaments", "Hackathons", "Festival Parties", "Achievement Awards"],
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=250&fit=crop",
      color: "from-green-500/20 to-emerald-500/20"
    }
  ];

  const jobOpenings = [
    {
      title: "Full Stack Developer",
      type: "Full-time",
      location: "Bhubaneswar / Remote",
      salary: "",
      experience: "0-2 years",
      skills: ["React", "Node.js", "MongoDB", "TypeScript"],
      description: "Join our development team to build amazing web applications using modern technologies.",
      urgent: true
    },
    {
      title: "UI/UX Designer",
      type: "Full-time",
      location: "Bhubaneswar / Remote",
      salary: "",
      experience: "0-2 years",
      skills: ["Figma", "Adobe Creative Suite", "Prototyping", "User Research"],
      description: "Create stunning user interfaces and exceptional user experiences for our clients.",
      urgent: false
    },
    {
      title: "React Native Developer",
      type: "Full-time",
      location: "Bhubaneswar / Remote",
      salary: "",
      experience: "0-2 years",
      skills: ["React Native", "iOS", "Android", "JavaScript"],
      description: "Develop cross-platform mobile applications for our diverse client base.",
      urgent: true
    },
    {
      title: "Digital Marketing Specialist",
      type: "Full-time",
      location: "Bhubaneswar",
      salary: "",
      experience: "0-2 years",
      skills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
      description: "Drive our digital marketing efforts and help grow our brand presence.",
      urgent: false
    }
  ];

  const benefits = [
    {
      icon: <Heart className="w-6 h-6 text-red-500" />,
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs"
    },
    {
      icon: <Coffee className="w-6 h-6 text-brown-500" />,
      title: "Flexible Work",
      description: "Remote work options and flexible working hours"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-blue-500" />,
      title: "Learning & Growth",
      description: "Continuous learning opportunities and skill development"
    },
    {
      icon: <Trophy className="w-6 h-6 text-yellow-500" />,
      title: "Recognition",
      description: "Performance bonuses and achievement recognition programs"
    },
    {
      icon: <Users className="w-6 h-6 text-green-500" />,
      title: "Team Culture",
      description: "Collaborative environment with amazing team members"
    },
    {
      icon: <Gamepad2 className="w-6 h-6 text-purple-500" />,
      title: "Fun Activities",
      description: "Regular team outings, games, and entertainment events"
    }
  ];

  const companyValues = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Innovation",
      description: "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions."
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Collaboration",
      description: "We believe in the power of teamwork and create an environment where everyone can contribute."
    },
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: "Excellence",
      description: "We strive for excellence in everything we do and never settle for anything less than the best."
    },
    {
      icon: <Heart className="w-8 h-8 text-red-500" />,
      title: "Passion",
      description: "We are passionate about technology and creating solutions that make a real difference."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-primary/10 via-transparent to-primary/5">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2">
            <Briefcase className="w-4 h-4 mr-2" />
            Join Our Team
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Build Your <span className="text-gradient-gold">Career</span> With Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Join a dynamic team where innovation meets fun, and your career growth is our priority
          </p>
        </div>
      </section>

      {/* Team Activities Header Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Life at <span className="text-gradient-gold">Godsy</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe work should be enjoyable! Here's what we've been up to as a team
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {teamActivities.map((activity, index) => (
              <Card 
                key={index} 
                className="bg-gradient-card glass-strong border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group cursor-pointer"
                onClick={() => openGallery(
                  index === 0 ? 'tours' : index === 1 ? 'movies' : 'fun',
                  activity.title
                )}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={activity.image} 
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${activity.color} group-hover:opacity-80 transition-opacity duration-300`}></div>
                  <div className="absolute top-4 left-4 p-3 bg-white/20 backdrop-blur-sm rounded-full">
                    {activity.icon}
                  </div>
                  
                  {/* Click to view photos overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Camera className="w-12 h-12 mx-auto mb-2 animate-bounce" />
                      <p className="text-lg font-semibold">View Photos</p>
                      <p className="text-sm opacity-80">Click to see memories</p>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gradient-gold">{activity.title}</h3>
                  <p className="text-muted-foreground mb-4">{activity.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-primary">Recent Highlights:</h4>
                    <ul className="space-y-1">
                      {activity.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center">
                          <Star className="w-3 h-3 text-yellow-500 mr-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-4 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground group-hover:shadow-glow"
                    onClick={(e) => {
                      e.stopPropagation();
                      openGallery(
                        index === 0 ? 'tours' : index === 1 ? 'movies' : 'fun',
                        activity.title
                      );
                    }}
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    View Photo Gallery
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 px-4 bg-gradient-to-br from-dark-lighter via-dark to-dark-lighter">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our <span className="text-gradient-gold">Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              These core values guide everything we do and shape our company culture
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 text-center">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gradient-gold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Current <span className="text-gradient-gold">Openings</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore exciting opportunities to grow your career with us
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {jobOpenings.map((job, index) => (
              <Card key={index} className={`bg-gradient-card glass-strong border-primary/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative ${job.urgent ? 'ring-2 ring-primary/50' : ''}`}>
                {job.urgent && (
                  <div className="absolute -top-3 left-4">
                    <Badge className="bg-red-500 text-white px-3 py-1 animate-pulse">
                      Urgent Hiring
                    </Badge>
                  </div>
                )}
                
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-gradient-gold">{job.title}</h3>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {job.type}
                    </Badge>
                  </div>
                  
                  <p className="text-muted-foreground mb-6">{job.description}</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center text-sm">
                      <MapPin className="w-4 h-4 text-primary mr-3" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <DollarSign className="w-4 h-4 text-primary mr-3" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="w-4 h-4 text-primary mr-3" />
                      <span>{job.experience} experience</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-primary">Required Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="border-primary/30 text-primary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg transition-all group"
                    onClick={() => window.open(`mailto:techgodsy@gmail.com?subject=Job Application - ${job.title}&body=Dear Godsy2 Team,%0D%0A%0D%0AI am interested in applying for the ${job.title} position. Please find my resume attached.%0D%0A%0D%0AThank you for your consideration.%0D%0A%0D%0ABest regards,`, '_blank')}
                  >
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits & Perks */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 via-transparent to-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Benefits & <span className="text-gradient-gold">Perks</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We take care of our team members with comprehensive benefits and exciting perks
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-gradient-card glass-strong border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gradient-gold">{benefit.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-hero">
        <div className="max-w-4xl mx-auto text-center">
          <Rocket className="w-16 h-16 text-primary mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Join Our <span className="text-gradient-gold">Journey?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            If you don't see a perfect match but think you'd be a great fit, we'd love to hear from you!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-4 bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg transition-all group"
              onClick={() => window.open('mailto:hello@godsy2.com?subject=Resume Submission - General Application&body=Dear Godsy Team,%0D%0A%0D%0AI am interested in joining your team and would like to submit my resume for your consideration.%0D%0A%0D%0APlease find my resume attached.%0D%0A%0D%0AThank you for your time and consideration.%0D%0A%0D%0ABest regards,', '_blank')}
            >
              <Mail className="mr-3 w-5 h-5" />
              Send Your Resume
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground" asChild>
              <Link to="/contact">
                <Globe className="mr-3 w-5 h-5" />
                Get In Touch
              </Link>
            </Button>
          </div>
          
          <div className="mt-8 flex justify-center">
            <a 
              href="mailto:techgodsy@gmail.com" 
              className="text-muted-foreground hover:text-primary transition-colors flex items-center"
            >
              <Mail className="w-4 h-4 mr-2" />
              techgodsy@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery Modal */}
      <PhotoGallery
        isOpen={galleryOpen}
        onClose={closeGallery}
        category={selectedCategory}
        categoryTitle={selectedCategoryTitle}
      />
    </div>
  );
};

export default Career; 