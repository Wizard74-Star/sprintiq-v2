import BlogCard from '../BlogCard';
import blogImage from '@assets/generated_images/Blog_article_featured_image_fb3d1386.png';

export default function BlogCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <BlogCard
        id="1"
        title="Getting Started with AI-Native Agile Planning"
        excerpt="Learn how to transform your sprint planning process with AI-powered insights and automation."
        image={blogImage}
        date="Nov 6, 2024"
        readTime="5 min read"
        category="Getting Started"
      />
    </div>
  );
}
