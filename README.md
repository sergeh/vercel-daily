# Vercel Daily

A fictional news site built with Next.js 16 for the Next.js Foundations certification.

## Run it

Copy `.env.example` to `.env.local` and set `NEWS_API_TOKEN` to the bypass token from the [news API docs](https://vercel-daily-news-api.vercel.app/api/docs). Then:

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test a production build locally, run `npm run build && npm start` and use Chrome, because Safari rejects the secure subscription cookie over plain HTTP. The build calls the API, so set `NEWS_API_TOKEN` on Vercel too.

## Data

`lib/data.ts` is the only file that calls the news API. It drops article text from lists, because the API includes the full text there.

## Design decisions

- **Caching:** data that is the same for everyone uses `use cache` with a lifetime set beside it. Breaking news and trending articles are never cached, so they stream in behind Suspense.
- **Paywall & `proxy.ts`:** `proxy.ts` performs a fast optimistic cookie check on `/articles/:slug` and rewrites unsubscribed `GET` requests to `/articles/:slug/preview` so anonymous readers get a cached teaser and paywall immediately. As defense in depth, `RestOfArticle` in `components/article-view.tsx` verifies the token against the API on the server before rendering paid text.
- **Subscription:** two Server Actions create/activate and cancel a subscription in the API and store its token in an `httpOnly` session cookie. `getSubscription()` caches the verified status per token with `use cache` (`cacheTag`) and Server Actions call `updateTag()` for immediate read-your-own-writes without paying API latency on every navigation. The header and paywall controls use `useActionState` to show pending and error states until the API confirms the change.
- **Search:** the URL holds the query and category, and the server does the filtering. The client form only debounces typing and updates the URL.
