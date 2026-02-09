import React, { useEffect, useState } from 'react';
import AdminLayout from './AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Mail, User, Briefcase } from 'lucide-react';

const MessageManagement = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('https://godsy-server.onrender.com/api/contact', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await res.json();
      if (result.success) setMessages(result.data);
      setLoading(false);
    };
    fetchMessages();
  }, []);

  return (
    <AdminLayout>
      <Card className="bg-slate-900/50 border-white/5 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Mail className="text-primary" /> General Inquiries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sender</TableHead>
                <TableHead>Service & Budget</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {messages.map((msg: any) => (
                <TableRow key={msg._id}>
                  <TableCell>
                    <div className="font-bold">{msg.firstName} {msg.lastName}</div>
                    <div className="text-xs text-slate-400">{msg.email}</div>
                    {msg.company && <div className="text-[10px] text-primary">🏢 {msg.company}</div>}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="mb-1">{msg.service}</Badge>
                    <div className="text-xs text-green-500 font-mono">{msg.budget}</div>
                  </TableCell>
                  <TableCell className="max-w-xs truncate text-slate-300">
                    {msg.message}
                  </TableCell>
                  <TableCell className="text-xs text-slate-500">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default MessageManagement;