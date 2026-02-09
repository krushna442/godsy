import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  User, 
  ArrowLeft, 
  Clock, 
  Tag, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';

interface BlogPost {
  title: string;
  content: string;
  category: string;
  featuredImage: string;
  author: { username: string };
  createdAt: string;
  tags: string[];
}

const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://godsy-server.onrender.com/api/blog/${slug}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Post not found');
        }

        // ✅ FIX: Extract data from result.data
        setPost(result.data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Recent';
    const date = new Date(dateString);
    return isNaN(date.getTime()) 
      ? 'Recent' 
      : date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-muted-foreground animate-pulse">Loading Article...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-20">
        <Alert variant="destructive" className="max-w-2xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            {error || 'The article you are looking for does not exist.'}
          </AlertDescription>
        </Alert>
        <div className="text-center mt-6">
          <Button onClick={() => navigate('/blog')}>Back to Blog</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* 1. Progress Bar / Back Button */}
      <div className="container mx-auto px-4 pt-32 mb-8">
        <Link 
          to="/blog" 
          className="inline-flex items-center text-primary hover:text-primary/80 transition-colors group"
        >
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to all articles
        </Link>
      </div>

      <article className="container mx-auto px-4 max-w-4xl">
        {/* 2. Header Section */}
        <header className="mb-10 space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="default" className="bg-primary text-white">
              {post.category}
            </Badge>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-muted-foreground border-y border-border py-4">
            <div className="flex items-center">
              <User className="mr-2 h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">{post.author?.username || 'Admin'}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              {formatDate(post.createdAt)}
            </div>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4" />
              {Math.ceil(post.content.length / 1000)} min read
            </div>
          </div>
        </header>

        {/* 3. Featured Image (Cloudinary) */}
        {post.featuredImage && (
          <div className="rounded-2xl overflow-hidden mb-12 shadow-2xl border border-border">
            <img 
              src={post.featuredImage} 
              alt={post.title} 
              className="w-full h-auto max-h-[500px] object-cover"
            />
          </div>
        )}

        {/* 4. Article Content (Rich Text Rendering) */}
        {/* 'prose' class from Tailwind Typography handles styling for <h1>, <p>, etc. */}
        <div 
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* 5. Tags Section */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-16 pt-8 border-t border-border">
            <div className="flex items-center gap-3 flex-wrap">
              <Tag className="h-4 w-4 text-muted-foreground" />
              {post.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="bg-muted px-3 py-1 rounded-full text-sm font-medium hover:bg-muted/80 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

export default BlogPostDetail;