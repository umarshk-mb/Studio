import * as React from "react";

import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
