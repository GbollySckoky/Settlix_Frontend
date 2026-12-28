import { Skeleton } from "@/components/ui/skeleton";
import { MerchantLogo } from "@/app/components/MerchantLogo";

export function AuthPageSkeleton() {
  return (
    <main className="grid min-h-dvh bg-card text-foreground lg:grid-cols-[46%_1fr]" aria-busy="true" aria-label="Loading authentication page">
      <div className="hidden flex-col justify-between bg-sidebar p-12 lg:flex">
        <MerchantLogo />
        <Skeleton className="h-4 w-36 bg-sidebar-panel" />
      </div>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-100 space-y-5">
          <div className="mb-14 lg:hidden"><MerchantLogo /></div>
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-4 w-72 max-w-full" />
          <div className="space-y-4 pt-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        </div>
      </section>
    </main>
  );
}
