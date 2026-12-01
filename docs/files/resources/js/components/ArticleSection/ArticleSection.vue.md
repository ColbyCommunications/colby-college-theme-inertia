# ArticleSection.vue

**Source** · `resources/js/components/ArticleSection/ArticleSection.vue`  
**Category** · Vue component  
**Size** · 126 source lines

Layout dedicated to article display. Features several variants including a carousel.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalizeImage` | `image` | Implicit | 80 |
| `normalizeItem` | `item` | Implicit | 95 |
| `normalizeItems` | `items = []` | Implicit | 109 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `perView` | Number | 2 |  |
| `gap` | Number | 20 |  |
| `render_api` | [Boolean, Number, String] | false |  |
| `api` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `subheading` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `carousel` | Boolean | false |  |
| `gridProps` | Object | See declaration |  |
| `display_posts_method` | String | See declaration |  |
| `items` | Array | See declaration |  |
| `initial_items` | Array | See declaration |  |
| `hydrated_from_server` | Boolean | false |  |
| `should_client_refresh` | Boolean | false |  |

## Reactive state

`normalizedItems` (computed) · `normalizedInitialItems` (computed)

## Related source

- [`resources/js/components/ArrowControls/ArrowControls.vue`](../ArrowControls/ArrowControls.vue.md)
- [`resources/js/components/ArticleGrid/ArticleGrid.vue`](../ArticleGrid/ArticleGrid.vue.md)
- [`resources/js/components/ArticleSection/acf/block.json`](acf/block.json.md)
- [`resources/js/components/ArticleSection/acf/get_remote_data.php`](acf/get_remote_data.php.md)
- [`resources/js/components/Carousel/Carousel.vue`](../Carousel/Carousel.vue.md)
- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
