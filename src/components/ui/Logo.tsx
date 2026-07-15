import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-display text-lg font-bold text-ink ${className}`}
      aria-label={`${siteConfig.name} - accueil`}
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20V8l8-4 8 4v12" />
          <path d="M9 20v-6h6v6" />
        </svg>
      </span>
      <span>
        {siteConfig.name}
        <span className="text-brand-600">.</span>
      </span>
    </Link>
  );
}
