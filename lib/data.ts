import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type {
  Article,
  ArticleSummary,
  BreakingNews,
  Category,
  Subscription,
} from "./types";

const API_URL = "https://vercel-daily-news-api.vercel.app/api";
const RECENT_COUNT = 6;
const SEARCH_LIMIT = 5;

// Returns null when the API answers 404.
async function api<T>(path: string, init?: RequestInit): Promise<T | null> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      ...init?.headers,
      "x-vercel-protection-bypass": process.env.NEWS_API_TOKEN ?? "",
    },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`News API: ${response.status} on ${path}`);
  return (await response.json()).data;
}

// The API sends full text in lists, so drop it before it can reach a page.
async function getArticles(path: string): Promise<ArticleSummary[]> {
  const articles = (await api<Article[]>(path)) ?? [];
  return articles.map(
    ({ id, slug, title, excerpt, category, author, image, publishedAt, featured }) => ({
      id,
      slug,
      title: title.trim(),
      excerpt,
      category,
      author,
      image,
      publishedAt,
      featured,
    }),
  );
}

export function getBreakingNews() {
  return api<BreakingNews>("/breaking-news");
}

export function getTrendingArticles(excludeId: string) {
  return getArticles(`/articles/trending?exclude=${excludeId}`);
}

export async function getFeaturedArticles() {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");
  return getArticles("/articles?featured=true");
}

export async function getArticle(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag("articles", `article-${slug}`);
  // "trending" is an API route, not an article.
  if (slug === "trending") return null;
  return api<Article>(`/articles/${encodeURIComponent(slug)}`);
}

export async function getCategories() {
  "use cache";
  cacheLife("days");
  return (await api<Category[]>("/categories")) ?? [];
}

export async function getRecentArticles() {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  return getArticles(`/articles?limit=${RECENT_COUNT}`);
}

export async function searchArticles(query: string, category: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  // The API rejects empty parameters.
  const params = new URLSearchParams({ limit: String(SEARCH_LIMIT) });
  if (query) params.set("search", query);
  if (category) params.set("category", category);
  return getArticles(`/articles?${params}`);
}

export async function getSubscription(token: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(`subscription-${token}`);
  return api<Subscription>("/subscription", {
    headers: { "x-subscription-token": token },
  });
}

export async function createSubscription() {
  const created = await api<Subscription>("/subscription/create", {
    method: "POST",
  });
  if (!created) throw new Error("News API: subscription was not created");
  return created.token;
}

export async function activateSubscription(token: string) {
  const activated = await api<Subscription>("/subscription", {
    method: "POST",
    headers: { "x-subscription-token": token },
  });
  if (!activated || activated.status !== "active") {
    throw new Error("News API: subscription was not activated");
  }
}

export function cancelSubscription(token: string) {
  return api<Subscription>("/subscription", {
    method: "DELETE",
    headers: { "x-subscription-token": token },
  });
}
