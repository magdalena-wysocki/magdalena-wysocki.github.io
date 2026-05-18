"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-teal-700 hover:border-teal-300 transition-colors"
    >
      {copied ? (
        <>
          <Check size={12} className="text-teal-600" />
          Copied!
        </>
      ) : (
        <>
          <Copy size={12} />
          Copy BibTeX
        </>
      )}
    </button>
  );
}
