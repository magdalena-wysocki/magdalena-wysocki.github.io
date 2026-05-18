import Image from "next/image";
import Link from "next/link";
import { Mail, GithubIcon, Twitter, Linkedin, BookOpen, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { papers } from "@/data/papers";
import PaperCard from "@/components/PaperCard";

const socialLinks = [
  { href: profile.links.googleScholar, icon: BookOpen, label: "Scholar" },
  { href: profile.links.github, icon: GithubIcon, label: "GitHub" },
  { href: profile.links.twitter, icon: Twitter, label: "Twitter" },
  { href: profile.links.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
];

export default function Home() {
  const featuredPapers = papers.filter((p) => p.featured);

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-12 md:gap-16 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-teal-700">
              {profile.title}
            </p>
            <p className="text-slate-500">
              {profile.department} · {profile.institution}
            </p>

            <p className="mt-6 text-slate-600 leading-relaxed max-w-lg">
              {profile.shortBio}
            </p>

            {/* Research interest tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full text-sm bg-teal-50 text-teal-700 font-medium border border-teal-100"
                >
                  {interest}
                </span>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {socialLinks
                .filter((l) => l.href)
                .map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-teal-700 transition-colors"
                  >
                    <Icon size={15} />
                    <span>{label}</span>
                  </a>
                ))}

              {profile.links.cv && (
                <a
                  href={profile.links.cv}
                  className="inline-flex items-center gap-1.5 text-sm bg-teal-700 text-white px-4 py-1.5 rounded-full hover:bg-teal-600 transition-colors font-medium"
                >
                  <FileText size={13} />
                  CV
                </a>
              )}
            </div>
          </div>

          {/* Photo */}
          <div className="flex justify-center md:justify-end">
            {profile.photo ? (
              <div className="relative w-48 h-48 md:w-56 md:h-56">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  className="rounded-2xl object-cover shadow-lg"
                  priority
                />
              </div>
            ) : (
              /* Placeholder avatar — replace by adding photo to public/profile.jpg */
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center shadow-lg">
                <span className="text-5xl font-bold text-teal-600 select-none">
                  {profile.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Selected Publications ─────────────────────────────────────────── */}
      {featuredPapers.length > 0 && (
        <section className="border-t border-slate-100 bg-slate-50/60">
          <div className="max-w-5xl mx-auto px-6 py-16">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Selected Publications
              </h2>
              <Link
                href="/research"
                className="text-sm text-teal-700 hover:underline"
              >
                View all →
              </Link>
            </div>
            <div>
              {featuredPapers.map((paper) => (
                <PaperCard
                  key={paper.slug}
                  paper={paper}
                  highlightAuthor={profile.name}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── News ─────────────────────────────────────────────────────────── */}
      {profile.news.length > 0 && (
        <section>
          <div className="max-w-5xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">News</h2>
            <div className="space-y-4 max-w-2xl">
              {profile.news.map((item, i) => (
                <div key={i} className="flex gap-6 text-sm">
                  <span className="text-slate-400 font-medium shrink-0 w-20">
                    {item.date}
                  </span>
                  <span className="text-slate-600 leading-relaxed">
                    {item.text}
                    {item.link && (
                      <>
                        {" "}
                        [
                        <a
                          href={item.link.href}
                          className="text-teal-700 hover:underline"
                        >
                          {item.link.label}
                        </a>
                        ]
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
