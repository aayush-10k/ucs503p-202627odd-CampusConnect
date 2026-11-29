"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[CampusConnect Dashboard Error]", error);
  }, [error]);

  return (
    <div className="max-w-lg mx-auto my-12 rounded-3xl border border-rose-200/80 dark:border-rose-900/50 bg-white dark:bg-[#0E131F] p-8 text-center shadow-sm space-y-5">
      <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
        <AlertTriangle className="w-7 h-7" />
      </div>

      <div className="space-y-1.5">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-[family-name:var(--font-heading)]">
          Unable to load this section
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {error.message || "A temporary issue occurred while fetching data. Please try again."}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
        <Button variant="primary" size="md" onClick={reset} className="w-full sm:w-auto gap-2">
          <RotateCcw className="w-4 h-4" />
          <span>Retry</span>
        </Button>
        <Link href="/feed" className="w-full sm:w-auto">
          <Button variant="outline" size="md" className="w-full gap-2">
            <Home className="w-4 h-4" />
            <span>Back to Feed</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
