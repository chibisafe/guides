# Chibisafe guides

This repository builds [chibisafe.app](https://chibisafe.app). The application source lives in [chibisafe/chibisafe](https://github.com/chibisafe/chibisafe).

## Work on the guides

Use Node 24 and npm.

```sh
npm ci
npm start
```

V7 content lives in `docs/` and its sidebar in `sidebars.ts`. The v6 snapshot lives in `versioned_docs/version-6/`. Use relative Markdown links inside a version and explicit URLs for links between versions.

Use fictional hosts and environment variable references in examples. Keep instance data, real share links, and credentials out of the source. Use the running application's OpenAPI reference for generated HTTP schemas.

```sh
npm run typecheck
npm run build
```

The production build checks links and generates search indexes and redirects. Pull requests run the build, and GitHub Pages deploys from `main`.
