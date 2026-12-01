# sidebar_data.php

**Source** · `helpers/sidebar_data.php`  
**Category** · Page data  
**Size** · 210 source lines

Builds sidebar navigation and context used by the sidebar page template.

[Subsystem guide](../../02-architecture.md) · [Source index](../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_sidebar_resolve_parent_id` | `$post` | `int` | 7 |
| `colby_sidebar_is_people_section` | `$post` | `bool` | 48 |
| `colby_sidebar_normalize_url` | `string $url` | `string` | 64 |
| `colby_sidebar_is_active_url` | `string $item_url, string $current_url` | `bool` | 80 |
| `colby_sidebar_build_nav` | `$post, int $parent_id` | `array` | 90 |
| `colby_sidebar_normalize_widgets` | `$widgets` | `array` | 134 |
| `colby_sidebar_build_data` | `$post` | `array` | 189 |
