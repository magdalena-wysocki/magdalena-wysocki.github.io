import Link from "next/link";
import { FileText, ExternalLink, GithubIcon, Play } from "lucide-react";
import { Paper } from "@/data/papers";

interface Props {
  paper: Paper;
  highlightAuthor: string;
}

export default function PaperCard({ paper, highlightAuthor }: Props) {
  return (
    <article className="group flex gap-5 py-6 border-b border-slate-100 last:border-0">
      {/* Teaser figure */}
      <div className="flex-shrink-0 w-36 h-24 rounded-lg overflow-hidden">
        {paper.figure ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={paper.figure}
            alt={`Teaser for ${paper.title}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center">
            <span className="text-teal-400 text-xs font-medium">Figure</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/research/${paper.slug}`}
          className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug line-clamp-2"
        >
          {paper.title}
        </Link>

        {/* Authors */}
        <p className="mt-1 text-sm text-slate-500">
          {paper.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ", "}
              {author === highlightAuthor ? (
                <strong className="text-slate-700 font-semibold">{author}</strong>
              ) : (
                author
              )}
            </span>
          ))}
        </p>

        {/* Venue */}
        <p className="mt-0.5 text-sm font-medium text-teal-700">
          {paper.venueShort}
        </p>

        {/* Tags */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {paper.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-500 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          {paper.links.paper && (
            <a
              href={paper.links.paper}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700 transition-colors"
            >
              <FileText size={12} />
              PDF
            </a>
          )}
          {paper.links.arxiv && (
            <a
              href={paper.links.arxiv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700 transition-colors"
            >
              <ExternalLink size={12} />
              arXiv
            </a>
          )}
          {paper.links.code && (
            <a
              href={paper.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700 transition-colors"
            >
              <GithubIcon size={12} />
              Code
            </a>
          )}
          {paper.links.project && (
            <a
              href={paper.links.project}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700 transition-colors"
            >
              <ExternalLink size={12} />
              Project
            </a>
          )}
          {paper.links.demo && (
            <a
              href={paper.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-teal-700 transition-colors"
            >
              <Play size={12} />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
