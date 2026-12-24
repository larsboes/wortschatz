# Wortschatz

A phrasebook with practice mode. It collects words, phrases and dialects, with German as the target language.
It is a static SvelteKit site, built with Bun.

## Edit the decks

Each language is one file in [`content/wortschatz/`](content/wortschatz/), for example [`es.yaml`](content/wortschatz/es.yaml). The comment at the top of `es.yaml` lists the fields.

- **Add or fix an entry:** edit the YAML file.
- **Add a language:** copy `es.yaml` to `<code>.yaml`, set `language` and `flag`, and replace the entries. The site finds the file by itself.
- **Validate:** run `bun run check:data`. The build also fails on an invalid entry.

Practice progress stays in the browser's local storage, under `wortschatz:<code>`.

## Develop

```sh
bun install
bun run dev          # http://localhost:5173/wortschatz
bun run check        # types
bun run build        # static site in build/
bun run preview      # serves build/
```

The base path is `/wortschatz`, set in [`vite.config.ts`](vite.config.ts). The decks therefore keep the addresses they had inside
[larsboes.github.io](https://github.com/larsboes/larsboes.github.io), and saved practice progress stays valid on that domain.

## Publish

Nothing publishes this site. The [workflow](.github/workflows/check.yml) only checks it. A GitHub Pages site is public even when its repository is private.
