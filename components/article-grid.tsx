import Image from "next/image";
import Link from "next/link";
import type { ArticleSummary } from "@/lib/types";
import { ArticleMeta } from "./article-meta";

const columns = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

export function ArticleGrid({
  articles,
  cols = 3,
  prefetch,
  eagerFirst = false,
}: {
  articles: ArticleSummary[];
  cols?: keyof typeof columns;
  prefetch?: boolean;
  eagerFirst?: boolean;
}) {
  return (
    <ul className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${columns[cols]}`}>
      {articles.map((article, index) => (
        <li key={article.slug}>
          <Link
            href={`/articles/${article.slug}`}
            prefetch={prefetch}
            className="group block space-y-3"
          >
            <Image
              src={article.image}
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              loading={eagerFirst && index === 0 ? "eager" : "lazy"}
              fetchPriority={eagerFirst && index === 0 ? "high" : "auto"}
              className="aspect-video rounded-lg object-cover"
            />
            <ArticleMeta article={article} />
            <h3 className="font-serif text-xl leading-snug font-semibold group-hover:underline">
              {article.title}
            </h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ArticleGridSkeleton({
  count,
  cols = 3,
}: {
  count: number;
  cols?: keyof typeof columns;
}) {
  return (
    <div
      className={`grid gap-x-6 gap-y-10 sm:grid-cols-2 ${columns[cols]}`}
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="space-y-3">
          <div className="skeleton aspect-video" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-6 w-5/6" />
        </div>
      ))}
    </div>
  );
}
