// TableSkeleton.jsx
// Shadcn-style table skeleton using the project's Skeleton component
// Usage: import TableSkeleton from './TableSkeleton';
// <TableSkeleton rows={6} cols={5} showHeader />

import React from "react";
import { Skeleton } from "../ui/skeleton";

export default function TableSkeleton({
  rows = 6,
  cols = 5,
  showHeader = false,
  compact = false,
}) {
  const rowPadding = compact ? "py-2" : "py-3";

  return (
    <div className="w-full overflow-x-auto">
      <table className="min-w-full">
        {showHeader && (
          <thead className="bg-muted/10">
            <tr>
              {Array.from({ length: cols }).map((_, i) => (
                <th
                  key={i}
                  className="px-4 text-left text-sm font-medium text-muted-foreground"
                >
                  <Skeleton className="h-4 w-28 rounded-md" />
                </th>
              ))}
            </tr>
          </thead>
        )}

        <tbody className="">
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r} className={`hover:bg-muted/5`}>
              {Array.from({ length: cols }).map((_, c) => (
                <td key={c} className={`px-4 ${rowPadding} align-middle`}>
                  {/* if first column, show a smaller avatar-like skeleton + text width */}
                  {c === 0 ? (
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-4 w-3/4 rounded-md" />
                      </div>
                    </div>
                  ) : (
                    <Skeleton className="h-5 w-full rounded-md" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
