import type { ComponentProps } from "react";

export function Skeleton({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={`animate-pulse rounded-md bg-muted ${className}`}
      {...props}
    />
  );
}
