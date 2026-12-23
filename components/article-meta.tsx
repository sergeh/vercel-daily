import { formatDate } from "@/lib/format-date";
import type { ArticleSummary } from "@/lib/types";

export function ArticleMeta({
  article,
  showAuthor = false,
}: {
  article: ArticleSummary;
  showAuthor?: boolean;
}) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-neutral-600">
      <span className="font-medium text-black capitalize">
        {article.category.replace("-", " ")}
      </span>
      <span aria-hidden>·</span>
      {showAuthor && (
        <>
          <span>By {article.author.name}</span>
          <span aria-hidden>·</span>
        </>
      )}
      <time dateTime={article.publishedAt}>
        {formatDate(article.publishedAt)}
      </time>
    </p>
  );
}
