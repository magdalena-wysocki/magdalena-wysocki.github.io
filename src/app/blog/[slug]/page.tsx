import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal-700 transition-colors mb-10"
      >
        <ChevronLeft size={15} />
        Back to Blog
      </Link>

      <time className="text-xs text-slate-400 font-medium tracking-wide uppercase">
        {formatDate(post.date)}
      </time>
      <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
        {post.title}
      </h1>

      {post.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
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

      <hr className="my-8 border-slate-100" />

      <div className="prose-like">
        {post.content.map((block, i) => {
          if (block.startsWith("## ")) {
            return (
              <h2
                key={i}
                className="text-lg font-semibold text-slate-900 mt-8 mb-3"
              >
                {block.slice(3)}
              </h2>
            );
          }
          return (
            <p key={i} className="text-slate-600 leading-relaxed mb-4">
              {block}
            </p>
          );
        })}
      </div>
    </div>
  );
}
