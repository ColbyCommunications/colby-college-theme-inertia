# get_remote_data.php

**Source** · `resources/js/components/ImageText/acf/get_remote_data.php`  
**Category** · Server data provider  
**Size** · 165 source lines

Enriches ImageText block data through the template helper convention. The result goes into `attrs.data` before Vue receives props.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_block_image_text_scale_factor` | `$scale` | `float` | 4 |
| `colby_block_image_text_resolve_local_path` | `string $url` | `string` | 16 |
| `colby_block_image_text_get_path_dimensions` | `string $image_path` | `array` | 39 |
| `colby_block_image_text_get_base_image` | `array $data` | `array` | 68 |
| `colby_block_image_text_normalize_image` | `array $data` | `array` | 109 |
| `colby_block_image_text_get_remote_data` | `array $data, int $index, array $block = []` | `array` | 158 |

## Data written by the provider

`image_data` · `hydrated_from_server`

## Caller contract

The page template resolves this file by block name and passes the current field array, block position and block record to the helper where supported. Read the return branch for each mode before changing the corresponding Vue props.

## Related source

- [`page.php`](../../../../../page.php.md)
- [`page_with-sidebar.php`](../../../../../page_with-sidebar.php.md)
