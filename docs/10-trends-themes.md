# Architecture patterns and tradeoffs

[Documentation home](README.md) · [Source index](15-file-index.md)

| Pattern | What it enables | Tradeoff |
|---|---|---|
| Colocated Vue, ACF and stories | One component folder can hold the editor contract, rendering and test fixtures | Registration and router mapping still need to agree |
| Server-side data preparation | Initial props contain normalized news and table data | Slow or unavailable upstream feeds can affect PHP response time, especially on cache misses |
| Viewport-driven imports | Large blocks can wait until near the viewport | Placeholders and scroll behavior need testing. Eager page imports can still pull shared dependencies early |
| Template-specific preparation | Sidebar pages can tailor hero, people and navigation data | Duplicate preparation across controllers makes field behavior easier to drift |
| Plugin iframe isolation | Plugins control markup and assets inside their own documents | Focus, height messaging and navigation cross document boundaries |
| Two caching layers | Transients help site props and feed data, while Cloudflare handles delivery | Cache invalidation must account for WordPress, Inertia variants and external purge responses |

Evidence · [`functions.php`](files/functions.php.md), [`page.php`](files/page.php.md), [`page_with-sidebar.php`](files/page_with-sidebar.php.md), [`resources/js/components/ComponentRouter/ComponentRouter.vue`](files/resources/js/components/ComponentRouter/ComponentRouter.vue.md), [`resources/js/components/Table/acf/get_remote_data.php`](files/resources/js/components/Table/acf/get_remote_data.php.md), [`inc/iframe-embeds/tablepress.php`](files/inc/iframe-embeds/tablepress.php.md)

These are patterns observed in the snapshot. A dated change history is **Not present**.
