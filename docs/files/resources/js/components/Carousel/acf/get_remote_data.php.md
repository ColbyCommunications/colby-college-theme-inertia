# get_remote_data.php

**Source** · `resources/js/components/Carousel/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 158 source lines

Enriches Carousel block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Behavior

### Data and errors

`get_carousel_api_url` maps a selected API label to a fixed feed. `get_cached_remote_json` reads a transient or fetches JSON with a five-second timeout. It returns an empty array on a transport error, non-success status or invalid shape and caches valid arrays for 300 seconds by default. Faculty results are adapted into title, summary and link fields. API output uses `initial_items` and disables client refresh.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_carousel_strip_html_preserve_emphasis` | `string $html` | `string` | 4 |
| `colby_block_carousel_truncate` | `string $text, int $length = 120` | `string` | 12 |
| `should_server_hydrate_carousel` | `array $data, int $index` | `bool` | 28 |
| `get_carousel_api_url` | `array $data` | `?string` | 39 |
| `get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 52 |
| `normalize_faculty_carousel_items` | `array $items` | `array` | 87 |
| `enrich_remote_data` | `array $data, int $index` | `array` | 114 |
| `colby_block_carousel_get_remote_data` | `array $block_data, int $index, array $block = []` | `array` | 153 |

## Data written by the provider

`initial_items` · `hydrated_from_server` · `should_client_refresh`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
