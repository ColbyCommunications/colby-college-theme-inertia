# get_remote_data.php

**Source** · `resources/js/components/ContextArticleGrid/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 166 source lines

Enriches ContextArticleGrid block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_context_article_grid_is_truthy` | `$value` | `bool` | 4 |
| `colby_block_context_article_grid_get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 11 |
| `colby_block_context_article_grid_get_endpoint` | `array $data` | `string` | 50 |
| `colby_block_context_article_grid_decode` | `?string $value` | `string` | 75 |
| `colby_block_context_article_grid_normalize_items` | `array $items, array $data` | `array` | 82 |
| `colby_block_context_article_grid_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 118 |

## Data written by the provider

`initial_items` · `hydrated_from_server` · `should_client_refresh`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
- [`resources/js/components/ArticleGrid/acf/get_remote_data.php`](../../ArticleGrid/acf/get_remote_data.php.md)
