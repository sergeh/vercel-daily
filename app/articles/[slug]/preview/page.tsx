import { Suspense } from "react";
import {
  ArticleSkeleton,
  ArticleView,
  getArticleMetadata,
} from "@/components/article-view";
import { getFeaturedArticles } from "@/lib/data";

type Props = PageProps<"/articles/[slug]/preview">;

export async function generateStaticParams() {
  const articles = await getFeaturedArticles();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return getArticleMetadata((await params).slug);
}

export default function ArticlePreviewPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <ArticleView params={params} preview />
    </Suspense>
  );
}
