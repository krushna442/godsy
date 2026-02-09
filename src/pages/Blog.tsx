import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Shadcn UI Components
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Skeleton } from '../components/ui/skeleton';

// Icons
import { AlertCircle, FileText } from 'lucide-react';

// --- A. Updated Interface for MongoDB ---
interface BlogPost {
  _id: string; // Changed from id: number
  title: string;
  slug: string;
  excerpt: string;
  featuredImage?: string; // This will now be the Cloudinary URL
  category?: string;
  publishedAt: string;
  author?: { username: string };
}

// --- B. Custom Hook with MongoDB Logic Fixes ---
const useFetchBlogPosts = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('https://godsy-server.onrender.com/api/blog');
        
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Failed to fetch blog posts');
        }

        // FIX: Extract the 'data' array from the result object
        // result looks like: { success: true, data: [...] }
        setBlogPosts(result.data || []); 
        
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPosts();
  }, []);

  return { blogPosts, loading, error };
};

// --- C. Sub-components ---

const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => {
  const formatDate = (dateString: string) => 
    new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <Link to={`/blog/${post.slug}`} className="group block">
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        {post.featuredImage && (
          <div className="overflow-hidden h-48 bg-muted">
            <img 
              src={post.featuredImage} 
              alt={post.title} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
              // Added error handling for images
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=No+Image'; }}
            />
          </div>
        )}
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            {post.category && <Badge variant="secondary">{post.category}</Badge>}
          </div>
          <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </CardTitle>
          <CardDescription className="text-sm">
            By {post.author?.username || 'Admin'} • {formatDate(post.publishedAt || (post as any).createdAt)}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {post.excerpt}
          </p>
        </CardContent>
        <CardFooter className="border-t pt-4">
          <span className="text-primary text-sm font-semibold flex items-center">
            Read Article <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
};

const BlogCardSkeleton = () => (
  <Card className="flex flex-col h-full">
    <Skeleton className="w-full h-48" />
    <div className="p-6 space-y-4">
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </Card>
);

// --- D. Main Page Component ---
const BlogPage: React.FC = () => {
  const { blogPosts, loading, error } = useFetchBlogPosts();

  return (
    <div className="container mx-auto px-4 py-12 pt-32">
      <header className="max-w-2xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
          Insights & Updates
        </h1>
        <p className="text-lg text-muted-foreground">
          Discover the latest trends in technology, digital marketing, and business growth.
        </p>
      </header>
      
      <main>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)}
          </div>
        ) : error ? (
          <Alert variant="destructive" className="max-w-2xl mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error Loading Blogs</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : blogPosts.length === 0 ? (
          <div className="text-center py-20 bg-muted/30 rounded-xl border-2 border-dashed">
            <FileText className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-semibold">No Articles Found</h2>
            <p className="text-muted-foreground">We are currently preparing fresh content. Please check back later!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post._id} post={post} /> 
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default BlogPage;