# Suhas Hoysala

A personal site for writing, software, and experiments. Built with Next.js, MDX,
and Tailwind CSS.

## Run locally

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to
`.env.local` if you want to use the database-backed guestbook or authentication.
The site and blog content can be developed without adding environment variables.

## Add a blog or post

Each first-level folder inside `content/` is a blog. Add an MDX file inside it
for each post:

```text
content/
  field-notes/
    first-post.mdx
  software/
    another-post.mdx
```

Every post needs frontmatter with a title, publication date, and short summary:

```mdx
---
title: "A first post"
publishedAt: "2026-12-12"
summary: "A short introduction to this post."
blogTitle: "Field Notes"
blogDescription: "Observations and ideas from day to day."
---

Write the post here using Markdown and MDX.
```

`blogTitle` and `blogDescription` are optional; without them, the blog name is
generated from its folder name. Add more posts to that folder, or create another
folder to start a new blog. Post filenames become their URL slugs at
`/blog/{filename}`; keep filenames unique across all blog folders. Blogs are
listed at `/blog`, with each collection at `/blogs/{folder-name}`.

Existing MDX features, including custom components, remain available in posts.
The production build no longer runs a setup script that deletes content.

## Optional guestbook configuration

The guestbook and admin page require the corresponding database and GitHub OAuth
settings in `.env.local`. Set `SITE_OWNER_EMAIL` to the GitHub account email
allowed to administer the guestbook. To enable guestbook email notifications,
also set `GUESTBOOK_FROM_EMAIL` to a sender address verified with Resend and
provide `RESEND_SECRET`.
