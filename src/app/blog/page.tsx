import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: `Writing and notes by ${profile.name}.`,
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Blog</h1>
      <p className="mt-2 text-slate-500 text-sm mb-12">
        Occasional writing on research, ideas, and things I find interesting.
      </p>

      {sorted.length === 0 ? (
        <p className="text-slate-400 text-center py-16">
          No posts yet — add them in{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
            src/data/posts.ts
          </code>
        </p>
      ) : (
        <div className="divide-y divide-slate-100">
          {sorted.map((post) => (
            <article key={post.slug} className="py-8 first:pt-0">
              <time className="text-xs text-slate-400 font-medium tracking-wide uppercase">
                {formatDate(post.date)}
              </time>
              <Link href={`/blog/${post.slug}`} className="group block mt-1">
                <h2 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="mt-2 text-slate-500 text-sm leading-relaxed">
                {post.description}
              </p>
              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-xs bg-slate-100 text-slate-500 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
