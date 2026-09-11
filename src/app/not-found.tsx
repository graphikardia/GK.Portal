import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "This page does not exist on graphikardia.com.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-bg px-4 py-24 text-center font-sans text-fg">
      <p className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">Error 404</p>
      <h1 className="mb-6 font-serif text-6xl font-black tracking-tighter text-fg md:text-8xl">
        Page not found
      </h1>
      <p className="mb-10 max-w-lg text-lg leading-relaxed text-muted md:text-xl">
        The page you are looking for doesn&apos;t exist or may have moved.
      </p>
      <nav aria-label="Error page actions" className="flex flex-col gap-4 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          Go to homepage
        </Link>
        <Link href="/contact" className="btn btn-outline">
          Contact us
        </Link>
      </nav>
    </main>
  );
}