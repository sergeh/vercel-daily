import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleContent } from "@/components/article-content";
import { ArticleGrid, ArticleGridSkeleton } from "@/components/article-grid";
import { ArticleMeta } from "@/components/article-meta";
import { SubscribeForm } from "@/components/subscription";
import { getArticle, getTrendingArticles } from "@/lib/data";
import { isSubscribed } from "@/lib/subscription";

export async function getArticleMetadata(slug: string): Promise<Metadata> {
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      siteName: "Vercel Daily",
      type: "article",
      publishedTime: article.publishedAt,
      authors: article.author.name,
      images: article.image,
    },
  };
}

export async function ArticleView({
  params,
  preview = false,
}: {
  params: Promise<{ slug: string }>;
  preview?: boolean;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
        <header className="space-y-4">
          <ArticleMeta article={article} showAuthor />
          <h1 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {article.title}
          </h1>
          <p className="text-xl text-neutral-600">{article.excerpt}</p>
        </header>
        <Image
          src={article.image}
          alt={`Illustration for “${article.title}”`}
          width={1600}
          height={900}
          sizes="(min-width: 768px) 728px, 100vw"
          preload
          fetchPriority="high"
          className="my-8 aspect-video rounded-xl object-cover"
        />
        <div className="space-y-6 font-serif text-xl leading-relaxed">
          <ArticleContent blocks={article.content.slice(0, 1)} />
          {preview ? (
            <Paywall />
          ) : (
            <Suspense fallback={<div className="skeleton h-72" />}>
              <RestOfArticle slug={slug} />
            </Suspense>
          )}
        </div>
      </article>

      <section className="container">
        <h2 className="mb-6 border-t border-black pt-4 text-lg font-semibold">
          Trending
        </h2>
        <Suspense fallback={<ArticleGridSkeleton count={4} cols={4} />}>
          <Trending excludeId={article.id} />
        </Suspense>
      </section>
    </>
  );
}

// Verifies the subscription against the API on the server before rendering paid content.
async function RestOfArticle({ slug }: { slug: string }) {
  if (!(await isSubscribed())) return <Paywall />;

  const article = await getArticle(slug);
  return article && <ArticleContent blocks={article.content.slice(1)} />;
}

function Paywall() {
  return (
    <aside className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 px-6 py-10 text-center font-sans">
      <h2 className="font-serif text-3xl font-semibold">
        Subscribe to keep reading
      </h2>
      <p className="text-base text-neutral-600">
        Get every Vercel Daily story in full. No account needed.
      </p>
      <SubscribeForm />
    </aside>
  );
}

async function Trending({ excludeId }: { excludeId: string }) {
  const articles = await getTrendingArticles(excludeId).catch(() => null);
  if (!articles) {
    return <p className="text-neutral-600">Trending stories are unavailable.</p>;
  }
  return <ArticleGrid articles={articles} cols={4} />;
}

export function ArticleSkeleton() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-5 py-10 sm:py-16" aria-hidden>
      <div className="skeleton h-5 w-48" />
      <div className="skeleton h-14" />
      <div className="skeleton aspect-video" />
      <div className="skeleton h-72" />
    </div>
  );
}
