import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleGrid } from "@/components/article-grid";
import { ArticleMeta } from "@/components/article-meta";
import {
  BreakingNews,
  BreakingNewsSkeleton,
} from "@/components/breaking-news";
import { getFeaturedArticles, getRecentArticles } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Vercel Daily: news for people who build the web" },
  description:
    "Stories on engineering, customers, company news and community from Vercel Daily.",
};

export default async function HomePage() {
  const [featured, recent] = await Promise.all([
    getFeaturedArticles(),
    getRecentArticles(),
  ]);
  // Lead with the newest story that isn't already in the featured grid.
  const lead = recent.find((article) => !article.featured) ?? recent[0];

  return (
    <>
      <Suspense fallback={<BreakingNewsSkeleton />}>
        <BreakingNews />
      </Suspense>

      {lead && (
        <section className="container py-8 sm:py-14">
          <Link
            href={`/articles/${lead.slug}`}
            prefetch
            className="group grid items-center gap-6 lg:grid-cols-2 lg:gap-12"
          >
            <Image
              src={lead.image}
              alt=""
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 600px, 100vw"
              preload
              fetchPriority="high"
              className="aspect-video rounded-xl object-cover lg:order-last"
            />
            <div className="space-y-4">
              <ArticleMeta article={lead} />
              <h1 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-balance group-hover:underline sm:text-6xl">
                {lead.title}
              </h1>
              <p className="text-lg text-neutral-600">{lead.excerpt}</p>
            </div>
          </Link>
        </section>
      )}

      <section className="container">
        <h2 className="mb-6 border-t border-black pt-4 text-lg font-semibold">
          Featured
        </h2>
        <ArticleGrid articles={featured} prefetch />
      </section>
    </>
  );
}
