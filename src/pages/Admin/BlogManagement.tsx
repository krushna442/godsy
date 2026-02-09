import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';

// Shadcn UI Components
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '../../components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from '../../components/ui/alert-dialog';
import { Skeleton } from '../../components/ui/skeleton';

// Icons
import { PlusCircle, MoreHorizontal, FileText, AlertCircle, Pencil, Trash2, RefreshCcw } from 'lucide-react';

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  author?: { username: string };
  createdAt: string;
}

const useBlogManagement = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [postToDelete, setPostToDelete] = useState<BlogPost | null>(null);
  const navigate = useNavigate();

  const fetchBlogPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      // DEBUG: Check if token exists
      const token = localStorage.getItem('token'); 
      if (!token) {
        console.error("Auth Error: No token found in localStorage. Redirecting to login...");
        navigate('/admin/login');
        return;
      }

      const response = await fetch('https://godsy-server.onrender.com/api/blog/admin/all', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const result = await response.json();

      if (response.status === 401) {
        // If token is invalid or expired
        localStorage.removeItem('token');
        navigate('/admin/login');
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch blog posts');
      }

      setBlogPosts(result.data || []); 
      
    } catch (err: any) {
      console.error("Fetch Error:", err.message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deletePost = async () => {
    if (!postToDelete) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`https://godsy-server.onrender.com/api/blog/admin/${postToDelete._id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete post');
      }

      setBlogPosts(posts => posts.filter(p => p._id !== postToDelete._id));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setPostToDelete(null);
    }
  };

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  return { blogPosts, loading, error, postToDelete, setPostToDelete, deletePost, fetchBlogPosts };
};

const BlogManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const { blogPosts, loading, error, postToDelete, setPostToDelete, deletePost, fetchBlogPosts } = useBlogManagement();

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  if (error) {
    return (
      <AdminLayout>
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Connection Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={fetchBlogPosts} variant="outline">
          <RefreshCcw className="mr-2 h-4 w-4" /> Try Again
        </Button>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Card className="border-none shadow-md">
        <CardHeader className="border-b mb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Blog Management</CardTitle>
              <CardDescription>Manage your cloud-hosted blog posts and content.</CardDescription>
            </div>
            <Button onClick={() => navigate('/admin/blogs/create')} className="bg-primary hover:bg-primary/90">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Blog Post
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
             <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
             </div>
          ) : blogPosts.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/20">
               <FileText className="mx-auto h-16 w-16 text-muted-foreground mb-4 opacity-20" />
               <p className="text-lg font-medium">No posts found</p>
               <p className="text-muted-foreground mb-6">Create your first blog to see it listed here.</p>
               <Button variant="outline" onClick={() => navigate('/admin/blogs/create')}>Create Post</Button>
            </div>
          ) : (
            <div className="rounded-xl border bg-card">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="font-bold">Title</TableHead>
                    <TableHead className="font-bold">Author</TableHead>
                    <TableHead className="font-bold">Status</TableHead>
                    <TableHead className="font-bold">Date Created</TableHead>
                    <TableHead className="text-right font-bold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {blogPosts.map((post) => (
                    <TableRow key={post._id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium max-w-[300px] truncate">{post.title}</TableCell>
                      <TableCell className="text-muted-foreground">{post.author?.username || 'Admin'}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={post.status === 'published' ? 'default' : 'secondary'}
                          className={post.status === 'published' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                          {post.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{formatDate(post.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-9 w-9 p-0">
                              <MoreHorizontal className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-[160px]">
                            <DropdownMenuItem onClick={() => navigate(`/admin/blogs/edit/${post._id}`)} className="cursor-pointer">
                              <Pencil className="mr-2 h-4 w-4" /> Edit Post
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => setPostToDelete(post)} 
                              className="text-red-600 cursor-pointer focus:bg-red-50 focus:text-red-600"
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete Post
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* 
          ACCESSIBILITY FIX: 
          Every AlertDialogContent must contain an AlertDialogTitle.
      */}
      <AlertDialog open={!!postToDelete} onOpenChange={(open) => !open && setPostToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Blog Post?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <span className="font-bold text-foreground">"{postToDelete?.title}"</span>. 
              The associated image will also be removed from Cloudinary. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Post</AlertDialogCancel>
            <AlertDialogAction onClick={deletePost} className="bg-red-600 hover:bg-red-700 text-white border-none">
              Delete Forever
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
};

export default BlogManagementPage;