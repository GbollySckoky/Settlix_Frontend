import Logo from "@/lib/constants/logo";

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <section className="w-full max-w-sm rounded-lg border border-border bg-surface p-8 shadow-sm">
        <div className="flex items-center gap-3 text-xl font-bold">
          <Logo />
          Settlix
        </div>
        <h1 className="mt-8 text-2xl font-bold">Sign in</h1>
        <p className="mt-2 text-muted">Sign-in is still under development.</p>
      </section>
    </main>
  );
}
