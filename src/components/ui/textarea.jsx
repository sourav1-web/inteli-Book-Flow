import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({
  className,
  invalid,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      aria-invalid={Boolean(invalid)}
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-[2px] focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props} />
  );
}

export { Textarea }
