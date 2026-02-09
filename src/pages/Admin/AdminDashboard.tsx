import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';

// Shadcn UI Components
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Skeleton } from '../../components/ui/skeleton';

// Icons
import { 
  PlusCircle, 
  BookOpenCheck, 
  Settings, 
  BarChart3, 
  ShieldCheck, 
  ArrowRight, 
  Globe, 
  Mail, 
  Zap 
} from 'lucide-react';

interface AdminUser {
  username: string;
  role: string;
}

const useAdminAuth = () => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      navigate('/admin/login'); 
    } else {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error("Auth Session Error:", error);
        localStorage.clear(); 
        navigate('/admin/login');
      }
    }
  }, [navigate]);

  return { user };
};

const AdminDashboard: React.FC = () => {
  const { user } = useAdminAuth();
  const navigate = useNavigate();

  // Updated state to include messages
  const [stats, setStats] = useState({ blogs: 0, audits: 0, messages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };
        
        // 1. Fetch Blog Count
        const blogRes = await fetch('https://godsy-server.onrender.com/api/blog/admin/all', { headers });
        const blogData = await blogRes.json();

        // 2. Fetch Audit Request Count
        const auditRes = await fetch('https://godsy-server.onrender.com/api/audit', { headers });
        const auditData = await auditRes.json();

        // 3. Fetch Contact Inquiry Count
        const contactRes = await fetch('https://godsy-server.onrender.com/api/contact', { headers });
        const contactData = await contactRes.json();

        // Security check: if any return 401, redirect to login
        if (blogRes.status === 401 || auditRes.status === 401 || contactRes.status === 401) {
            localStorage.clear();
            navigate('/admin/login');
            return;
        }

        setStats({
          blogs: blogData.data?.length || 0,
          audits: auditData.data?.length || 0,
          messages: contactData.data?.length || 0
        });
      } catch (error) {
        console.error("Dashboard Stats Error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchStats();
  }, [user, navigate]);

  if (!user) return null; 

  return (
    <AdminLayout>
      {/* Top Welcome Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">System Dashboard</h1>
          <p className="text-slate-400">
            Welcome back, <span className="text-primary font-semibold">{user.username}</span>. Everything looks good.
          </p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5" onClick={() => window.open('/', '_blank')}>
                <Globe className="mr-2 h-4 w-4" /> View Site
            </Button>
            <Button onClick={() => navigate('/admin/blogs/create')} className="bg-primary hover:bg-primary/90">
                <PlusCircle className="mr-2 h-4 w-4" /> New Post
            </Button>
        </div>
      </div>

      {/* Stats Grid - 4 Columns on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* 1. Blog Management Card */}
        <Card className="border-white/5 bg-slate-900/40 backdrop-blur-sm hover:border-primary/50 transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Blogs</CardTitle>
            <BookOpenCheck className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-8 w-20 bg-white/5" /> : (
                <div className="text-3xl font-bold text-white">{stats.blogs}</div>
            )}
            <p className="text-[10px] text-slate-500 mt-1">Total published articles</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full text-xs h-8" variant="secondary" onClick={() => navigate('/admin/blogs')}>
              <BarChart3 className="mr-2 h-3 w-3" /> Manage Content
            </Button>
          </CardFooter>
        </Card>

        {/* 2. Forensic Audits Card */}
        <Card className="border-white/5 bg-slate-900/40 backdrop-blur-sm hover:border-yellow-500/50 transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Technical Audits</CardTitle>
            <ShieldCheck className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-8 w-20 bg-white/5" /> : (
                <div className="text-3xl font-bold text-white">{stats.audits}</div>
            )}
            <p className="text-[10px] text-slate-500 mt-1">High-value forensic leads</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full text-xs h-8 bg-yellow-600/10 text-yellow-500 hover:bg-yellow-600 hover:text-white border-yellow-500/20 border" onClick={() => navigate('/admin/audits')}>
              View Requests <ArrowRight className="ml-2 h-3 w-3" />
            </Button>
          </CardFooter>
        </Card>

        {/* 3. General Inquiries Card (NEW) */}
        <Card className="border-white/5 bg-slate-900/40 backdrop-blur-sm hover:border-blue-500/50 transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inquiries</CardTitle>
            <Mail className="h-5 w-5 text-blue-400" />
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-8 w-20 bg-white/5" /> : (
                <div className="text-3xl font-bold text-white">{stats.messages}</div>
            )}
            <p className="text-[10px] text-slate-500 mt-1">General contact form messages</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full text-xs h-8 bg-blue-600/10 text-blue-400 hover:bg-blue-600 hover:text-white border-blue-500/20 border" onClick={() => navigate('/admin/messages')}>
              Open Inbox <ArrowRight className="ml-2 h-3 w-3" />
            </Button>
          </CardFooter>
        </Card>

        {/* 4. System Status Card */}
        <Card className="border-white/5 bg-slate-900/40 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">Database</CardTitle>
            <Zap className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white">Online</div>
            <p className="text-[10px] text-green-500 mt-1">MongoDB Atlas Connected</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full text-xs h-8" variant="ghost" disabled>
                <Settings className="mr-2 h-3 w-3" /> System Healthy
            </Button>
          </CardFooter>
        </Card>

      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;