import Link from "next/link";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { getAllPosts } from "@/lib/mdx";

export const metadata = {
  title: "Blog | DevArchitect",
  description: "Technical articles, system architecture deep dives, and software engineering tutorials.",
};

export default function PublicBlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto w-full px-8 py-12 min-h-[calc(100vh-88px)]">
        <div className="max-w-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Technical Blog
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Deep dives into system architecture, cryptographic primitives, and modern web development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col h-full bg-[#111] border border-gray-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-colors">
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {post.frontmatter.title}
                  </h2>
                </div>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
                  {post.frontmatter.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-medium text-gray-500">
                    {new Date(post.frontmatter.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  <div className="flex gap-2">
                    {post.frontmatter.tags.slice(0, 2).map((tag: string) => (
                      <span key={tag} className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold bg-gray-800 text-gray-300 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          
          {posts.length === 0 && (
             <div className="col-span-full text-center py-12 text-muted-foreground border border-gray-800 rounded-lg">
               No blog posts found. Check back later!
             </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
