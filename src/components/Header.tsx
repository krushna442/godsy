// src/components/Header.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu, X, Code, Smartphone, Palette, Briefcase, DollarSign, Cloud, GitFork,
  Gavel, FileText, Search, Star, MessageSquare, Mail, Phone, Home, Info, Rss, Layers, Building2, TrendingUp, Sparkles,
  ChevronDown, ArrowRight, Image, PenTool
} from "lucide-react";

// Assuming shadcn/ui components are available
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuPortal, DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

// Custom components
import TopBar from "@/components/TopBar";
import MobileMenuItem from "@/components/MobileMenuItem"; // Ensure this component is correctly implemented

// Assuming types.ts is in src/ directory
import type { NavLinkItem } from "../types";

// Define your navigation links with nested structure and icons
const navLinks: NavLinkItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Info },
  {
    href: "/services",
    label: "Service",
    icon: Layers,
    subLinks: [
      { href: "/services/web-development", label: "Web Developments", icon: Code },
      {
        href: "/services/digital-marketing",
        label: "Digital Marketing",
        icon: TrendingUp,
        subLinks: [
          { href: "/services/digital-marketing/seo", label: "SEO", icon: Search },
          { href: "/services/digital-marketing/ppc", label: "PPC", icon: Sparkles },
          { href: "/services/digital-marketing/smo", label: "SMO", icon: MessageSquare },
          { href: "/services/digital-marketing/email-marketing", label: "Email Marketing", icon: Mail },
          { href: "/services/digital-marketing/graphics-design", label: "Graphics Design", icon: Palette },
          { href: "/services/digital-marketing/360-digital-marketing", label: "360 Digital Marketing", icon: Building2 },
        ],
      },
      { href: "/services/app-development", label: "App Development", icon: Smartphone },
      { href: "/services/e-commerce", label: "E-commerce Application", icon: DollarSign },
      { href: "/services/aws", label: "AWS", icon: Cloud },
      { href: "/services/devops", label: "DevOps", icon: GitFork },
      { href: "/services/legal-solution", label: "Legal Solution", icon: Gavel },
      { href: "/services/gst-taxation", label: "GST and Taxation", icon: FileText },
      { href: "/services/lead-generation", label: "Lead Generation", icon: Phone },
      { href: "/services/celebrity-political-campaign", label: "Campaign Management", icon: Star },
    ],
  },
  { href: "/portfolio", label: "Portfolio", icon: Image },
  { href: "/blog", label: "Blog", icon: Rss },
  { href: "/contact", label: "Contact", icon: Mail },
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path || (path !== "/" && location.pathname.startsWith(path));

  const renderDesktopDropdownItems = (links: NavLinkItem[]) => {
    return links.map((link) => (
      link.subLinks && link.subLinks.length > 0 ? (
        <DropdownMenuSub key={link.href}>
          <DropdownMenuSubTrigger
            className="flex items-center justify-between gap-2 py-2 px-3 text-sm font-medium tracking-wide rounded-md transition-colors hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary text-foreground group"
          >
            <span className="flex items-center gap-2">
              {link.icon && <link.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary group-focus:text-primary" />}
              {link.label}
            </span>
            <ChevronDown className="h-4 w-4 opacity-50 transition-transform group-hover:opacity-100 group-data-[state=open]:rotate-180" />
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent className="border-border bg-card shadow-card animate-scale-in origin-top-left">
              {renderDesktopDropdownItems(link.subLinks)}
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      ) : (
        <DropdownMenuItem key={link.href} asChild
          className="flex items-center gap-2 py-2 px-3 text-sm font-medium tracking-wide rounded-md transition-colors hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary text-foreground"
        >
          <Link to={link.href} onClick={() => setIsMobileMenuOpen(false)}>
            {link.icon && <link.icon className="h-4 w-4 text-muted-foreground" />}
            {link.label}
          </Link>
        </DropdownMenuItem>
      )
    ));
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <TopBar />
      <nav className="bg-background/80 backdrop-blur-lg border-b border-border shadow-card animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Brand Name */}
            <Link to="/" className="flex items-center space-x-3 group py-2">
              <img
                src="/images/image copy 3.png"
                alt="Godsy Tech Logo"
                className="h-14 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:rotate-2" // Added rotate-2 for more 'interesting' effect
              />
              <span className="text-3xl font-extrabold text-gradient-gold animate-fade-in-left tracking-tight">
                {/* Brand Name if any, currently empty */}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                link.subLinks && link.subLinks.length > 0 ? (
                  <DropdownMenu key={link.href}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className={`group relative text-base font-semibold tracking-wide transition-all duration-300 hover:text-primary data-[state=open]:text-primary data-[state=open]:bg-transparent px-0
                          ${isActive(link.href) ? "text-primary" : "text-foreground/80"}
                          flex items-center gap-1 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:bg-transparent
                        `}
                      >
                        {link.label}
                        <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180 text-muted-foreground group-hover:text-primary" />
                        {isActive(link.href) && (
                            <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-primary rounded-full animate-fade-in-up"></span>
                        )}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="border-border bg-card shadow-luxury animate-scale-in origin-top">
                      {renderDesktopDropdownItems(link.subLinks)}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`group relative text-base font-semibold tracking-wide transition-all duration-300 hover:text-primary pb-1
                      ${isActive(link.href) ? "text-primary" : "text-foreground/80"}
                    `}
                  >
                    {link.label}
                    {isActive(link.href) && (
                        <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 bg-primary rounded-full animate-fade-in-up"></span>
                    )}
                  </Link>
                )
              ))}

             
              {/* Get In Touch Button - Linked to /contact */}
              <Link to="/contact"> {/* Added Link component */}
                <Button
                  variant="default"
                  className="ml-2 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold rounded-lg px-6 py-2 shadow-luxury hover-glow btn-magnetic transition-all duration-300 ease-out flex items-center gap-2 tracking-wide"
                >
                  Get In Touch <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile menu button (Hamburger/X) and Mobile Search */}
            <div className="md:hidden flex items-center space-x-2">
              {/* Mobile Search Icon - Enhanced for mobile */}
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary-glow hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation (Visible only when isMobileMenuOpen is true) */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-card border-t border-border shadow-card animate-slide-down pb-4 overflow-y-auto max-h-[calc(100vh-80px-60px)]"> {/* Added max-h and overflow for long menus */}
              <div className="bg-secondary text-muted-foreground text-xs py-3 px-4 space-y-2 flex flex-col items-start border-b border-border">
                <a href="mailto:techgodsy@gmail.com" className="flex items-center hover:text-primary-glow transition-colors">
                  <Mail className="h-4 w-4 mr-2 text-primary-glow" />
                  <span>techgodsy@gmail.com</span>
                </a>
                <a href="tel:+91 80932 37123" className="flex items-center hover:text-primary-glow transition-colors">
                  <Phone className="h-4 w-4 mr-2 text-primary-glow" />
                  <span>+91 80932 37123</span>
                </a>
                <a href="/audit-report" className="text-primary hover:text-primary-foreground hover:bg-primary px-3 py-1 rounded-full text-xs font-semibold border border-primary transition-all duration-300 mt-2 self-start btn-magnetic shadow-sm">
                  Get Free Audit Report
                </a>
              </div>

              <div className="px-2 py-3 space-y-1">
                {navLinks.map((link) => (
                  <MobileMenuItem
                    key={link.href}
                    item={link}
                    isActive={isActive}
                    onLinkClick={() => setIsMobileMenuOpen(false)}
                    level={0}
                  />
                ))}
                <div className="px-3 py-2 mt-4">
                  <Link to="/contact"> {/* Added Link for mobile Get In Touch */}
                    <Button className="w-full bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold rounded-lg shadow-md btn-magnetic tracking-wide">
                      Get In Touch
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Header;