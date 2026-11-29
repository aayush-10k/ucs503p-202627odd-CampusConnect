import React from "react";
import { cn } from "@/lib/utils";

/**
 * Base animated skeleton placeholder block.
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/70",
        className
      )}
    />
  );
}

/**
 * Skeleton card matching PostCard dimensions for feed and profile timelines.
 */
export function PostCardSkeleton() {
  return (
    <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E131F] p-5 sm:p-6 space-y-4 shadow-xs">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full shrink-0" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-3.5 w-36" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-5/6" />
        <Skeleton className="h-3.5 w-2/3" />
      </div>
      <div className="flex items-center gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <Skeleton className="h-7 w-16 rounded-lg" />
        <Skeleton className="h-7 w-20 rounded-lg" />
      </div>
    </div>
  );
}

/**
 * Full feed layout skeleton (post composer + stream + sidebar widgets).
 */
export function FeedSkeleton() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-8">
      <div className="flex-1 w-full max-w-2xl mx-auto space-y-6">
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E131F] p-5 space-y-4">
          <Skeleton className="h-20 w-full rounded-2xl" />
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-28 rounded-xl" />
            <Skeleton className="h-9 w-24 rounded-xl" />
          </div>
        </div>
        <div className="space-y-4">
          <PostCardSkeleton />
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </div>

      <aside className="hidden lg:block w-80 shrink-0 space-y-6">
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E131F] p-5 space-y-4">
          <Skeleton className="h-4 w-36" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="w-9 h-9 rounded-xl shrink-0" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-2.5 w-20" />
              </div>
              <Skeleton className="w-7 h-7 rounded-lg" />
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

/**
 * Profile header and activity timeline skeleton.
 */
export function ProfileSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0E131F] overflow-hidden shadow-xs">
        <Skeleton className="h-32 sm:h-40 w-full rounded-none" />
        <div className="px-6 pb-6 -mt-12 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <Skeleton className="w-24 h-24 rounded-3xl border-4 border-white dark:border-[#0E131F]" />
            <Skeleton className="h-9 w-32 rounded-xl" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-3.5 w-full max-w-lg" />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Skeleton className="h-5 w-40" />
        <PostCardSkeleton />
        <PostCardSkeleton />
      </div>
    </div>
  );
}

/**
 * Grid skeleton for Academic Groups and Friends cards.
 */
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="h-48 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0E131F]/80 p-6 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3.5 w-full" />
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-8 w-20 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Admin overview KPI cards and table panels skeleton.
 */
export function AdminOverviewSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Skeleton className="h-36 w-full rounded-2xl" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-white dark:bg-[#0E131F] border border-slate-200/80 dark:border-slate-800/80 space-y-3"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="w-9 h-9 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-36" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Skeleton className="h-72 rounded-2xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    </div>
  );
}

/**
 * Generic dashboard fallback skeleton during App Router route transitions.
 */
export function DashboardFallbackSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <Skeleton className="h-32 w-full rounded-3xl" />
      <CardGridSkeleton count={3} />
    </div>
  );
}
