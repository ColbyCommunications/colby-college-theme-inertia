# preload_assets.php

**Source** · `helpers/preload_assets.php`  
**Category** · Performance  
**Size** · 360 source lines

Provides the hero media preload filter used in the WordPress head.

[Subsystem guide](../../02-architecture.md) · [Source index](../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_preload_cdn_image_url` | `string $source_url, int $width, int $quality` | `string` | 4 |
| `colby_preload_primary_domain` | None | `string` | 16 |
| `colby_preload_normalize_image_source` | `$image` | `string` | 31 |
| `colby_preload_normalize_poster_source` | `$image` | `string` | 60 |
| `colby_preload_poster_image_resource` | `$image` | `?array` | 114 |
| `colby_preload_filter_resources` | `array $resources` | `array` | 140 |
| `colby_preload_get_block_fields` | `array $block, string $path` | `array` | 149 |
| `colby_preload_resources_from_hero_block` | `string $block_name, array $fields` | `array` | 177 |
| `colby_preload_find_block_resources` | `array $blocks, string $path = 'root'` | `array` | 238 |
| `colby_preload_template_hero_resources` | `int $post_id` | `array` | 277 |
| `colby_preload_current_hero_resources` | None | `array` | 304 |
| `colby_preload_resource_exists` | `array $preload_resources, string $href` | `bool` | 330 |
| `colby_preload_hero_assets` | `array $preload_resources` | `array` | 343 |

## Related source

- [`page_with-sidebar.php`](../page_with-sidebar.php.md)
