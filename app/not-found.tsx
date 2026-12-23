import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container space-y-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold">Page not found</h1>
      <p className="text-neutral-600">
        This story does not exist, or it has moved.
      </p>
      <Link href="/" className="button-primary">
        Back to the homepage
      </Link>
    </div>
  );
}
