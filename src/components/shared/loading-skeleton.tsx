"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function ChatLoadingSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4 p-4", className)}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className={cn("flex gap-3", i % 2 === 1 ? "flex-row-reverse" : "flex-row")}
        >
          <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
          <div
            className={cn(
              "flex flex-col gap-2",
              i % 2 === 1 ? "items-end" : "items-start"
            )}
          >
            <Skeleton className="h-3 w-20" />
            <Skeleton
              className={cn(
                "rounded-2xl",
                i % 3 === 0 ? "h-16 w-64" : i % 3 === 1 ? "h-10 w-48" : "h-24 w-72"
              )}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SidebarLoadingSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-3">
      <Skeleton className="h-10 w-full rounded-xl" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-2 py-2">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-2 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageLoadingSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-96 max-w-full" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
