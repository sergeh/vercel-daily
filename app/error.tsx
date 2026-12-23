"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div className="container space-y-4 py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold">
        Something went wrong
      </h1>
      <p className="text-neutral-600">We could not load this page.</p>
      <button onClick={() => retry()} className="button-primary">
        Try again
      </button>
    </div>
  );
}
