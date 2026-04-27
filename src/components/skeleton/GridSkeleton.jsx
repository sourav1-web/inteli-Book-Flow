import React from "react";
import { Card } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export function GridSkeleton({count}) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: count }).map((_, idx) => (
          <Card key={idx} className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="size-5 rounded" />
              </div>
          
              <Skeleton className="h-3 w-full" />
              <Skeleton className="mt-2 h-3 w-5/6" />
          </Card>
        ))}
      </div>
    );
  }