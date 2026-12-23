export type Category = { slug: string; name: string };

export type ContentBlock =
  | { type: "paragraph" | "blockquote"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "unordered-list" | "ordered-list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  category: string;
  author: { name: string };
  image: string;
  publishedAt: string;
  featured: boolean;
};

export type ArticleSummary = Omit<Article, "content">;

export type BreakingNews = { headline: string; articleId: string };

export type Subscription = { token: string; status: "active" | "inactive" };
