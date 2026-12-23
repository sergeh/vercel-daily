import Link from "next/link";
import { getBreakingNews } from "@/lib/data";

export async function BreakingNews() {
  const news = await getBreakingNews().catch(() => null);
  if (!news) return null;

  return (
    <div className="border-b border-neutral-200 bg-neutral-50">
      <div className="container flex h-11 items-center">
        <Link
          href={`/articles/${news.articleId}`}
          className="group flex min-w-0 items-center gap-3"
        >
          <span className="rounded bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
            Breaking
          </span>
          <span className="truncate text-sm group-hover:underline">
            {news.headline}
          </span>
        </Link>
      </div>
    </div>
  );
}

export function BreakingNewsSkeleton() {
  return (
    <div className="border-b border-neutral-200 bg-neutral-50" aria-hidden>
      <div className="container flex h-11 items-center">
        <div className="skeleton h-5 w-72" />
      </div>
    </div>
  );
}
