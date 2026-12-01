# ContextArticleGrid.vue

**Source** · `resources/js/components/ContextArticleGrid/ContextArticleGrid.vue`  
**Category** · Vue component  
**Size** · 67 source lines

Article Grid accompanied by context, with the ability to pull posts directly.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `subheading` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `api` | String | See declaration |  |
| `per_page` | [Number, String] | 6 |  |
| `render_api` | Boolean | false |  |
| `display_posts_method` | String | See declaration |  |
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

`articleGridProps` (computed)

## Related source

- [`resources/js/components/ArticleGrid/ArticleGrid.vue`](../ArticleGrid/ArticleGrid.vue.md)
- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/ContextArticleGrid/acf/block.json`](acf/block.json.md)
- [`resources/js/components/ContextArticleGrid/acf/get_remote_data.php`](acf/get_remote_data.php.md)
