# get_remote_data.php

**Source** · `resources/js/components/Table/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 718 source lines

Enriches Table block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Behavior

### Datasets

`colby_block_table_get_remote_data` prepares the selected dataset for Table. The course modes obtain remote data and map section/session information to course rows. Department and office modes query WordPress pages. Formatting helpers assemble descriptions, credit-hour strings, faculty display and academic requirement markers. The provider returns initial rows and metadata used to render headings and filters.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_table_is_truthy` | `$value` | `bool` | 4 |
| `colby_block_table_get_cached_remote_json` | `string $cache_key, string $url, int $ttl = 300` | `array` | 11 |
| `colby_block_table_number_to_string` | `int $i, bool $capitalize = false` | `string` | 49 |
| `colby_block_table_requirements` | `string $area, string $labsci, string $writing, string $div` | `string` | 63 |
| `colby_block_table_credit_hours` | `string $sec_crs_no, int $minhrs, int $maxhrs` | `string` | 106 |
| `colby_block_table_faculty` | `array $sections` | `string` | 145 |
| `colby_block_table_render_desc` | `array $item` | `string` | 165 |
| `colby_block_table_remove_tags` | `?string $str` | `string` | 201 |
| `colby_block_table_transform_dept` | `array $item` | `string` | 208 |
| `colby_block_table_map_session_types` | `string $sess_offered` | `array` | 263 |
| `colby_block_table_get_endpoint` | `array $data` | `?string` | 283 |
| `colby_block_table_group_v2_courses` | `array $payload` | `array` | 300 |
| `colby_block_table_session_types_from_sections` | `array $sections` | `array` | 365 |
| `colby_block_table_normalize_items` | `array $payload, array $data` | `array` | 399 |
| `colby_block_table_get_heading` | `array $data` | `string` | 501 |
| `colby_block_table_get_headings` | `array $data` | `array` | 521 |
| `colby_block_table_get_filter_options` | `array $data` | `array` | 541 |
| `colby_block_table_fetch_department_items` | `array $data` | `array` | 558 |
| `colby_block_table_fetch_office_items` | `array $data` | `array` | 600 |
| `colby_block_table_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 639 |

## Data written by the provider

`manualItems` · `initial_items` · `initial_heading` · `initial_headings` · `initial_filter_options` · `hydrated_from_server` · `should_client_refresh`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
