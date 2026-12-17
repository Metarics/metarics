# Metarics

The website for [Metarics](https://metarics.nandanvarma.com), a college club — built to handle posts and updates written in Markdown/MDX, with a fast, content-heavy static frontend.

## Features

- Blog posts authored in Markdown/MDX with frontmatter (title, description, tags, author, category), rendered through Astro content collections
- Client-side full-text search over posts via [Lunr](https://lunrjs.com), with a search index built at `postbuild`
- Firebase-backed auth (sign in / register / sign out) and per-post view counts, tracked through API routes
- RSS feed and sitemap generation
- Lightweight and fast — Astro ships almost no JavaScript by default

## Getting started

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

Set the public Firebase client configuration before building: `PUBLIC_FIREBASE_API_KEY`, `PUBLIC_FIREBASE_AUTH_DOMAIN`, `PUBLIC_FIREBASE_PROJECT_ID`, `PUBLIC_FIREBASE_STORAGE_BUCKET`, `PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, and `PUBLIC_FIREBASE_APP_ID`.

## Deploying

The site is deployed as the `metarics` Cloudflare Worker at **https://metarics.nandanvarma.com**. Every page is prerendered except the auth API routes and the sign-in/dashboard pages, which verify Firebase ID tokens server-side with `jose` against Google's public JWKS. No server secrets are needed — only the public `PUBLIC_FIREBASE_*` build-time variables.

```bash
yarn build
yarn deploy   # cf deploy
```

## Built with

- [Astro](https://astro.build) — content collections, MDX, Markdoc
- [Svelte](https://svelte.dev) + [React](https://react.dev) — interactive components
- [Firebase](https://firebase.google.com) — client auth with server-side ID token verification
- [Lunr](https://lunrjs.com) — client-side search index
- [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Cloudflare Workers](https://workers.cloudflare.com)

## What I learnt

- How Astro's content collections and static generation work
- Why content-heavy sites benefit from shipping minimal JavaScript
- Working with Markdown as a data format rather than just a rendering target
