import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import RichTextEditor from '../../components/admin/RichTextEditor';

// Shadcn UI Components
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { AlertCircle, CheckCircle, Loader2, ArrowLeft } from 'lucide-react';

type BlogPostFormData = {
  title: string;
  excerpt: string;
  category: string;
  tags: string;
  status: 'draft' | 'published';
};

const EditBlogPage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // MongoDB _id from URL
  const navigate = useNavigate();

  // Loading & Feedback States
  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form States
  const [formData, setFormData] = useState<BlogPostFormData>({
    title: '',
    excerpt: '',
    category: '',
    tags: '',
    status: 'draft',
  });
  
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // 1. Fetch Existing Data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const token = localStorage.getItem('token'); // Matching the 'token' key we fixed
        if (!token) return navigate('/admin/login');

        const response = await fetch(`https://godsy-server.onrender.com/api/blog/admin/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Failed to fetch blog.');

        const blog = result.data; // Mongoose response: { success: true, data: {...} }

        setFormData({
          title: blog.title,
          excerpt: blog.excerpt || '',
          category: blog.category || '',
          tags: blog.tags ? blog.tags.join(', ') : '', // Convert array back to comma-string
          status: blog.status,
        });
        setContent(blog.content);
        setPreviewImage(blog.featuredImage); // Cloudinary URL for preview
      } catch (err: any) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };

    fetchBlog();
  }, [id, navigate]);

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
    apiFormData.append('content', content);
    
    if (featuredImage) {
      apiFormData.append('featuredImage', featuredImage);
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://godsy-server.onrender.com/api/blog/admin/${id}`, {
        method: 'PUT', // Use PUT for updates
        headers: { 'Authorization': `Bearer ${token}` },
        body: apiFormData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update blog post.');

      setSuccess('Blog post updated successfully!');
      setTimeout(() => navigate('/admin/blogs'), 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 text-lg">Loading Blog Data...</span>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => navigate('/admin/blogs')}>
                <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Edit Blog Post</h1>
          </div>
          <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90">
            {loading ? 'Updating...' : 'Update Post'}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" /> 
            <AlertTitle>Error</AlertTitle> 
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert className="mb-4 border-green-500 bg-green-500/10 text-green-500">
            <CheckCircle className="h-4 w-4" /> 
            <AlertTitle>Success</AlertTitle> 
            <AlertDescription>{success}</AlertDescription>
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
                  <Textarea 
                    id="excerpt" 
                    value={formData.excerpt} 
                    onChange={handleChange} 
                    rows={3} 
                    placeholder="Short summary..." 
                  />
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
                  <Select 
                    value={formData.status} 
                    onValueChange={(value: BlogPostFormData['status']) => 
                        setFormData(prev => ({ ...prev, status: value }))
                    }
                  >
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
              <CardContent className="space-y-4">
                {previewImage && !featuredImage && (
                  <div className="mb-4 rounded-md overflow-hidden border">
                    <p className="text-[10px] uppercase font-bold text-center bg-muted py-1">Current Image</p>
                    <img src={previewImage} alt="Current" className="w-full h-auto" />
                  </div>
                )}
                <Input 
                    id="featuredImage" 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => setFeaturedImage(e.target.files ? e.target.files[0] : null)} 
                />
                <p className="text-xs text-muted-foreground">
                    Leave blank to keep the current image.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default EditBlogPage;