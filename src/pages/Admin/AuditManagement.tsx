import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Skeleton } from '../../components/ui/skeleton';
import { ShieldCheck, Mail, Globe, Calendar, ExternalLink } from 'lucide-react';

interface AuditRequest {
  _id: string;
  name: string;
  email: string;
  company: string;
  website: string;
  auditType: string;
  status: string;
  createdAt: string;
}

const AuditManagement: React.FC = () => {
  const [audits, setAudits] = useState<AuditRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAudits = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('https://godsy-server.onrender.com/api/audit', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        if (result.success) {
          setAudits(result.data);
        }
      } catch (error) {
        console.error("Error fetching audits:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAudits();
  }, []);

  const formatDate = (date: string) => new Date(date).toLocaleDateString();

  return (
    <AdminLayout>
      <Card className="border-none shadow-md bg-slate-900/40 backdrop-blur-md">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Forensic Audit Requests</CardTitle>
              <CardDescription>Manage incoming technical and security audit leads.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <div className="rounded-xl border border-white/10">
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow>
                    <TableHead>Client Details</TableHead>
                    <TableHead>Target Website</TableHead>
                    <TableHead>Audit Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {audits.map((item) => (
                    <TableRow key={item._id} className="hover:bg-white/5 transition-colors">
                      <TableCell>
                        <div className="font-medium text-white">{item.name}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1">
                          <Mail className="h-3 w-3" /> {item.email}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-slate-300 flex items-center gap-1">
                          <Globe className="h-3 w-3 text-primary" /> {item.website}
                        </div>
                        <div className="text-[10px] text-slate-500">{item.company}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="uppercase text-[10px] border-primary/30 text-primary">
                          {item.auditType}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-400 text-sm">
                        <div className="flex items-center gap-1">
                           <Calendar className="h-3 w-3" /> {formatDate(item.createdAt)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-600/10 text-green-500 border-green-500/20">
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => window.open(`https://${item.website}`, '_blank')}>
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AuditManagement;