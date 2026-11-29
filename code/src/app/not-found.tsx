import Link from "next/link";
import { Compass, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070A11] px-4 py-16">
      <div className="max-w-md w-full rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0E131F] p-8 text-center shadow-xl space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto border border-rose-100 dark:border-rose-900/40">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600 dark:text-rose-400">
            404 — Page Not Found
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white font-[family-name:var(--font-heading)]">
            We couldn&apos;t find that page
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            The route or campus resource you requested may have been moved or removed.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/feed"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors shadow-sm"
          >
            <Home className="w-4 h-4" />
            <span>Go to Feed</span>
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
