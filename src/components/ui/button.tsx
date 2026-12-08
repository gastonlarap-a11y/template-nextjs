import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Atomic presentational button. Defaults to `type="button"` so it never
 * submits a form by accident; pass `type="submit"` explicitly when needed.
 */
export function Button({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
