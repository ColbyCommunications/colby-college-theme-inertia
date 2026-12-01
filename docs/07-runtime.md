# Runtime and integrations

[Documentation home](README.md) · [Source index](15-file-index.md)

## WordPress and editor

`functions.php` scans `resources/js/components/*/acf` for `block.json` and `fields.php`. It registers the public `people` post type and the hierarchical `page-categories` taxonomy. The active block validation module discovers block-local rules and hooks ACF validation. Editor code also applies a WYSIWYG paste policy. The older block validation file remains in the archive. [`functions.php`](files/functions.php.md), [`inc/block-validation.php`](files/inc/block-validation.php.md), [`inc/block-validation-old.php`](files/inc/block-validation-old.php.md), [`resources/js/admin/acf-wysiwyg-paste-policy.js`](files/resources/js/admin/acf-wysiwyg-paste-policy.js.md)

## Sources of rendered data

| Source | Flow |
|---|---|
| News | Carousel selects a feed, reads or stores a transient, normalizes faculty accomplishment records, and passes `initial_items` to Vue |
| Article lists | ArticleGrid, ArticleSection and ContextArticleGrid helpers shape data for cards and sections |
| Home section | HomeSection enriches nested news and events data |
| Tables | Table's PHP helper prepares course, catalogue, major/minor, department and office datasets. Vue handles interaction including filtering and pagination |
| Event filtering | EndpointFilter makes Axios requests from the browser |
| Search | Search and its child widgets use Algolia for results and suggestions |

Evidence · [`resources/js/components/Carousel/acf/get_remote_data.php`](files/resources/js/components/Carousel/acf/get_remote_data.php.md), [`resources/js/components/ArticleGrid/acf/get_remote_data.php`](files/resources/js/components/ArticleGrid/acf/get_remote_data.php.md), [`resources/js/components/ArticleSection/acf/get_remote_data.php`](files/resources/js/components/ArticleSection/acf/get_remote_data.php.md), [`resources/js/components/ContextArticleGrid/acf/get_remote_data.php`](files/resources/js/components/ContextArticleGrid/acf/get_remote_data.php.md), [`resources/js/components/HomeSection/acf/get_remote_data.php`](files/resources/js/components/HomeSection/acf/get_remote_data.php.md), [`resources/js/components/Table/acf/get_remote_data.php`](files/resources/js/components/Table/acf/get_remote_data.php.md), [`resources/js/components/Table/Table.vue`](files/resources/js/components/Table/Table.vue.md), [`resources/js/components/EndpointFilter/EndpointFilter.vue`](files/resources/js/components/EndpointFilter/EndpointFilter.vue.md), [`resources/js/components/Search/Search.vue`](files/resources/js/components/Search/Search.vue.md)

The template resolves helpers by converting the block slug into a component folder and a callable named `colby_block_<slug_with_underscores>_get_remote_data`. Helpers return the updated ACF data array. For Carousel, the news cache lasts 300 seconds, fetch timeout is five seconds, and failed HTTP or invalid responses yield an empty list. Its API enrichment sets `should_client_refresh` false. [`page.php`](files/page.php.md), [`resources/js/components/Carousel/acf/get_remote_data.php`](files/resources/js/components/Carousel/acf/get_remote_data.php.md)

## Directory and embeds

The daily directory callback reads two JSON files under `WP_CONTENT_DIR/directory_data`, reconciles published people against employee IDs, and updates records and media. The profile form uses SimpleSAMLphp's `default-sp`, maps the authenticated identity to a People post, populates Gravity Forms fields and applies updates on form 12 submission. These flows share WordPress person records, so verify which fields sync and which are protected by local overrides. [`directory_sync.php`](files/directory_sync.php.md), [`directory_form_auth.php`](files/directory_form_auth.php.md), [`single.php`](files/single.php.md)

Gravity Forms and TablePress have isolated same-origin iframe documents triggered via query parameters. The host Vue components receive resize messages and validate origin and iframe source. These requests bypass regular assets to let the plugins load their own content and scripts. Validate plugin permissions, conditional rendering and the embed lifecycle on an integrated site. [`functions.php`](files/functions.php.md), [`inc/iframe-embeds/tablepress.php`](files/inc/iframe-embeds/tablepress.php.md), [`resources/js/components/GravityForm/GravityForm.vue`](files/resources/js/components/GravityForm/GravityForm.vue.md), [`resources/js/components/TablePress/TablePress.vue`](files/resources/js/components/TablePress/TablePress.vue.md)
