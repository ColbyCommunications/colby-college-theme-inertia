# ArticleGrid.vue

**Source** · `resources/js/components/ArticleGrid/ArticleGrid.vue`  
**Category** · Vue component  
**Size** · 651 source lines

Layout dedicated to article display. Features several column layout styles and supports varying image sizes.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalizeImage` | `image` | Implicit | 456 |
| `normalizeItem` | `item` | Implicit | 471 |
| `normalizeItems` | `items = []` | Implicit | 485 |
| `destroyGlide` | None | Implicit | 574 |
| `buildGlide` | None | Implicit | 581 |
| `next` | None | Implicit | 608 |
| `prev` | None | Implicit | 612 |
| `initializeArticleGridCarousel` | None | Implicit | 616 |

## Imported packages

`@glidejs/glide` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `display_posts_method` | String | See declaration |  |
| `render_api` | Boolean | false |  |
| `api_source` | String | See declaration |  |
| `external_media_api` | String | See declaration |  |
| `range` | [Number, String] | 6 |  |
| `post_limit` | [Number, String] | See declaration |  |
| `image_orientation` | String | See declaration |  |
| `columns` | Number | 3 |  |
| `border` | [Boolean, Number, String] | false |  |
| `render_posts_category` | Number | 1 |  |
| `cta` | String | See declaration |  |
| `accordion_style` | String | See declaration |  |
| `items` | Array | See declaration |  |
| `carousel` | Boolean | false |  |
| `initial_items` | Array | See declaration |  |
| `initial_visible_count` | [Number, String] | 12 |  |
| `hydrated_from_server` | Boolean | false |  |
| `should_client_refresh` | Boolean | false |  |

## Reactive state

`expandedIndex` (ref) · `itemRefs` (reactive) · `contextRefs` (reactive) · `accordionWidth` (ref) · `currentColumns` (ref) · `gridContainer` (ref) · `visibleCount` (ref) · `gridColsClass` (computed) · `normalizedBorder` (computed) · `allItems` (computed) · `displayItems` (computed) · `isCarouselEnabled` (computed) · `carouselItems` (computed) · `showLoadMore` (computed) · `rootEl` (ref) · `glide` (ref)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, reactive watcher, HTML insertion, ARIA attributes.

## Related source

- [`resources/js/components/ArrowControls/ArrowControls.vue`](../ArrowControls/ArrowControls.vue.md)
- [`resources/js/components/Article/Article.vue`](../Article/Article.vue.md)
- [`resources/js/components/ArticleGrid/acf/block.json`](acf/block.json.md)
- [`resources/js/components/ArticleGrid/acf/get_remote_data.php`](acf/get_remote_data.php.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
- [`resources/js/components/TextGroup/TextGroup.vue`](../TextGroup/TextGroup.vue.md)
