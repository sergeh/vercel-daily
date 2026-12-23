"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import type { Category } from "@/lib/types";

const DEBOUNCE_MS = 300;
const MIN_CHARS = 3;

export function SearchForm({
  query,
  category,
  categories,
  children,
}: {
  query: string;
  category: string;
  categories: Category[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [text, setText] = useState(query);
  const [requested, setRequested] = useState({ query, category });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The URL changed without this form, such as the back button: follow it.
  if (
    !isPending &&
    (query !== requested.query || category !== requested.category)
  ) {
    setRequested({ query, category });
    setText(query);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function search(
    nextText: string,
    nextCategory: string,
    method: "push" | "replace" = "replace",
  ) {
    clearTimeout(timer.current);
    const next = { query: nextText.trim(), category: nextCategory };
    const params = new URLSearchParams();
    if (next.query) params.set("q", next.query);
    if (next.category) params.set("category", next.category);

    setRequested(next);
    startTransition(() =>
      router[method](params.size ? `/search?${params}` : "/search", {
        scroll: false,
      }),
    );
  }

  function handleTextChange(value: string) {
    setText(value);
    clearTimeout(timer.current);
    const { length } = value.trim();
    if (length === 0) {
      search("", requested.category);
    } else if (length >= MIN_CHARS) {
      timer.current = setTimeout(
        () => search(value, requested.category),
        DEBOUNCE_MS,
      );
    }
  }

  return (
    <>
      <form
        action="/search"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          search(text, requested.category, "push");
        }}
        className="mb-8 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="search"
          name="q"
          aria-label="Search articles"
          placeholder="Search articles…"
          maxLength={100}
          value={text}
          onChange={(event) => handleTextChange(event.target.value)}
          className="h-11 min-w-0 rounded-md border border-neutral-400 px-4 sm:flex-1"
        />
        <select
          name="category"
          aria-label="Category"
          value={requested.category}
          onChange={(event) => {
            const activeQuery =
              text.trim().length >= MIN_CHARS ? text : requested.query;
            search(activeQuery, event.target.value);
          }}
          className="inline-flex h-11 items-center rounded-md border border-neutral-400 bg-white px-3 py-2"
        >
          <option value="">All categories</option>
          {categories.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </select>
        <button className="button-primary h-11 min-w-28">
          {isPending ? "Searching…" : "Search"}
        </button>
      </form>
      <div
        aria-busy={isPending}
        className={`transition-opacity ${isPending ? "opacity-50" : ""}`}
      >
        {children}
      </div>
    </>
  );
}
