# get_remote_data.php

**Source** · `resources/js/components/ArticleGrid/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 542 source lines

Enriches ArticleGrid block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalize_image` | `$image, $image_orientation` | `?array` | 3 |
| `colby_block_article_grid_is_truthy` | `$value` | `bool` | 33 |
| `colby_block_article_grid_strip_html_preserve_emphasis` | `string $html` | `string` | 40 |
| `colby_block_article_grid_truncate` | `string $text, int $length = 120` | `string` | 48 |
| `colby_block_article_grid_format_date` | `string $date_string` | `string` | 65 |
| `colby_block_article_grid_get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 78 |
| `colby_block_article_grid_matches_external_filter` | `array $item, string $external_media_api, string $api_source = ''` | `bool` | 116 |
| `colby_block_article_grid_fetch_external_items` | `array $data` | `array` | 172 |
| `colby_block_article_grid_build_internal_summary` | `int $post_id` | `string` | 214 |
| `colby_block_article_grid_fetch_internal_items` | `array $data` | `array` | 250 |
| `colby_block_article_grid_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 344 |

## Data written by the provider

`items` · `accordion_style` · `initial_items` · `initial_visible_count` · `hydrated_from_server` · `should_client_refresh`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
