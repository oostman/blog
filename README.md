# My Blog

A GitHub Pages blog built with [AstroPaper](https://github.com/satnaing/astro-paper).
The theme is included under its MIT license.

## Local development

Use Node.js 22.23.4 or newer.

```bash
npm ci
npm run dev
```

Open the address printed by Astro. Run `npm run build` to check and build the
site, and `npm run preview` to preview the production output.

## Content

- Write posts in `src/content/posts/`. See `hello-world.md` for the required
  frontmatter.
- Edit the homepage introduction in `src/pages/index.astro`.
- Edit the About page in `src/content/pages/about.md`.
- Set the title, author, description and theme options in `astro-paper.config.ts`.

## GitHub Pages

Set the repository's Pages source to GitHub Actions. Push to `main` to run
the included deployment workflow. The site URL and base path are derived from
the GitHub repository during the build. For a custom domain, set `site.url`
in `astro-paper.config.ts` to the domain's full URL.
