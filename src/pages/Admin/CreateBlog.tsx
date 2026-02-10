// src/pages/Admin/CreateBlog.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import RichTextEditor from '../../components/admin/RichTextEditor';
import { uploadToCloudinary } from '../../utils/cloudinary'; // Import the upload function

// Shadcn UI Components
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { AlertCircle, CheckCircle, Upload, X } from 'lucide-react';

// --- Type for our form state ---
type BlogPostFormData = {
  title: string;
  excerpt: string;
  category: string;
  tags: string;
  status: 'draft' | 'published';
  featuredImageUrl?: string;
  featuredImagePublicId?: string;
};

// --- The Refactored Page Component ---
const CreateBlogPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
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
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  // Handle image selection and preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Check file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    setFeaturedImage(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Upload image to Cloudinary
  const handleImageUpload = async () => {
    if (!featuredImage) {
      setError('Please select an image first');
      return;
    }

    setUploadingImage(true);
    setError(null);
    setUploadProgress(0);

    try {
      // Simulate progress (Cloudinary doesn't provide actual progress in free tier)
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to Cloudinary
      const result = await uploadToCloudinary(featuredImage);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      // Update form data with Cloudinary URL and public_id
      setFormData(prev => ({
        ...prev,
        featuredImageUrl: result.url,
        featuredImagePublicId: result.public_id,
      }));

      setSuccess('Image uploaded successfully!');
      
      // Clear progress after 2 seconds
      setTimeout(() => setUploadProgress(0), 2000);
      
    } catch (err: any) {
      setError('Failed to upload image: ' + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setFeaturedImage(null);
    setImagePreview('');
    setFormData(prev => ({
      ...prev,
      featuredImageUrl: undefined,
      featuredImagePublicId: undefined,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    // Validation
    if (!formData.title || !content) {
      setError('Title and content are required');
      setLoading(false);
      return;
    }

    // Check if image was selected but not uploaded
    if (featuredImage && !formData.featuredImageUrl) {
      setError('Please upload the selected image first');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/admin/login');
        return;
      }

      // Prepare data for backend (send Cloudinary URL and public_id)
      const postData = {
        ...formData,
        content,
        // Remove these from the data sent to backend (they were only for state management)
        featuredImageUrl: undefined,
        featuredImagePublicId: undefined,
        // Send the Cloudinary data
        featuredImage: formData.featuredImageUrl ? {
          url: formData.featuredImageUrl,
          public_id: formData.featuredImagePublicId,
        } : null,
      };

      console.log('Sending data:', postData);

      const response = await fetch('http://localhost:5000/api/blog/admin', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      const data = await response.json();
      console.log('Response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create blog post.');
      }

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
          <Button type="submit" disabled={loading || uploadingImage}>
            {loading ? 'Creating...' : 'Create Post'}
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
          <Alert variant="success" className="mb-4">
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
                  <Label htmlFor="title">Title *</Label>
                  <Input 
                    id="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    required 
                    placeholder="Enter blog post title"
                  />
                </div>
                <div>
                  <Label htmlFor="content">Content *</Label>
                  <RichTextEditor content={content} onChange={setContent} />
                </div>
                <div>
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea 
                    id="excerpt" 
                    value={formData.excerpt} 
                    onChange={handleChange} 
                    rows={3} 
                    placeholder="A short summary for post previews..." 
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Publishing Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value: BlogPostFormData['status']) => 
                      setFormData(prev => ({ ...prev, status: value }))
                    }
                  >
                    <SelectTrigger id="status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input 
                    id="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    placeholder="e.g., Technology, Lifestyle"
                  />
                </div>
                <div>
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input 
                    id="tags" 
                    value={formData.tags} 
                    onChange={handleChange} 
                    placeholder="e.g., react, javascript, webdev"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Featured Image</CardTitle>
                <CardDescription>
                  Upload to Cloudinary (Recommended)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Image Preview */}
                {imagePreview && (
                  <div className="relative">
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                {/* Image Selection */}
                {!imagePreview && (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <Label htmlFor="featuredImage" className="cursor-pointer">
                      <div className="mt-2">
                        <span className="text-blue-600 hover:text-blue-500">
                          Click to select an image
                        </span>
                        <span className="text-gray-500 ml-1">or drag and drop</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        PNG, JPG, GIF up to 5MB
                      </p>
                    </Label>
                    <Input 
                      id="featuredImage" 
                      type="file" 
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </div>
                )}

                {/* Upload Progress */}
                {uploadProgress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Upload Button */}
                {featuredImage && !formData.featuredImageUrl && (
                  <Button
                    type="button"
                    onClick={handleImageUpload}
                    disabled={uploadingImage}
                    className="w-full"
                  >
                    {uploadingImage ? 'Uploading...' : 'Upload to Cloudinary'}
                  </Button>
                )}

                {/* Upload Success */}
                {formData.featuredImageUrl && (
                  <Alert variant="success" className="mt-4">
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Success</AlertTitle>
                    <AlertDescription>
                      Image uploaded to Cloudinary
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default CreateBlogPage;