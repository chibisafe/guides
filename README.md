# Chibisafe guides

This repository builds [chibisafe.app](https://chibisafe.app). The application source lives in [chibisafe/chibisafe](https://github.com/chibisafe/chibisafe).

## Work on the guides

Use Node 24 and npm.

```sh
npm ci
npm start
```

V7 content lives in `docs/` and its sidebar in `sidebars.ts`. The v6 snapshot lives in `versioned_docs/version-6/`. Use relative Markdown links inside a version and explicit URLs for links between versions.

Use fictional hosts and environment variable references in examples. Keep instance data, real share links, and credentials out of the source.

## Update the API reference

After the latest chibisafe release has an `openapi.json` asset, go to **Actions → Refresh API reference → Run workflow** in this repository and keep the branch set to `main`. The run summary links to the refresh pull request. If GitHub prompts for approval to run the pull request checks, approve them from the pull request before merging.

To refresh from a specific release locally, pass the published tag.

```sh
npm run update:openapi -- v7.0.0
```

The refresh downloads the tagged release asset and updates the source label. Open a guides pull request with both changed files. For a development snapshot, export `/api/docs/json` from a local instance at the chosen commit, replace `static/api-reference/openapi.json`, and update the source block in `static/api-reference/index.html` with that commit.

## Check the build

```sh
npm run typecheck
npm run build
```

The production build checks links and generates search indexes and redirects. Pull requests run the build, and GitHub Pages deploys from `main`.
