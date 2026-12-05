# Nyte Docs

The [Nyte documentation site](https://use-nyte.github.io/docs/) is built with Docusaurus and hosted on GitHub Pages. It publishes guides from `nyte`, `nyte-server`, `nyte-web`, and `nyte-ui`, TypeDoc references from Server and Web, and Storybooks from Web and UI.

## Develop locally

Check out the four source repositories alongside this one. Use the Node.js version in `.nvmrc` and each project's pinned pnpm version. Configure access to the `@use-nyte` scope on GitHub Packages, then run these commands from the docs checkout:

```bash
pnpm install --frozen-lockfile
pnpm --dir ../nyte-server install --frozen-lockfile
pnpm --dir ../nyte-server run docs:build
pnpm --dir ../nyte-web install --frozen-lockfile
pnpm --dir ../nyte-web run docs:build
pnpm --dir ../nyte-web run storybook:build
pnpm --dir ../nyte-ui install --frozen-lockfile
pnpm --dir ../nyte-ui --filter @use-nyte/ui-core run build
pnpm --dir ../nyte-ui run storybook:build
pnpm run docs:sync ..
pnpm start
```

The sync script defaults to `.sources`, which is where GitHub Actions checks out the source repositories. Run it again after editing a source guide or rebuilding a reference or Storybook.

Use a static server to preview the production build. Docusaurus's built-in `serve` command redirects Storybook's `iframe.html` requests.

```bash
pnpm build
preview_dir="$(mktemp -d)"
ln -s "$PWD/build" "$preview_dir/docs"
python3 -m http.server 3000 --bind 127.0.0.1 --directory "$preview_dir"
```

Open [http://127.0.0.1:3000/docs/](http://127.0.0.1:3000/docs/).

Edit guides in the source repository's `docs/` folder. Featured stories are listed in `src/data/storybooks.json`. If a featured story is renamed or removed, update its ID in the list so the sync can find it in Storybook's `index.json`.

## GitHub Pages

Pushes to `docs` main and `docs-main-updated` dispatches from the four source repos build and publish the site. Pull requests build for validation. Run **Deploy Documentation** manually from `main` to rebuild on demand.

The source workflows use the shared dispatch workflow from `use-nyte/.github` and the existing Nyte Automation GitHub App. Its installation needs Contents write access on `use-nyte/docs` to send `repository_dispatch`. Each source repository needs the existing App client ID and private key. The Pages repository uses the **GitHub Actions** publishing source and its token needs read access to the required `@use-nyte` packages.

For the initial rollout, publish the new shared workflow release (`v1.5.0`) first. Then land the source repository changes, including the Nyte and UI guides, before landing the Docs change.
