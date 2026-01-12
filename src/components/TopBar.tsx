// src/components/TopBar.tsx
import React from "react";
import {
  Mail,
  Phone,
} from "lucide-react"; // Social icons removed since unused — add back anytime

const TopBar: React.FC = () => {
  return (
    <div className="bg-gradient-dark text-muted-foreground text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-border shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">

        {/* Left: Slogan */}
        <div className="flex-1 flex items-center min-w-0 pr-4">
          <p className="hidden md:block text-sm text-foreground font-light tracking-wide truncate">
            <span className="text-primary-glow font-medium">Godsy Tech:</span>{" "}
            Innovate. Integrate. Inspire.
          </p>
        </div>

        {/* Right: Contact + Audit Button */}
        <div className="flex items-center space-x-4 divide-x divide-border">

          {/* Email */}
          <a
            href="mailto:techgodsy@gmail.com"
            className="pl-4 flex items-center hover:text-primary-glow transition-colors whitespace-nowrap text-foreground/90"
          >
            <Mail className="h-4 w-4 mr-2 text-primary-glow" />
            <span>techgodsy@gmail.com</span>
          </a>

          {/* Phone */}
          <a
            href="tel:+918093237123"
            className="pl-4 flex items-center hover:text-primary-glow transition-colors whitespace-nowrap text-foreground/90"
          >
            <Phone className="h-4 w-4 mr-2 text-primary-glow" />
            <span>+91 8093237123</span>
          </a>

          {/* Audit Button */}
          <a
            href="/audit-report"
            className="hidden lg:flex pl-4 items-center text-primary-glow hover:bg-primary hover:text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold border border-primary-glow transition-all duration-300 btn-magnetic shadow-sm"
          >
            Get Free Audit Report
          </a>
        </div>

      </div>
    </div>
  );
};

export default TopBar;
