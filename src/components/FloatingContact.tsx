import { Mail, Phone, MessageCircle } from "lucide-react";

const FloatingContact = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Instagram */}
      <a 
        href="https://www.instagram.com/godsy.tech/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white rounded-full shadow-luxury hover:shadow-glow transition-all duration-300 hover-lift flex items-center justify-center group animate-float"
        title="Follow us on Instagram"
      >
        {/* Instagram icon */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 group-hover:scale-110 transition-transform">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      </a>
      
      {/* WhatsApp */}
      <a 
        href="https://wa.me/+918093237123" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-luxury hover:shadow-glow transition-all duration-300 hover-lift flex items-center justify-center group animate-float"
        style={{animationDelay: '0.3s'}}
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </a>
      
      {/* Phone */}
      <a 
        href="tel:+918093237123" 
        className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-luxury hover:shadow-glow transition-all duration-300 hover-lift flex items-center justify-center group animate-float"
        style={{animationDelay: '0.6s'}}
        title="Call us now"
      >
        <Phone className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </a>
      
      {/* Email */}
      <a 
        href="mailto:techgodsy@gmail.com" 
        className="w-14 h-14 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-luxury hover:shadow-glow transition-all duration-300 hover-lift flex items-center justify-center group animate-float"
        style={{animationDelay: '0.9s'}}
        title="Send us an email"
      >
        <Mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
};

export default FloatingContact; 