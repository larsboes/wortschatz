# larsboes.github.io

Personal site, served at <https://larsboes.github.io>. SvelteKit with `adapter-static`, built with Bun, deployed by GitHub Actions on every push to `main`.

## Wortschatz

Phrases and words I am learning, always with German as the target language. Each language is one file in [`content/wortschatz/`](content/wortschatz/), e.g. [`es.yaml`](content/wortschatz/es.yaml). The field list is at the top of each file.

- **Add or fix an entry:** edit the YAML file and open a pull request. Corrections from native speakers are very welcome.
- **Add a language:** copy `es.yaml` to `<code>.yaml` (`it.yaml`, `fr.yaml` …), set `language` and `flag`, and replace the entries. The site picks it up automatically.
- **Validate:** `bun run check:data`. The build also fails on an invalid entry, so CI catches it on the pull request.

Practice progress (the "Üben" mode) stays in your browser's local storage. It is not part of the repository.

## Develop

```sh
bun install
bun run dev          # http://localhost:5173
bun run check        # types
bun run build        # static site in build/
bun run preview      # serves build/; restart it after each build, it keeps the old file list
```

## Where things are

- **Profile links** (header and footer): [`src/lib/links.ts`](src/lib/links.ts).
- **Projects:** [`src/lib/projects.ts`](src/lib/projects.ts). Use `live`, `fork` or `private` for the project status. The home page shows `featured` entries. The `reading` list links to other people's repositories.
- **3D Knowledge Graph (`/graph`):** [`src/lib/graph.ts`](src/lib/graph.ts) builds a deterministic 3D force-directed layout at build time unifying projects, notes, trips, Wortschatz decks, reading and topics, rendered in [`src/lib/components/KnowledgeGraph3D.svelte`](src/lib/components/KnowledgeGraph3D.svelte).
- **About, Now and work history:** [`src/lib/about.ts`](src/lib/about.ts). `now` also feeds the home page.
- **Notes and devlogs:** one Markdown file per note in [`content/notes/`](content/notes/), with `title`, `date`, `summary`, optional `tags` and `project` (a project slug) in the front matter. `draft: true` keeps a note out of the build. The Notes menu item appears once one note is published.
- **Trips:** [`src/lib/trips.ts`](src/lib/trips.ts). Give each trip a `month` (`"2026-10"`); the site sorts by it, draws the map route in that order and adds it to the Atom feed ([`src/routes/feed.xml/+server.ts`](src/routes/feed.xml/+server.ts)). Photos go in [`src/lib/assets/trips/`](src/lib/assets/trips/); a trip names each one by file name. The build makes AVIF, WebP and JPEG versions, and fails if a named photo is missing.
- **Page title, description and link preview:** [`src/lib/PageMeta.svelte`](src/lib/PageMeta.svelte), one per page. The sitemap is [`src/routes/sitemap.xml/+server.ts`](src/routes/sitemap.xml/+server.ts).
- **Search & command palette (⌘K):** [`src/lib/components/Search.svelte`](src/lib/components/Search.svelte). It loads the index from [`src/routes/search.json/+server.ts`](src/routes/search.json/+server.ts) (pages, projects, notes, trips and every Wortschatz entry) and includes quick actions (theme toggle, random phrase/trip, copy RSS URL).
- **Page transitions:** `onNavigate` in [`src/routes/+layout.svelte`](src/routes/+layout.svelte). A trip's cover photo morphs between the lists and the trip page (`tripCoverName` in `src/lib/trips.ts`).
- **Colours:** [`src/app.css`](src/app.css). The site follows the system light or dark mode; the header button overrides it ([`src/lib/theme.ts`](src/lib/theme.ts)).
