import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-[80dvh] flex flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="text-xs font-mono uppercase tracking-[0.25em] text-sky-glow mb-3">
        HTTP 404
      </p>
      <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
        Page Not Found
      </h1>
      <p className="text-sky-text-muted max-w-md mb-8 text-sm sm:text-base">
        The requested industrial joystick page or language path is not available.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-sky-electric hover:bg-sky-azure text-white text-sm font-semibold transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="px-6 py-3 rounded-xl border border-sky-border bg-sky-glass text-sky-cloud text-sm font-semibold hover:border-sky-electric transition-colors"
        >
          Browse Catalog
        </Link>
      </div>
    </main>
  );
}
