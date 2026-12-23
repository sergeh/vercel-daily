import { cacheLife } from "next/cache";

// Reading the clock while prerendering is only allowed inside a cache.
async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200 py-8 text-sm text-neutral-600">
      <div className="container">
        © {await getYear()} Vercel Daily. A fictional publication.
      </div>
    </footer>
  );
}
