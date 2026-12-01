# functions.php

**Source** · `functions.php`  
**Category** · Bootstrap  
**Size** · 1626 source lines

Bootstraps the theme. Registers content types, block definitions, theme support, assets, shared Inertia props, editor behavior and operational hooks.

[Subsystem guide](../02-architecture.md) · [Source index](../15-file-index.md)

## Behavior

### Request paths

At `init`, the theme scans ACF component folders, registers post and taxonomy types, and sets the Inertia root view. At `template_redirect`, it shares site, navigation and authentication props. Plugin iframe handlers use an early route to emit complete HTML. The regular frontend asset hook probes the dev server and falls back to the production manifest.

### Cache and admin hooks

The menu and breadcrumb helpers cache arrays with a 12-hour TTL. Save and edit hooks invalidate affected transient families. Cloudflare purge reads stored options and sends a host purge. Admin customization includes editor assets, content list columns, media filtering and Yoast output filters.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_is_isolated_plugin_iframe_request` | None | `bool` | 24 |
| `colby_preload_critical_assets` | None | Implicit | 39 |
| `colby_get_breadcrumbs_cached` | None | `array` | 156 |
| `colby_get_menu_cached` | `string $location` | `array` | 268 |
| `colby_get_menu` | `$location` | Implicit | 367 |
| `colby_delete_breadcrumb_transients` | None | `void` | 387 |
| `colby_delete_menu_transients` | None | `void` | 403 |
| `theme_supports` | None | Implicit | 456 |
| `dump` | `...$args` | Implicit | 591 |
| `dd` | `...$args` | Implicit | 599 |
| `mytheme_add_customizer_panels` | `$wp_customize` | Implicit | 606 |
| `mytheme_sanitize_checkbox` | `$checked` | Implicit | 814 |
| `disable_h1_heading_level` | None | Implicit | 818 |
| `force_tinymce_underline_tags` | `$init` | Implicit | 835 |
| `custom_quicktags_buttons` | `$qtInit, $editor_id` | Implicit | 849 |
| `colby_is_gravity_forms_iframe_request` | None | `bool` | 858 |
| `colby_render_gravity_forms_iframe` | None | `void` | 869 |
| `gravity_forms_buttons` | None | Implicit | 1129 |
| `wpse248405_columns` | `$cols` | Implicit | 1154 |
| `wpse248405_custom_column` | `$col, $post_id` | Implicit | 1172 |
| `yoast_seo_admin_remove_columns` | `$columns` | Implicit | 1306 |
| `admin_body_classes` | `$classes` | Implicit | 1324 |
| `custom_admin_css` | None | Implicit | 1335 |
| `custom_meta_description` | `$description` | Implicit | 1367 |
| `_purgeCF` | None | Implicit | 1406 |
| `general_settings_onsave` | `$post_id, $menu_slug` | Implicit | 1446 |
| `on_save_post` | `$post_id` | Implicit | 1453 |
| `public_post_preview_time_window` | None | Implicit | 1469 |
| `return_404_for_category_archives` | None | Implicit | 1475 |
| `exclude_specific_posts_from_algolia_index` | `$should_index, $post` | Implicit | 1487 |
| `filter_image_pre_upload` | `$file` | Implicit | 1499 |
| `alter_opengraph_image_for_person` | `$image` | Implicit | 1518 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `add_filter` | `wp_preload_resources` | 37 |
| `add_action` | `wp_head` | 69 |
| `add_action` | `init` | 72 |
| `register_post_type` | `people` | 96 |
| `register_taxonomy` | `page-categories` | 122 |
| `add_action` | `init` | 152 |
| `add_action` | `template_redirect` | 284 |
| `add_action` | `save_post` | 397 |
| `add_action` | `edited_category` | 398 |
| `add_action` | `created_category` | 399 |
| `add_action` | `delete_category` | 400 |
| `add_action` | `wp_update_nav_menu` | 413 |
| `add_action` | `customize_save_after` | 414 |
| `add_action` | `wp_enqueue_scripts` | 417 |
| `add_action` | `after_setup_theme` | 454 |
| `add_filter` | `acf/fields/wysiwyg/toolbars` | 532 |
| `add_action` | `enqueue_block_editor_assets` | 551 |
| `add_action` | `wp_head` | 567 |
| `add_action` | `customize_register` | 812 |
| `add_action` | `admin_footer` | 833 |
| `add_filter` | `tiny_mce_before_init` | 847 |
| `add_filter` | `quicktags_settings` | 853 |
| `add_filter` | `show_admin_bar` | 885 |
| `add_filter` | `gform_allow_html_formatter` | 886 |
| `add_filter` | `gform_init_scripts_footer` | 890 |
| `add_action` | `template_redirect` | 1127 |
| `add_filter` | `gform_rich_text_editor_buttons` | 1151 |
| `add_filter` | `manage_pages_columns` | 1153 |
| `add_action` | `manage_pages_custom_column` | 1171 |
| `apply_filters` | `the_title` | 1196 |
| `apply_filters` | `the_title` | 1287 |
| `add_filter` | `manage_edit-post_columns` | 1303 |
| `add_filter` | `manage_edit-page_columns` | 1304 |
| `add_filter` | `admin_body_class` | 1323 |
| `add_action` | `admin_head` | 1333 |
| `add_filter` | `ajax_query_attachments_args` | 1348 |
| `add_filter` | `wpseo_metadesc` | 1392 |
| `add_filter` | `auto_core_update_send_email` | 1394 |
| `add_filter` | `wpseo_title` | 1396 |
| `add_action` | `acf/options_page/save` | 1445 |
| `add_action` | `save_post` | 1466 |
| `add_filter` | `ppp_nonce_life` | 1468 |
| `add_action` | `template_redirect` | 1485 |
| `add_filter` | `algolia_should_index_searchable_post` | 1497 |
| `add_filter` | `wp_handle_upload_prefilter` | 1515 |
| `add_filter` | `wpseo_opengraph_image` | 1532 |
| `add_filter` | `wpseo_schema_graph` | 1535 |
| `add_filter` | `map_meta_cap` | 1560 |
| `add_filter` | `tiny_mce_before_init` | 1611 |
| `add_filter` | `big_image_size_threshold` | 1626 |

## Related source

- [`app.php`](app.php.md)
- [`helpers/preload_assets.php`](helpers/preload_assets.php.md)
- [`inc/block-validation.php`](inc/block-validation.php.md)
- [`inc/iframe-embeds/tablepress.php`](inc/iframe-embeds/tablepress.php.md)
- [`resources/js/admin/acf-wysiwyg-paste-policy.js`](resources/js/admin/acf-wysiwyg-paste-policy.js.md)
- [`resources/js/app.js`](resources/js/app.js.md)
