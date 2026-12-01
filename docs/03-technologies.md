# Technology inventory

[Documentation home](README.md) · [Source index](15-file-index.md)

| Technology | Role | Evidence |
|---|---|---|
| WordPress and PHP | Routing, publishing, hooks, options, queries, authentication integration | [`functions.php`](files/functions.php.md) |
| ACF and Gutenberg | Block metadata, editor previews, field validation and formatting | [`inc/block-validation.php`](files/inc/block-validation.php.md) |
| BoxyBird Inertia ^0.5.6 and Inertia Vue ^1.0.0 | PHP payload generation and Vue page navigation | [`composer.json`](files/composer.json.md), [`package.json`](files/package.json.md) |
| Vue ^3.4.0 and Vite ^7.0.0 | UI rendering, SFC compilation and code splitting | [`resources/js/app.js`](files/resources/js/app.js.md), [`vite.config.js`](files/vite.config.js.md) |
| Tailwind ^4.1.13 and PostCSS | Theme CSS pipeline | [`postcss.config.js`](files/postcss.config.js.md), [`resources/css/app.css`](files/resources/css/app.css.md) |
| Glide 3.6.0 and GSAP ^3.13.0 | Carousel interaction and animation | [`resources/js/components/Carousel/Carousel.vue`](files/resources/js/components/Carousel/Carousel.vue.md), [`resources/js/components/TextGroup/TextGroup.vue`](files/resources/js/components/TextGroup/TextGroup.vue.md) |
| HLS.js and EmbedPDF | Video streaming and PDF display | [`resources/js/components/Video/Video.vue`](files/resources/js/components/Video/Video.vue.md), [`resources/js/components/PdfEmbed/PdfEmbed.vue`](files/resources/js/components/PdfEmbed/PdfEmbed.vue.md) |
| Fuse.js and Algolia | Local filtering and hosted search | [`resources/js/components/Table/Table.vue`](files/resources/js/components/Table/Table.vue.md), [`resources/js/components/Search/Search.vue`](files/resources/js/components/Search/Search.vue.md) |
| SimpleSAMLphp, Gravity Forms and TablePress | Directory sign-in, form submission, and plugin-owned embeds | [`directory_form_auth.php`](files/directory_form_auth.php.md), [`inc/iframe-embeds/tablepress.php`](files/inc/iframe-embeds/tablepress.php.md) |
| Storybook ^10.2.0, Vitest ^4.0.18 and Playwright ^1.58.0 | Component fixtures, interaction tests and browser execution | [`vitest.config.js`](files/vitest.config.js.md), [`.storybook/main.js`](files/.storybook/main.js.md) |

Versions above are manifest constraints. The lockfiles record the resolved trees. WordPress owns database access through its post, metadata, taxonomy, options and transient APIs. The archive supplies the theme and bundled dependencies, so database server details require verification.
