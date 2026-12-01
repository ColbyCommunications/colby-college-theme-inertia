# Deployment and CI

[Documentation home](README.md) · [Source index](15-file-index.md)

The supplied GitHub Actions workflow builds Storybook on pushes across branches and on manual dispatch. It uses Node 20 and `npm ci`, converts unsupported branch-name characters to dashes, sets `STORYBOOK_BASE` to the repo and sanitized branch path, then publishes to that folder on `gh-pages` with `clean: false`. Concurrency cancels superseded work for the same branch. Distinct branches can map to the same sanitized folder. The workflow grants repository contents write permission for publishing. [`.github/workflows/storybook.yml`](files/.github/workflows/storybook.yml.md), [`.storybook/main.js`](files/.storybook/main.js.md)

The theme deploy depends on a working WordPress installation, active plugin configuration, and a consistent set of Vite assets and manifest. **Not present** · production deployment automation, hosting configuration, release gates, and rollback procedures. Storybook publishing covers the component library. **Requires verification** · configured GitHub Pages source, real publish URL, production asset placement and cache behavior.
