# block-validation-old.php

**Source** · `inc/block-validation-old.php`  
**Category** · Legacy validation  
**Size** · 344 source lines

Contains the earlier field-name-specific validation hooks. Theme bootstrap loads the colocated-rule implementation.

[Subsystem guide](../../07-runtime.md) · [Source index](../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_validate_acf_block_image_fields` | `$valid, $value, $field, $input_name` | Implicit | 17 |
| `colby_validate_acf_block_images_fields` | `$valid, $value, $field, $input_name` | Implicit | 30 |
| `colby_validate_acf_block_items_fields` | `$valid, $value, $field, $input_name` | Implicit | 37 |
| `colby_validate_acf_block_lists_fields` | `$valid, $value, $field, $input_name` | Implicit | 47 |
| `colby_validate_acf_block_heading_fields` | `$valid, $value, $field, $input_name` | Implicit | 53 |
| `colby_validate_acf_block_paragraph_fields` | `$valid, $value, $field, $input_name` | Implicit | 63 |
| `colby_validate_acf_block_caption_fields` | `$valid, $value, $field, $input_name` | Implicit | 71 |
| `colby_validate_acf_block_api_fields` | `$valid, $value, $field, $input_name` | Implicit | 77 |
| `colby_validate_acf_block_department_code_fields` | `$valid, $value, $field, $input_name` | Implicit | 85 |
| `colby_validate_acf_block_image_orientation_fields` | `$valid, $value, $field, $input_name` | Implicit | 91 |
| `colby_validate_acf_block_post_fields` | `$valid, $value, $field, $input_name` | Implicit | 97 |
| `colby_validate_acf_block_quote_fields` | `$valid, $value, $field, $input_name` | Implicit | 104 |
| `colby_validate_acf_block_name_fields` | `$valid, $value, $field, $input_name` | Implicit | 110 |
| `colby_validate_acf_block_required_field` | `$valid, $value, $field, $input_name, array $rules` | Implicit | 116 |
| `colby_acf_block_value_is_empty` | `$value` | `bool` | 164 |
| `getRepeaterRowCount` | `repeater` | Implicit | 197 |
| `getSectionNavBlocksWithEmptyItems` | None | Implicit | 209 |
| `hasAcfValidationErrors` | None | Implicit | 221 |
| `hasBlockingValidationErrors` | None | Implicit | 229 |
| `showNotice` | None | Implicit | 236 |
| `clearNotice` | None | Implicit | 249 |
| `markEmptySectionNavRepeaters` | None | Implicit | 253 |
| `clearResolvedSectionNavRepeaterErrors` | None | Implicit | 276 |
| `syncSaveLock` | None | Implicit | 290 |
| `scheduleSyncSaveLock` | None | Implicit | 317 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `add_action` | `enqueue_block_editor_assets` | 179 |
