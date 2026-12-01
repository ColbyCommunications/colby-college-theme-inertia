# block-validation.php

**Source** · `inc/block-validation.php`  
**Category** · Editor validation  
**Size** · 630 source lines

Discovers block-local rules, hooks validation by field name and bridges the rule set to Gutenberg editor tooling.

[Subsystem guide](../../07-runtime.md) · [Source index](../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `colby_acf_block_validation_component_roots` | None | `array` | 29 |
| `colby_acf_block_validation_rule_files` | None | `array` | 48 |
| `colby_acf_block_colocated_validation_rules` | None | `array` | 77 |
| `colby_acf_block_validation_rules` | None | `array` | 103 |
| `colby_acf_block_validation_rules_for_name` | `string $name` | `array` | 125 |
| `colby_validate_acf_block_configured_required_field` | `$valid, $value, $field, $input_name` | Implicit | 160 |
| `colby_validate_acf_block_required_field` | `$valid, $value, $field, $input_name, array $rules` | Implicit | 179 |
| `colby_acf_block_value_is_empty` | `$value` | `bool` | 231 |
| `getFieldsByKey` | `fieldKey` | Implicit | 286 |
| `isFieldVisible` | `field` | Implicit | 292 |
| `getFieldValue` | `field` | Implicit | 304 |
| `getRepeaterRowCount` | `field` | Implicit | 338 |
| `conditionMatches` | `condition, field` | Implicit | 348 |
| `ruleConditionsPass` | `rule, field` | Implicit | 360 |
| `fieldIsEmpty` | `field, rule` | Implicit | 376 |
| `getMessage` | `rule` | Implicit | 438 |
| `markFieldInvalid` | `field, rule` | Implicit | 450 |
| `clearFieldInvalid` | `field` | Implicit | 465 |
| `validateConfiguredFields` | None | Implicit | 473 |
| `hasExistingAcfErrors` | None | Implicit | 506 |
| `showNotice` | None | Implicit | 520 |
| `clearNotice` | None | Implicit | 533 |
| `lockSave` | None | Implicit | 537 |
| `unlockSave` | None | Implicit | 551 |
| `syncSaveLock` | None | Implicit | 565 |
| `scheduleSyncSaveLock` | None | Implicit | 578 |
| `blockSaveAttempt` | `event` | Implicit | 583 |
| `blockKeyboardSave` | `event` | Implicit | 598 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `apply_filters` | `colby_acf_block_validation_component_roots` | 39 |
| `apply_filters` | `colby_acf_block_validation_rule_files` | 68 |
| `apply_filters` | `colby_acf_block_validation_rules` | 117 |
| `add_action` | `acf/init` | 137 |
| `add_action` | `enqueue_block_editor_assets` | 248 |

## Field names

`image`
