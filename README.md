# Mrunal Puram — portfolio

Run commands from this directory using the Node version in `.nvmrc` and npm.

- `npm ci --ignore-scripts` installs locked dependencies.
- `npm run dev -- --host 127.0.0.1` starts a loopback-only preview.
- `npm run build` renders static pages into `dist/`.
- `npm run check` builds the site and checks links, fragments, legacy redirects, indexing, the sitemap and common accidental disclosures.
- `npm run preview -- --host 127.0.0.1` previews the production build.

## Editing

Profile text and social links live in `src/profile.ts`. Write projects and experience as Markdown in `src/content/`. Schemas are in `src/content.config.ts`.

Project filenames set the internal ID. Use the lowercase course or event name when applicable, such as `eecs149.md` or `calhacks6.md`. The `title` field controls the displayed name. The unique `urlSlug` field determines the public URL, so `eecs149.md` can keep `/projects/romikart/`. Keep that field stable when renaming a file.

For featured entries, add a matching visual in `src/components/Artwork.astro` using the internal ID. Order numbers control featured and next-project ordering. The project index sorts by year.

Only include material suitable for public source control. Keep drafts containing sensitive data and original documents outside this repository. Preserve the attribution in `public/gamma-ai-license.txt` with the two figures.

## Legacy URLs

The static pages for `/cv/` and `/resume/` take visitors to Experience. Both `/about/` and `/about.html` lead to About. The former portfolio and HTML sitemap lead to the project index. These use an immediate HTML refresh with a plain link as a fallback. Unknown pages use `404.html`. The XML sitemap includes only the homepage, project index and project pages.

## GitHub Pages

The workflow assumes this directory is the repository root. Pull requests into `master` and pushes to `master` run the build checks. Only a manual run of the **Portfolio** workflow on `master` can publish the checked `dist/` artifact to the `github-pages` environment. Set the Pages publishing source to GitHub Actions before switching from the legacy site.

After deployment, check the homepage, project index, legacy redirects, sitemap and a missing URL. For a subsequent rollback, restore the last known good source in a reviewed change and run the same workflow after validation.
