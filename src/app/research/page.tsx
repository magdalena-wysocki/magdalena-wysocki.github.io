import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { papers } from "@/data/papers";
import PaperCard from "@/components/PaperCard";

export const metadata: Metadata = {
  title: "Research",
  description: `Publications and research by ${profile.name}.`,
};

export default function ResearchPage() {
  const sorted = [...papers].sort((a, b) => b.year - a.year);

  // Group papers by year
  const byYear = sorted.reduce<Record<number, typeof papers>>((acc, paper) => {
    if (!acc[paper.year]) acc[paper.year] = [];
    acc[paper.year].push(paper);
    return acc;
  }, {});

  const years = Object.keys(byYear)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Research</h1>
      <p className="mt-2 text-slate-500 text-sm mb-12">
        * denotes equal contribution
      </p>

      {years.map((year) => (
        <section key={year} className="mb-10">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1 pb-2 border-b border-slate-100">
            {year}
          </h2>
          <div>
            {byYear[year].map((paper) => (
              <PaperCard
                key={paper.slug}
                paper={paper}
                highlightAuthor={profile.name}
              />
            ))}
          </div>
        </section>
      ))}

      {papers.length === 0 && (
        <p className="text-slate-400 text-center py-16">
          No papers yet — add them in{" "}
          <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">
            src/data/papers.ts
          </code>
        </p>
      )}
    </div>
  );
}
