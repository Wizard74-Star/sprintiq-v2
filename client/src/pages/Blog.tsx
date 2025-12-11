import { useState, useEffect, useCallback, useMemo } from "react";
import BlogCard from "@/components/BlogCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import blogImage from "@assets/generated_images/Blog_article_featured_image_fb3d1386.png";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/blog-hero.jpg";

// Helper function to strip HTML tags for preview (for cards)
const stripHtml = (html: string) => {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").trim();
};

// Blog type from database (insights table)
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

// Blog type for BlogCard (all required)
interface Blog {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export default function Blog() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categories, setCategories] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 6;
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // Memoized search params
  const searchParams = useMemo(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.append("search", searchQuery);
    if (selectedCategory !== "All") params.append("filter", selectedCategory);
    params.append("page", currentPage.toString());
    params.append("limit", itemsPerPage.toString());
    return params;
  }, [searchQuery, selectedCategory, currentPage]);

  // Fetch blogs from API
  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const url = `/api/blogs?${searchParams.toString()}`;
      console.log("Fetching blogs from:", url);
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        // Transform database blog structure to BlogCard props
        const transformedBlogs: Blog[] = (data.blogs || []).map(
          (blog: BlogFromDB) => ({
            id: blog.insight_id || blog.id || String(Math.random()),
            title: blog.title || "Untitled",
            excerpt: blog.description
              ? stripHtml(blog.description).substring(0, 150) + "..."
              : "No description available",
            image: blog.post_image || blogImage,
            date: blog.post_date
              ? new Date(blog.post_date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : new Date().toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                }),
            readTime: blog.read_time || "5 min read",
            category: blog.category || "Uncategorized",
          })
        );

        console.log("Fetched blogs:", transformedBlogs.length);
        setBlogs(transformedBlogs);
        setTotalPages(data.totalPages || 1);
      } else {
        console.error("Failed to fetch blogs:", data.error);
        setBlogs([]);
        setTotalPages(1);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogs([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  // Fetch all categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/blogs?limit=1000");
        const data = await response.json();
        if (response.ok && data.blogs) {
          const uniqueCategories = Array.from(
            new Set(
              (data.blogs as BlogFromDB[])
                .map((blog) => blog.category)
                .filter((cat): cat is string => Boolean(cat))
            )
          ).sort();
          setCategories(uniqueCategories);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
      setCurrentPage(1); // Reset to first page when searching
    },
    []
  );

  const handleCategoryChange = useCallback((value: string) => {
    setSelectedCategory(value);
    setCurrentPage(1); // Reset to first page when filtering
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen">
      <motion.section
        ref={heroRef}
        style={{ opacity, scale, y }}
        className="relative py-12 sm:py-16 md:py-20 lg:py-28 overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImage}
            alt="AI-powered agile product team collaborating"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent animate-gradient"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => {
            const width =
              typeof window !== "undefined" ? window.innerWidth : 1920;
            const height =
              typeof window !== "undefined" ? window.innerHeight : 1080;
            return (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/20 rounded-full"
                initial={{
                  x: Math.random() * width,
                  y: Math.random() * height,
                }}
                animate={{
                  y: [null, Math.random() * height],
                  x: [null, Math.random() * width],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-8 sm:py-12 md:py-14">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2"
            data-testid="text-page-title"
          >
            SprintiQ Blog
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-4xl mx-auto px-4">
            Discover the latest insights, best practices, and expert tips for
            agile development, sprint planning, and team collaboration.
          </p>
        </div>
      </motion.section>

      <section className="py-8 sm:py-12 md:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filter Section */}
          <div className="mb-6 sm:mb-8 md:mb-12">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between mb-4 sm:mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2">
                  Browse Articles
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
                  Explore our collection of insights and best practices
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {/* Search Input */}
              <div className="relative flex-1 w-full sm:max-w-[600px]">
                <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="pl-10 sm:pl-12 pr-3 sm:pr-4 h-11 sm:h-12 text-sm sm:text-base shadow-sm border-2 focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/20 transition-all duration-200 bg-background"
                  data-testid="input-search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
              </div>

              {/* Category Filter */}
              <div className="w-full sm:w-48">
                <Select
                  value={selectedCategory}
                  onValueChange={handleCategoryChange}
                >
                  <SelectTrigger className="h-11 sm:h-12 text-sm sm:text-base border-2 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 bg-background">
                    <div className="flex items-center gap-2">
                      <Filter className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                      <SelectValue placeholder="All Categories" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Search Results Header */}
            {(searchQuery || selectedCategory !== "All") && !loading && (
              <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-lg bg-muted/50 border">
                <p className="text-xs sm:text-sm font-medium">
                  {blogs.length > 0
                    ? `Found ${blogs.length} result${
                        blogs.length === 1 ? "" : "s"
                      }${searchQuery ? ` for "${searchQuery}"` : ""}${
                        selectedCategory !== "All"
                          ? ` in ${selectedCategory}`
                          : ""
                      }`
                    : `No results found${
                        searchQuery ? ` for "${searchQuery}"` : ""
                      }${
                        selectedCategory !== "All"
                          ? ` in ${selectedCategory}`
                          : ""
                      }`}
                </p>
              </div>
            )}
          </div>

          {loading ? (
            <div className="text-center py-12 sm:py-16 md:py-24">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-2 border-primary border-t-transparent mx-auto mb-3 sm:mb-4"></div>
              <p className="text-sm sm:text-base text-muted-foreground font-medium">
                {searchQuery ? "Searching blogs..." : "Loading blogs..."}
              </p>
            </div>
          ) : (
            <>
              {blogs.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {blogs.map((post) => (
                      <BlogCard key={post.id} {...post} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-8 sm:mt-12 md:mt-16 pt-6 sm:pt-8 border-t">
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          Page {currentPage} of {totalPages}
                        </p>
                        <div className="flex items-center gap-1 sm:gap-2">
                          <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium text-foreground bg-background border border-input hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-background transition-colors"
                          >
                            Previous
                          </button>
                          <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto max-w-[calc(100vw-200px)] sm:max-w-none">
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                              .filter((page) => {
                                // Show first page, last page, current page, and pages around current
                                if (totalPages <= 7) return true;
                                if (page === 1 || page === totalPages)
                                  return true;
                                if (Math.abs(page - currentPage) <= 1)
                                  return true;
                                return false;
                              })
                              .map((page, index, filteredPages) => {
                                // Add ellipsis if there's a gap
                                const prevPage = filteredPages[index - 1];
                                const showEllipsis =
                                  prevPage && page - prevPage > 1;
                                return (
                                  <div
                                    key={page}
                                    className="flex items-center gap-0.5 sm:gap-1"
                                  >
                                    {showEllipsis && (
                                      <span className="px-1 text-muted-foreground">
                                        ...
                                      </span>
                                    )}
                                    <button
                                      onClick={() => handlePageChange(page)}
                                      className={`min-w-[32px] sm:min-w-[40px] px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                                        currentPage === page
                                          ? "bg-primary text-primary-foreground shadow-sm"
                                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                      }`}
                                    >
                                      {page}
                                    </button>
                                  </div>
                                );
                              })}
                          </div>
                          <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium text-foreground bg-background border border-input hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-background transition-colors"
                          >
                            Next
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 sm:py-16 md:py-24">
                  <div className="max-w-md mx-auto px-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full bg-muted flex items-center justify-center">
                      <Search className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">
                      No articles found
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                      {searchQuery
                        ? `We couldn't find any articles matching "${searchQuery}". Try adjusting your search or filters.`
                        : "No articles match your current filters. Try selecting a different category."}
                    </p>
                    {(searchQuery || selectedCategory !== "All") && (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedCategory("All");
                        }}
                        className="px-4 py-2 rounded-md text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        Clear Filters
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
