# Script and automation catalog

[Documentation home](README.md) · [Source index](15-file-index.md)

| Command or hook | Context | Output or side effects |
|---|---|---|
| `npm run dev` | Theme directory plus site proxy | Serves dev modules and HMR |
| `npm run build` | Theme directory | Writes production bundle and manifest in `dist` |
| `npm run preview` | Theme directory after build | Starts Vite preview server |
| `npm run storybook` | Theme directory | Starts the component workbench on 6006 |
| `npm run build-storybook` | Theme directory or CI | Builds `storybook-static` and touches `.nojekyll` |
| `npm run test:storybook` | Theme directory with Playwright Chromium | Executes the Vitest Storybook project |
| GitHub Actions Storybook workflow | Push or dispatch | Publishes static branch preview to `gh-pages` |
| `directory_sync` | Daily WordPress cron | Reconciles People posts and media against local feeds |
| `gform_after_submission_12` | WordPress Gravity Forms | Writes authenticated profile updates |
| `_purgeCF()` | WordPress save-related hooks | Sends Cloudflare purge request for the site's host |

Evidence · [`package.json`](files/package.json.md), [`.github/workflows/storybook.yml`](files/.github/workflows/storybook.yml.md), [`vitest.config.js`](files/vitest.config.js.md), [`directory_sync.php`](files/directory_sync.php.md), [`directory_form_auth.php`](files/directory_form_auth.php.md), [`functions.php`](files/functions.php.md)
