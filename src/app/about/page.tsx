import type { Metadata } from "next";
import Image from "next/image";
import { Mail, GithubIcon, Linkedin, BookOpen, FileText } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.shortBio,
};

const sideLinks = [
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
  { href: profile.links.googleScholar, icon: BookOpen, label: "Google Scholar" },
  { href: profile.links.github, icon: GithubIcon, label: "GitHub" },
  { href: profile.links.linkedin, icon: Linkedin, label: "LinkedIn" },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_240px] gap-12 md:gap-16 items-start">

        {/* ── Main column ─────────────────────────────────────────────────── */}
        <div className="space-y-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-8">About</h1>
            <div className="space-y-4">
              {profile.bio.split("\n\n").map((p, i) => (
                <p key={i} className="text-slate-600 leading-relaxed">{p.trim()}</p>
              ))}
            </div>
          </div>

          {/* Research interests */}
          <Section title="Research Interests">
            <div className="flex flex-wrap gap-2">
              {profile.researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full text-sm bg-teal-50 text-teal-700 font-medium border border-teal-100"
                >
                  {interest}
                </span>
              ))}
            </div>
          </Section>

          {/* Education */}
          <Section title="Education">
            <div className="space-y-4">
              {profile.education.map((item, i) => (
                <div key={i} className="flex gap-4 text-sm">
                  <span className="text-slate-400 shrink-0 w-36 pt-0.5 leading-snug">
                    {item.period}
                  </span>
                  <div>
                    <p className="font-medium text-slate-800">{item.degree}</p>
                    <p className="text-slate-500">{item.institution}, {item.country}</p>
                    {item.note && (
                      <p className="text-slate-400 mt-0.5">{item.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* International research experience */}
          {profile.researchExperience.length > 0 && (
            <Section title="International Research Experience">
              <div className="space-y-5">
                {profile.researchExperience.map((item, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-400 shrink-0 w-36 pt-0.5">{item.period}</span>
                    <div>
                      <p className="font-medium text-slate-800">{item.role}</p>
                      <p className="text-slate-500">{item.organization} · {item.location}</p>
                      <ul className="mt-1 space-y-0.5">
                        {item.bullets.map((b, j) => (
                          <li key={j} className="text-slate-500 before:content-['·'] before:mr-1.5 before:text-slate-300">
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Teaching */}
          {profile.teaching.length > 0 && (
            <Section title="Teaching">
              <div className="space-y-3">
                {profile.teaching.map((item, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-400 shrink-0 w-36 pt-0.5">{item.semester}</span>
                    <div>
                      <span className="font-medium text-slate-700">
                        {item.link ? (
                          <a href={item.link} target="_blank" rel="noopener noreferrer"
                            className="hover:text-teal-700 transition-colors">
                            {item.course}
                          </a>
                        ) : item.course}
                      </span>
                      <span className="text-slate-400"> · </span>
                      <span className="text-slate-500">{item.role}</span>
                      <div className="text-slate-400">{item.institution}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Students */}
          {profile.students.length > 0 && (
            <Section title="Students">
              <div className="space-y-3">
                {profile.students.map((student, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-400 shrink-0 w-36 pt-0.5">{student.year}</span>
                    <div>
                      <span className="font-medium text-slate-700">{student.name}</span>
                      <span className="text-slate-400"> · </span>
                      <span className="text-slate-500">{student.level}</span>
                      <div className="text-slate-500 leading-snug">{student.topic}</div>
                      {student.cosupervisor && (
                        <div className="text-slate-400">Co-supervised with {student.cosupervisor}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Academic service */}
          {profile.service.length > 0 && (
            <Section title="Academic Service">
              <div className="space-y-2">
                {profile.service.map((item, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-400 shrink-0 w-36 pt-0.5">{item.years}</span>
                    <div>
                      <span className="font-medium text-slate-700">{item.role}</span>
                      <span className="text-slate-400"> · </span>
                      <span className="text-slate-500">{item.venue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Awards */}
          {profile.awards.length > 0 && (
            <Section title="Awards & Honours">
              <div className="space-y-2">
                {profile.awards.map((item, i) => (
                  <div key={i} className="flex gap-4 text-sm">
                    <span className="text-slate-400 shrink-0 w-36 pt-0.5">{item.year}</span>
                    <span className="text-slate-600">{item.title}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Languages */}
          {profile.languages.length > 0 && (
            <Section title="Languages">
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
                {profile.languages.map((l) => (
                  <span key={l.language}>
                    <span className="font-medium text-slate-800">{l.language}</span>
                    <span className="text-slate-400"> — {l.level}</span>
                  </span>
                ))}
              </div>
            </Section>
          )}

          {/* CV + Scholar buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            {profile.links.cv && (
              <a href={profile.links.cv}
                className="inline-flex items-center gap-2 bg-teal-700 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-teal-600 transition-colors">
                <FileText size={14} />
                Download CV
              </a>
            )}
            {profile.links.googleScholar && (
              <a href={profile.links.googleScholar} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 px-5 py-2 rounded-full text-sm font-medium hover:border-teal-600 hover:text-teal-700 transition-colors">
                <BookOpen size={14} />
                Google Scholar
              </a>
            )}
          </div>
        </div>

        {/* ── Sidebar ──────────────────────────────────────────────────────── */}
        <div className="space-y-6">
          {profile.photo ? (
            <div className="relative w-full aspect-square max-w-[240px]">
              <Image src={profile.photo} alt={profile.name} fill
                className="rounded-2xl object-cover shadow-md" />
            </div>
          ) : (
            <div className="w-full aspect-square max-w-[240px] rounded-2xl bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center shadow-md">
              <span className="text-6xl font-bold text-teal-600 select-none">
                {profile.name.charAt(0)}
              </span>
            </div>
          )}

          <div>
            <p className="font-semibold text-slate-900">{profile.name}</p>
            <p className="text-sm font-medium text-teal-700">{profile.title}</p>
            <p className="text-sm text-slate-500 mt-0.5">{profile.department}</p>
            <p className="text-sm text-slate-500">{profile.institution}</p>
            <p className="text-sm text-slate-400 mt-1">Advised by {profile.advisor}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            {sideLinks.filter((l) => l.href).map(({ href, icon: Icon, label }) => (
              <a key={label} href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-700 transition-colors">
                <Icon size={14} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
