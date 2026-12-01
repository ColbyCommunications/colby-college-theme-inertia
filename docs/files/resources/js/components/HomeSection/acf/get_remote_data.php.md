# get_remote_data.php

**Source** · `resources/js/components/HomeSection/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 316 source lines

Enriches HomeSection block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_home_section_is_truthy` | `$value` | `bool` | 4 |
| `colby_block_home_section_get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 11 |
| `colby_block_home_section_get_news_endpoint` | `array $data` | `string` | 50 |
| `colby_block_home_section_decode` | `?string $value` | `string` | 78 |
| `colby_block_home_section_normalize_news_items` | `array $items, array $data` | `array` | 85 |
| `colby_block_home_section_get_news_items` | `array $news` | `array` | 122 |
| `colby_block_home_section_get_image` | `int $post_id` | `?array` | 149 |
| `colby_block_home_section_normalize_event` | `WP_Post $post` | `array` | 173 |
| `colby_block_home_section_get_recent_events` | `int $limit = 3` | `array` | 219 |
| `colby_block_home_section_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 250 |

## Data written by the provider

`news` · `events`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
