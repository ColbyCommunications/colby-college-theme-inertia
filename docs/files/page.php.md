# page.php

**Source** · `page.php`  
**Category** · Template  
**Size** · 276 source lines

Prepares default page data, including formatted ACF block fields and nested blocks. Resolves remote helpers and chooses the regular, protected or directory form page.

[Subsystem guide](../02-architecture.md) · [Source index](../15-file-index.md)

## Behavior

### Block processor

`get_structured_block_data` takes a parsed block and a position or nested path. It returns formatted ACF values or heading markup. `colby_process_blocks` preserves order while assigning a path to each block. `colby_process_single_block` selects the special handling for raw HTML, forms, groups, advanced accordions and core embeds before enrichment.

`enrich_block_data` accepts the parsed and formatted block plus its index. It derives the file and function names from the block name. Missing helpers leave the current block intact. The chosen Inertia page receives the processed blocks unless the post requires a password.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_flatten_group_descendants` | `array $blocks` | `array` | 24 |
| `get_structured_block_data` | `$block, $index = 0` | Implicit | 47 |
| `colby_block_slug_from_name` | `string $block_name` | `string` | 63 |
| `colby_block_folder_from_slug` | `string $slug` | `string` | 69 |
| `colby_block_function_suffix_from_slug` | `string $slug` | `string` | 80 |
| `colby_block_helper_file_path` | `string $block_name` | `string` | 85 |
| `colby_block_remote_data_function_name` | `string $block_name` | `string` | 93 |
| `enrich_block_data` | `array $block, int $index` | `array` | 101 |
| `colby_prepare_advanced_accordion_block` | `array $block, string $block_path` | `array` | 127 |
| `colby_process_single_block` | `array $block, int $index = 0, string $path = 'root'` | `array` | 167 |
| `colby_process_blocks` | `array $blocks, string $path = 'root'` | `array` | 234 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `Inertia::render` | `Password/Show` | 256 |
| `Inertia::render` | `Page/DirectoryForm` | 260 |
| `Inertia::render` | `Page/Show` | 270 |
