import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-32 text-center">
      <p className="text-8xl font-bold text-slate-100 select-none">404</p>
      <p className="mt-2 text-slate-500">Page not found</p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm text-teal-700 hover:underline"
      >
        ← Go home
      </Link>
    </div>
  );
}
