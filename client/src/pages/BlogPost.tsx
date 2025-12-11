import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowLeft, User, Tag, Star } from "lucide-react";
import { Link } from "wouter";
import blogImage from "@assets/generated_images/Blog_article_featured_image_fb3d1386.png";

interface BlogFromDB {
  id?: string;
  insight_id?: string;
  title?: string;
  description?: string;
  post_image?: string;
  category?: string;
  tags?: string[];
  author?: string;
  read_time?: string;
  featured?: boolean;
  published?: boolean;
  post_date?: string;
  created_at?: string;
  updated_at?: string;
  links?: { type: string; url: string }[] | null;
  deleted_at?: string | null;
}


export default function BlogPost() {
  const [, params] = useRoute("/blog/:id");
  const [blog, setBlog] = useState<BlogFromDB | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const blogId = params?.id;

  useEffect(() => {
    const fetchBlog = async () => {
      if (!blogId) {
        setError("Blog ID is required");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/blogs/${blogId}`);

        if (!response.ok) {
          if (response.status === 404) {
            setError("Blog not found");
          } else {
            throw new Error("Failed to fetch blog");
          }
          return;
        }

        const data = await response.json();
        setBlog(data.blog);
      } catch (error) {
        console.error("Error fetching blog:", error);
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [blogId]);

  // Reading progress tracking for mobile
  useEffect(() => {
    const updateReadingProgress = () => {
      const progressBar = document.getElementById("reading-progress");
      if (!progressBar) return;

      const scrollTop = window.pageYOffset;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;

      progressBar.style.width = Math.min(scrollPercent, 100) + "%";
    };

    window.addEventListener("scroll", updateReadingProgress);
    return () => window.removeEventListener("scroll", updateReadingProgress);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="animate-pulse">
            <div className="w-32 h-8 bg-muted rounded mb-8"></div>
            <div className="w-20 h-4 bg-muted rounded mb-4"></div>
            <div className="h-12 bg-muted rounded w-full mb-6"></div>
            <div className="h-6 bg-muted rounded w-3/4 mb-4"></div>
            <div className="aspect-video w-full bg-muted rounded-lg mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
              <div className="h-4 bg-muted rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold mb-4">
              {error || "Blog Not Found"}
            </h1>
            <p className="text-muted-foreground mb-8">
              {error || "The blog you're looking for doesn't exist or has been removed."}
            </p>
            <Link href="/blog">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Mobile Reading Progress */}
      <div className="lg:hidden sticky top-0 z-10">
        <div className="w-full bg-muted rounded-full h-1">
          <div
            className="bg-primary h-1 rounded-full transition-all duration-150"
            style={{ width: "0%" }}
            id="reading-progress"
          ></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/blog">
          <Button variant="ghost" className="mb-8" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </Link>

        <article>
          <header className="mb-10 md:mb-12">
            {blog.featured && blog.published && (
              <Badge className="mb-5 text-xs font-medium">
                <Star className="w-3 h-3 mr-1.5 fill-current" />
                Featured
              </Badge>
            )}
            <div className="flex items-center gap-2 mb-6">
              <Badge variant="secondary" data-testid="badge-category" className="text-xs font-medium px-2.5 py-1">
                {blog.category || "Uncategorized"}
              </Badge>
            </div>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight tracking-tight"
              data-testid="text-post-title"
            >
              {blog.title || "Untitled"}
            </h1>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-muted-foreground text-sm font-medium">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium">{blog.author || "Unknown Author"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span data-testid="text-post-date" className="font-medium">
                  {blog.post_date
                    ? new Date(blog.post_date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : ""}
                </span>
              </div>
              {blog.read_time && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span data-testid="text-post-readtime" className="font-medium">
                    {blog.read_time}
                  </span>
                </div>
              )}
              {blog.tags && blog.tags.length > 0 && (
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  <span className="font-medium">{blog.tags.join(", ")}</span>
                </div>
              )}
            </div>
          </header>

          {blog.post_image && (
            <div className="aspect-video w-full overflow-hidden rounded-lg mb-8">
              <img
                src={blog.post_image || blogImage}
                alt={blog.title || "Blog post hero"}
                className="w-full h-full object-cover"
                data-testid="img-post-hero"
              />
            </div>
          )}

          <Card>
            <CardContent className="p-6 sm:p-8 md:p-10 lg:p-12">
              {blog.description && (
                <div
                  className="prose prose-base sm:prose-lg lg:prose-xl max-w-none 
                    prose-headings:font-bold prose-headings:text-foreground prose-headings:tracking-tight
                    prose-h1:text-3xl sm:prose-h1:text-4xl lg:prose-h1:text-5xl prose-h1:font-bold prose-h1:mb-6 prose-h1:mt-8
                    prose-h2:text-2xl sm:prose-h2:text-3xl lg:prose-h2:text-4xl prose-h2:font-bold prose-h2:mb-4 prose-h2:mt-8
                    prose-h3:text-xl sm:prose-h3:text-2xl lg:prose-h3:text-3xl prose-h3:font-semibold prose-h3:mb-3 prose-h3:mt-6
                    prose-h4:text-lg sm:prose-h4:text-xl prose-h4:font-semibold prose-h4:mb-2 prose-h4:mt-4
                    prose-p:text-base sm:prose-p:text-lg prose-p:leading-relaxed prose-p:mb-6 prose-p:font-normal
                    prose-strong:text-foreground prose-strong:font-semibold
                    prose-a:text-primary prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                    prose-code:text-sm prose-code:font-mono prose-code:font-medium prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                    prose-pre:bg-muted prose-pre:text-sm prose-pre:p-4 prose-pre:rounded-lg
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:my-6
                    prose-ul:my-6 prose-ul:space-y-2 prose-li:pl-2 prose-li:marker:text-primary
                    prose-ol:my-6 prose-ol:space-y-2 prose-ol:pl-6
                    prose-img:rounded-lg prose-img:my-8
                    prose-hr:my-8 prose-hr:border-border"
                  dangerouslySetInnerHTML={{ __html: blog.description }}
                />
              )}

              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t">
                  <h3 className="text-xl font-semibold mb-5 text-foreground">Tags</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {blog.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs font-medium px-3 py-1.5"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Social Links */}
              {blog.links &&
                Array.isArray(blog.links) &&
                blog.links.length > 0 && (
                  <div className="mt-12 pt-8 border-t">
                    <h3 className="text-xl font-semibold mb-5 text-foreground">
                      Follow & Connect
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {blog.links.map((link, index) => (
                        <a
                          key={index}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-base font-medium transition-colors"
                        >
                          {link.type}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  );
}
