import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
      <Link href="/admin/admin-blog" className={buttonVariants({ variant: "ghost", className: "mb-4" })}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
      </Link>

      <header className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          {post.frontmatter.title}
        </h1>
        <div className="flex items-center space-x-4 text-muted-foreground">
          <time dateTime={post.frontmatter.date}>
            {new Date(post.frontmatter.date).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </time>
          <div className="flex flex-wrap gap-2">
            {post.frontmatter.tags.map((tag: string) => (
              <span key={tag} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <article className="prose prose-zinc dark:prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </article>

      <div className="mt-12 pt-8 border-t">
        <Link href="/admin/admin-blog" className={buttonVariants({ variant: "default" })}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
        </Link>
      </div>
    </div>
  );
}
