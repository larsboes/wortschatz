# Wortschatz

**[Open the site](https://larsboes.github.io/wortschatz/)**

A phrasebook with practice mode. It collects words, phrases and dialects, with German as the target language.
It is a static SvelteKit site, built with Bun. The site is in German.

Decks: Spanish, Austrian German, Bavarian, Kölsch, German idioms and a first Norwegian entry. Some entries are vulgar and carry the tag `vulgar`.

## Edit the decks

Each language is one file in [`content/wortschatz/`](content/wortschatz/), for example [`es.yaml`](content/wortschatz/es.yaml). The comment at the top of `es.yaml` lists the fields.

- **Add or fix an entry:** edit the YAML file and open a pull request. Corrections from native speakers are very welcome.
- **Add a language:** copy `es.yaml` to `<code>.yaml`, set `language` and `flag`, and replace the entries. The site finds the file by itself.
- **Validate:** run `bun run check:data`. The build also fails on an invalid entry.

Practice progress stays in the browser's local storage, under `wortschatz:<code>`.

## Develop

```sh
bun install
bun run dev          # http://localhost:5173/wortschatz
bun run test         # deck parser and search
bun run check        # types
bun run build        # static site in build/
bun run preview      # serves build/
```

The base path is `/wortschatz`, set in [`vite.config.ts`](vite.config.ts), because GitHub Pages serves a project below its repository name.

## Publish

Every push to `main` publishes the site when the checks pass. The [workflow](.github/workflows/check.yml) also checks each pull request.

## Licence

[MIT](LICENSE), for the code and the decks.
