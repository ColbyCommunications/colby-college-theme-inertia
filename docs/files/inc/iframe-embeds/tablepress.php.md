# tablepress.php

**Source** · `inc/iframe-embeds/tablepress.php`  
**Category** · Plugin embed  
**Size** · 343 source lines

Handles the isolated TablePress document request and sends resize information to the parent.

[Subsystem guide](../../../07-runtime.md) · [Source index](../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_is_tablepress_iframe_request` | None | `bool` | 6 |
| `colby_render_tablepress_iframe` | None | `void` | 39 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `add_filter` | `show_admin_bar` | 72 |
| `add_action` | `template_redirect` | 339 |
