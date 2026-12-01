# get_remote_data.php

**Source** · `resources/js/components/ArticleSection/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 251 source lines

Enriches ArticleSection block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_article_section_is_truthy` | `$value` | `bool` | 4 |
| `colby_block_article_section_get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 11 |
| `colby_block_article_section_strip_html_preserve_emphasis` | `string $html` | `string` | 49 |
| `colby_block_article_section_truncate` | `string $text, int $length = 120` | `string` | 57 |
| `colby_block_article_section_get_endpoint` | `array $data` | `?string` | 74 |
| `colby_block_article_section_normalize_academic_items` | `array $items` | `array` | 90 |
| `colby_block_article_section_normalize_faculty_items` | `array $items` | `array` | 124 |
| `colby_block_article_section_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 158 |

## Data written by the provider

`render_api` · `items` · `initial_items` · `hydrated_from_server` · `should_client_refresh`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
