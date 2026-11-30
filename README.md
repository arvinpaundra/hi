# hi

My portfolio, at [hi.arvinpaundra.xyz](https://hi.arvinpaundra.xyz). Built with TypeScript,
[Effect UI](https://ui.effect.website) and Bun, prerendered to static HTML and served by Cloudflare Workers.

## Run

```sh
bun install
bun run dev
```

## Edit the content

Everything on the pages comes from three files:

| File | Content |
|---|---|
| `src/data/profile.json` | Bio, toolbox, songs, links |
| `src/data/work.json` | Companies |
| `src/data/projects.json` | Projects |

## Deploy

```sh
bun run preview   # build, then serve it locally the way Cloudflare does
bun run deploy    # type check, build, deploy
```
