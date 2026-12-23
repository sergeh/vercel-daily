import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleGrid, ArticleGridSkeleton } from "@/components/article-grid";
import { SearchForm } from "@/components/search-form";
import { getCategories, getRecentArticles, searchArticles } from "@/lib/data";

type Props = PageProps<"/search">;

export const metadata: Metadata = {
  title: "Search",
  description: "Search Vercel Daily stories by keyword and category.",
};

export default function SearchPage({ searchParams }: Props) {
  return (
    <div className="container py-10 sm:py-16">
      <h1 className="mb-6 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        Search
      </h1>
      <Suspense fallback={<SearchSkeleton />}>
        <Search searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Search({ searchParams }: Pick<Props, "searchParams">) {
  const [params, categories] = await Promise.all([
    searchParams,
    getCategories(),
  ]);
  const query =
    typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const category =
    categories.find(({ slug }) => slug === params.category)?.slug ?? "";

  const isSearch = Boolean(query || category);
  const articles = isSearch
    ? await searchArticles(query, category)
    : await getRecentArticles();

  return (
    <SearchForm query={query} category={category} categories={categories}>
      <h2 className="sr-only">Results</h2>
      <p role="status" className="mb-6 text-sm text-neutral-600">
        {isSearch
          ? `${articles.length} ${articles.length === 1 ? "result" : "results"}${query && ` for “${query}”`}`
          : "Recent articles"}
      </p>
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} eagerFirst />
      ) : (
        <div className="rounded-xl border border-dashed border-neutral-300 py-16 text-center">
          <p className="font-serif text-2xl font-semibold">
            No articles found
          </p>
          <p className="mt-2 text-neutral-600">
            Try another word or a different category.
          </p>
        </div>
      )}
    </SearchForm>
  );
}

function SearchSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton mb-8 h-36 sm:h-11" />
      <div className="skeleton mb-6 h-5 w-32" />
      <ArticleGridSkeleton count={6} />
    </div>
  );
}
