// src/pages/Admin/CreateBlog.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import RichTextEditor from '../../components/admin/RichTextEditor'; // Import the new editor

// Shadcn UI Components
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { AlertCircle, CheckCircle } from 'lucide-react';

// --- Type for our form state ---
type BlogPostFormData = {
  title: string;
  excerpt: string;
  category: string;
  tags: string;
  status: 'draft' | 'published';
};

// --- The Refactored Page Component ---
const CreateBlogPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<BlogPostFormData>({
    title: '',
    excerpt: '',
    category: '',
    tags: '',
    status: 'draft',
  });
  
  // State for the rich text content and the featured image
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const apiFormData = new FormData();
    Object.entries(formData).forEach(([key, value]) => apiFormData.append(key, value));
    apiFormData.append('content', content); // Append rich text HTML content
    if (featuredImage) {
      apiFormData.append('featuredImage', featuredImage);
    }

    try {
      const token = localStorage.getItem('adminToken');
      if (!token) return navigate('/admin/login');

      const response = await fetch('https://godsy-server.onrender.com/api/blog/admin', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: apiFormData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to create blog post.');

      setSuccess('Blog post created successfully!');
      setTimeout(() => navigate('/admin/blogs'), 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Create New Blog Post</h1>
          <Button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Post'}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" /> <AlertTitle>Error</AlertTitle> <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert variant="success" className="mb-4">
            <CheckCircle className="h-4 w-4" /> <AlertTitle>Success</AlertTitle> <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" value={formData.title} onChange={handleChange} required />
                </div>
                <div>
                  <Label htmlFor="content">Content</Label>
                  <RichTextEditor content={content} onChange={setContent} />
                </div>
                <div>
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea id="excerpt" value={formData.excerpt} onChange={handleChange} rows={3} placeholder="A short summary for post previews..." />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader><CardTitle>Publishing Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={formData.status} onValueChange={(value: BlogPostFormData['status']) => setFormData(prev => ({ ...prev, status: value }))}>
                    <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input id="category" value={formData.category} onChange={handleChange} />
                </div>
                <div>
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input id="tags" value={formData.tags} onChange={handleChange} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Featured Image</CardTitle></CardHeader>
              <CardContent>
                <Input id="featuredImage" type="file" accept="image/*" onChange={(e) => setFeaturedImage(e.target.files ? e.target.files[0] : null)} />
                {featuredImage && <p className="text-sm text-muted-foreground mt-2">Selected: {featuredImage.name}</p>}
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default CreateBlogPage;