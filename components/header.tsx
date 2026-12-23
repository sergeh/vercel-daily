import Link from "next/link";
import { Suspense } from "react";
import { SubscriptionStatus } from "./subscription";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white">
      <div className="container flex h-16 items-center gap-4 sm:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight whitespace-nowrap"
        >
          <svg viewBox="0 0 24 21" className="h-4 fill-current" aria-hidden>
            <path d="M12 0l12 21H0z" />
          </svg>
          <span>
            <span className="max-sm:sr-only">Vercel </span>Daily
          </span>
        </Link>
        <nav className="flex gap-4 text-sm text-neutral-600 sm:gap-6">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/search" className="hover:text-black">
            Search
          </Link>
        </nav>
        <div className="ml-auto">
          <Suspense fallback={<div className="skeleton h-9 w-24" />}>
            <SubscriptionStatus />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
