import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={cn(
        "rounded-md bg-[#e9ecf5] motion-safe:animate-pulse",
        className,
      )}
      {...props}
    />
  );
}
