import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, FileText, ExternalLink, GithubIcon, Play, Video } from "lucide-react";
import { papers } from "@/data/papers";
import { profile } from "@/data/profile";

// Tell Next.js which slugs to pre-render at build time
export function generateStaticParams() {
  return papers.map((paper) => ({ slug: paper.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const paper = papers.find((p) => p.slug === params.slug);
  if (!paper) return {};
  return {
    title: paper.title,
    description: paper.abstract.slice(0, 160),
  };
}

function generateBibtex(paper: (typeof papers)[number]): string {
  const firstAuthorLast =
    paper.authors[0].split(" ").pop()?.toLowerCase() ?? "author";
  const firstContentWord =
    paper.title
      .split(" ")
      .find((w) => w.length > 3)
      ?.toLowerCase()
      .replace(/[^a-z]/g, "") ?? "paper";
  return `@inproceedings{${firstAuthorLast}${paper.year}${firstContentWord},
  title     = {${paper.title}},
  author    = {${paper.authors.join(" and ")}},
  booktitle = {${paper.venue}},
  year      = {${paper.year}},
}`;
}

export default function PaperPage({ params }: { params: { slug: string } }) {
  const paper = papers.find((p) => p.slug === params.slug);
  if (!paper) notFound();

  const bibtex = generateBibtex(paper);

  const actionLinks = [
    paper.links.paper && {
      href: paper.links.paper,
      icon: FileText,
      label: "Paper",
      primary: true,
    },
    paper.links.arxiv && {
      href: paper.links.arxiv,
      icon: ExternalLink,
      label: "arXiv",
    },
    paper.links.code && {
      href: paper.links.code,
      icon: GithubIcon,
      label: "Code",
    },
    paper.links.project && {
      href: paper.links.project,
      icon: ExternalLink,
      label: "Project Page",
    },
    paper.links.demo && {
      href: paper.links.demo,
      icon: Play,
      label: "Demo",
    },
    paper.links.video && {
      href: paper.links.video,
      icon: Video,
      label: "Video",
    },
  ].filter(Boolean) as {
    href: string;
    icon: React.ElementType;
    label: string;
    primary?: boolean;
  }[];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Back */}
      <Link
        href="/research"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal-700 transition-colors mb-10"
      >
        <ChevronLeft size={15} />
        Back to Research
      </Link>

      {/* Teaser figure */}
      {paper.figure && (
        <div className="mb-10 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={paper.figure}
            alt={`Teaser figure for ${paper.title}`}
            className="w-full object-contain max-h-[420px]"
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
        {paper.title}
      </h1>

      {/* Authors */}
      <p className="mt-3 text-slate-600">
        {paper.authors.map((author, i) => (
          <span key={author}>
            {i > 0 && <span className="text-slate-300">, </span>}
            {author === profile.name ? (
              <strong className="font-semibold text-slate-900">{author}</strong>
            ) : (
              author
            )}
          </span>
        ))}
      </p>

      {/* Venue & year */}
      <p className="mt-2 text-teal-700 font-medium">
        {paper.venue} &middot; {paper.year}
      </p>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-2">
        {paper.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 rounded-full text-xs bg-slate-100 text-slate-500 font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Action links */}
      {actionLinks.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {actionLinks.map(({ href, icon: Icon, label, primary }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                primary
                  ? "bg-teal-700 text-white hover:bg-teal-600"
                  : "border border-slate-200 text-slate-600 hover:border-teal-600 hover:text-teal-700"
              }`}
            >
              <Icon size={14} />
              {label}
            </a>
          ))}
        </div>
      )}

      <hr className="my-10 border-slate-100" />

      {/* Abstract */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Abstract</h2>
        <p className="text-slate-600 leading-relaxed">{paper.abstract}</p>
      </div>

      {/* BibTeX */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold text-slate-900 mb-3">BibTeX</h2>
        <pre className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs text-slate-600 overflow-x-auto font-mono leading-relaxed">
          {bibtex}
        </pre>
      </div>
    </div>
  );
}
