import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 mt-16">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-teal-700 transition-colors"
          >
            {profile.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
