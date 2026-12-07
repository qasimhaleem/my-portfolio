import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">MDX Blog Articles</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.slug} href={`/admin/admin-blog/${post.slug}`}>
            <Card className="h-full hover:border-primary transition-colors cursor-pointer flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl">{post.frontmatter.title}</CardTitle>
                </div>
                <CardDescription className="text-sm">
                  {new Date(post.frontmatter.date).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3 mb-4">
                  {post.frontmatter.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {post.frontmatter.tags.map((tag: string) => (
                    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="text-center py-12 text-muted-foreground border rounded-lg">
          No blog posts found. Create an MDX file in content/blog to get started.
        </div>
      )}
    </div>
  );
}
