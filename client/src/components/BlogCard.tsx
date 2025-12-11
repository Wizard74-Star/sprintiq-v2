import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export default function BlogCard({ id, title, excerpt, image, date, readTime, category }: BlogCardProps) {
  return (
    <Link href={`/blog/${id}`}>
      <Card className="group h-full flex flex-col overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg cursor-pointer">
        <div className="aspect-video w-full overflow-hidden bg-muted relative">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            data-testid={`img-blog-${id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <CardHeader className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <Badge 
              variant="secondary" 
              className="text-xs font-medium"
              data-testid={`badge-category-${id}`}
            >
              {category}
            </Badge>
          </div>
          <CardTitle 
            className="line-clamp-2 text-xl font-bold group-hover:text-primary transition-colors mb-3" 
            data-testid={`text-blog-title-${id}`}
          >
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 flex-1 flex flex-col">
          <CardDescription 
            className="line-clamp-3 mb-4 text-muted-foreground flex-1" 
            data-testid={`text-blog-excerpt-${id}`}
          >
            {excerpt}
          </CardDescription>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <span data-testid={`text-blog-date-${id}`}>{date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span data-testid={`text-blog-readtime-${id}`}>{readTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
