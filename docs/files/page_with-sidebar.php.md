# page_with-sidebar.php

**Source** · `page_with-sidebar.php`  
**Category** · Template  
**Size** · 783 source lines

Prepares blocks, sidebar context and synthetic hero data. Includes department-aware People Grid handling.

[Subsystem guide](../02-architecture.md) · [Source index](../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_flatten_group_descendants` | `array $blocks` | `array` | 40 |
| `get_structured_block_data` | `$block, $index = 0` | Implicit | 63 |
| `colby_block_slug_from_name` | `string $block_name` | `string` | 82 |
| `colby_block_folder_from_slug` | `string $slug` | `string` | 88 |
| `colby_block_function_suffix_from_slug` | `string $slug` | `string` | 99 |
| `colby_block_helper_file_path` | `string $block_name` | `string` | 104 |
| `colby_block_remote_data_function_name` | `string $block_name` | `string` | 112 |
| `enrich_block_data` | `array $block, int $index` | `array` | 120 |
| `get_people_posts_by_department` | `$segment3` | Implicit | 161 |
| `get_people` | `$segment1, $segment2, $segment3` | Implicit | 215 |
| `colby_prepare_advanced_accordion_block` | `array $block, string $block_path` | `array` | 233 |
| `colby_process_blocks` | `array $blocks, string $path = 'root'` | `array` | 665 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `Inertia::render` | `Password/Show` | 778 |
| `Inertia::render` | `PageWithSidebar/Show` | 782 |

## Related source

- [`helpers/sidebar_data.php`](helpers/sidebar_data.php.md)
