import { notFound } from "next/navigation";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { getPostBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Callout from "@/components/blog/Callout";
import CodeBlock from "@/components/blog/CodeBlock";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.frontmatter.title} | DevArchitect`,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.date,
      tags: post.frontmatter.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
    },
  };
}

export default async function PublicBlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Provide mapping to custom components the author might have
  const components = {
    Callout,
    CodeBlock,
  };

  return (
    <>
      <Navbar />
      <main className="flex-grow w-full pb-16 min-h-[calc(100vh-88px)]">
        
        {/* Article Header */}
        <div className="max-w-4xl mx-auto px-8 pt-12 pb-12">
          <Link href="/blog" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8 text-sm">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
          </Link>
          
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest mb-6">
            {post.frontmatter.tags.slice(0, 1).map((tag: string) => (
              <span key={tag} className="bg-gray-800 text-gray-300 px-3 py-1 rounded uppercase">
                {tag}
              </span>
            ))}
            <span className="text-gray-500">
              {new Date(post.frontmatter.date).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }).toUpperCase()}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-8">
            {post.frontmatter.title}
          </h1>
          
          <div className="border-l-4 border-indigo-500 pl-6 py-1 mb-10">
            <p className="text-xl md:text-2xl text-gray-400 font-serif italic leading-relaxed">
              {post.frontmatter.description}
            </p>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-8">
          <article className="prose prose-invert prose-lg max-w-none prose-indigo prose-a:text-indigo-400 hover:prose-a:text-indigo-300 prose-headings:text-white">
            <MDXRemote source={post.content} components={components} />
          </article>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-16 pt-8 border-t border-gray-800">
            {post.frontmatter.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 text-xs font-bold tracking-wider border border-gray-800 text-gray-400 rounded-full bg-[#111] hover:text-gray-300 hover:border-gray-700 transition-colors cursor-pointer">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
