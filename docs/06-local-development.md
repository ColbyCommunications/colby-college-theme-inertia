# Local development

[Documentation home](README.md) · [Source index](15-file-index.md)

1. Place the theme in a working WordPress environment. Match the production directory name to the Vite base. Configure ACF and the plugin-backed features needed for the pages under test.
2. Install JS dependencies with `npm ci`. Use the included PHP autoloaders or provision the root Composer dependencies from `composer.lock` if needed.
3. Use `npm run dev` with the site's HTTPS `/vite` proxy. WordPress probes `http://node:5173/vite/@vite/client` with a 0.5-second timeout. Vite expects port 5173 and uses WSS at `colby.lndo.site` for hot reload. The proxy and local WordPress environment are **Not present**.
4. For a compiled local preview, run `npm run build` and make sure PHP falls back to the manifest. `npm run preview` launches Vite's preview server. A full theme preview needs WordPress to provide the HTML shell and props.
5. Run `npm run storybook` on port 6006 for component fixtures. Use `npm run test:storybook` with Playwright Chromium available. See [Testing](08-testing.md).

If the theme shell appears without Vue content, check the Vite probe, browser module URLs, manifest entry and asset responses. If an ACF block appears in the editor but renders blank on the site, check the registration, the stored block name, the router entry, and the Vue component props. [`functions.php`](files/functions.php.md), [`vite.config.js`](files/vite.config.js.md), [`resources/js/components/ComponentRouter/ComponentRouter.vue`](files/resources/js/components/ComponentRouter/ComponentRouter.vue.md)
