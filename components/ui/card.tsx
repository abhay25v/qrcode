import * as React from "react";

import { cn } from "@/lib/utils";

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("rounded-lg md:rounded-xl border border-border bg-card/80 p-4 md:p-6 shadow-lg", className)}
      {...props}
    />
  )
);
Card.displayName = "Card";

export { Card };
