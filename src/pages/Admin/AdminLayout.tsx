import React, { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';

// Shadcn UI Components
import { Button } from '../../components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../../components/ui/sheet';

// Icons
import {
  Menu,
  LayoutDashboard,
  Newspaper,
  LogOut,
  ShieldCheck, // Icon for Audits
  ChevronRight,
  Globe,
  Mail
} from 'lucide-react';

interface AdminNavLinkProps {
  to: string;
  children: ReactNode;
  icon: React.ElementType;
}

const AdminNavLink: React.FC<AdminNavLinkProps> = ({ to, children, icon: Icon }) => {
  const location = useLocation();
  
  // Advanced Active State: 
  // Highlights the link if the path matches or if it's a sub-path (e.g. /admin/blogs/create)
  const isActive = to === '/admin' 
    ? location.pathname === '/admin' 
    : location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      className={cn(
        'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 group',
        isActive 
          ? 'bg-primary text-white shadow-md shadow-primary/20' 
          : 'text-slate-400 hover:bg-white/5 hover:text-white'
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className={cn("h-4 w-4", isActive ? "text-white" : "group-hover:text-primary")} />
        {children}
      </div>
      {isActive && <ChevronRight className="h-3 w-3" />}
    </Link>
  );
};

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const location = useLocation();

  const handleLogout = () => {
    // FIX: Match the 'token' and 'user' keys used in Login.tsx
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  const navLinks = (
    <nav className="grid items-start gap-1 px-2 lg:px-4">
      <AdminNavLink to="/admin" icon={LayoutDashboard}>
        Dashboard
      </AdminNavLink>
      <AdminNavLink to="/admin/blogs" icon={Newspaper}>
        Blog Posts
      </AdminNavLink>
      {/* ADDED: Link to your new Technical Audit management page */}
      <AdminNavLink to="/admin/audits" icon={ShieldCheck}>
        Audit Requests
      </AdminNavLink>
      <AdminNavLink to="/admin/messages" icon={Mail}>
  Inquiries
</AdminNavLink>
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[260px_1fr] bg-slate-950 text-slate-50">
      {/* 1. Desktop Sidebar */}
      <aside className="hidden border-r border-white/5 bg-slate-900/50 backdrop-blur-xl lg:flex lg:flex-col">
        <div className="flex h-full max-h-screen flex-col gap-4">
          <div className="flex h-16 items-center border-b border-white/5 px-6">
            <Link to="/admin" className="flex items-center gap-2 font-bold text-xl tracking-tight">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white text-xs">G</span>
              </div>
              <span>Godsy <span className="text-primary">Tech</span></span>
            </Link>
          </div>
          
          <div className="flex-1 overflow-auto py-4">
            {navLinks}
          </div>

          <div className="p-4 mt-auto border-t border-white/5">
             <Button 
                onClick={handleLogout} 
                variant="ghost" 
                className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-red-400/10"
             >
               <LogOut className="mr-2 h-4 w-4" />
               Sign Out
             </Button>
          </div>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <div className="flex flex-col">
        {/* 2a. Top Header */}
        <header className="flex h-16 items-center gap-4 border-b border-white/5 bg-slate-900/50 backdrop-blur-xl px-4 lg:px-8">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 lg:hidden border-white/10 bg-transparent">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col bg-slate-900 border-r-white/10 text-white w-72">
              <div className="flex h-16 items-center border-b border-white/5 px-4 mb-4">
                <span className="font-bold text-xl">Godsy Admin</span>
              </div>
              <div onClick={() => setSheetOpen(false)} className="flex-1">
                 {navLinks}
              </div>
              <Button onClick={handleLogout} variant="destructive" className="mt-auto mb-4">
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </SheetContent>
          </Sheet>
          
          <div className="w-full flex-1">
            <span className="text-sm font-medium text-slate-400 uppercase tracking-widest text-[10px]">
              {location.pathname.replace('/admin', 'Dashboard ').replace('/', ' > ')}
            </span>
          </div>

          <Button variant="ghost" size="sm" className="text-slate-400" onClick={() => window.open('/', '_blank')}>
            <Globe className="h-4 w-4 mr-2" />
            <span className="hidden sm:inline">Live Site</span>
          </Button>
        </header>

        {/* 2b. Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8 bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;