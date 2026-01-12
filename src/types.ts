// src/types.ts
import * as React from 'react';
import {
  Code, Smartphone, Palette, Briefcase, DollarSign, Cloud, GitFork,
  Gavel, FileText, Search, Star, MessageSquare, Mail, Phone, Facebook,
  Twitter, Linkedin, Instagram, Home, Info, Rss, Layers, Building2, TrendingUp, Sparkles // Added for variety
} from 'lucide-react';

// Define all possible page labels for clarity and type safety
export type PageLabel =
  | 'Home'
  | 'About'
  | 'Services'
  | 'Web Developments'
  | 'Digital Marketing'
  | 'SEO'
  | 'PPC'
  | 'SMO'
  | 'Email Marketing'
  | 'Graphics Design'
  | '360 Digital Marketing'
  | 'App Development'
  | 'E-commerce Application'
  | 'AWS'
  | 'DevOps'
  | 'Legal Solution'
  | 'GST and Taxation'
  | 'Lead Generation'
  | 'Celebrity Profile and Political Campaign Management'
  | 'Blog'
  | 'Contact'
  | 'Career'
  | 'Get Free Audit Report'
  | 'Healthcare'
  | 'Finance'
  | 'Retail'
  | 'Education'
  | 'Manufacturing'
  | 'Real Estate';

// This is the NavLinkItem type
export interface NavLinkItem {
  href: string;
  label: PageLabel | string; // Label can be one of the predefined page types or a custom string
  subLinks?: NavLinkItem[]; // Optional array for nested navigation items
  icon?: React.ElementType; // Optional Lucide React icon component
}