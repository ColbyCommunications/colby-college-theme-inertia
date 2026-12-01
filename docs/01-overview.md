# Theme overview

[Documentation home](README.md) · [Source index](15-file-index.md)

The Colby College Inertia theme is a WordPress theme for public institutional sites. Editors build pages in Gutenberg using Advanced Custom Fields (ACF). WordPress resolves URLs, handles publishing and stores content. Inertia sends the selected page name and data to Vue, which renders the site in the browser.

| Audience | Main workflow | Where to start |
|---|---|---|
| Content editor | Add ACF blocks, preview and publish | [`inc/block-validation.php`](files/inc/block-validation.php.md) |
| Frontend developer | Map block data to Vue props and build interactive components | [`resources/js/components/ComponentRouter/ComponentRouter.vue`](files/resources/js/components/ComponentRouter/ComponentRouter.vue.md) |
| WordPress developer | Register blocks, query content and prepare props | [`functions.php`](files/functions.php.md), [`page.php`](files/page.php.md) |
| Site operator | Configure menus, feeds, authentication and compiled assets | [Operations](11-operations.md) |

The theme also provides searchable navigation, a People directory, course and department tables, media, and plugin embeds. Its integration points include Colby news and event feeds, WordPress plugin APIs, and a SAML-backed profile editing form. Live data, plugin configuration, and hosting configuration require verification outside this snapshot.
