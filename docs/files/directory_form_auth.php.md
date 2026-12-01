# directory_form_auth.php

**Source** · `directory_form_auth.php`  
**Category** · Directory  
**Size** · 299 source lines

Looks up the authenticated directory person, pre-fills profile fields and writes updates after the configured Gravity Forms submission.

[Subsystem guide](../07-runtime.md) · [Source index](../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `get_current_directory_person` | None | Implicit | 9 |
| `directory_auth_check` | None | Implicit | 73 |
| `get_directory_field_value` | `$key` | Implicit | 108 |
| `update_directory_profile` | `$entry, $form` | Implicit | 225 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `add_action` | `wp` | 71 |
| `add_filter` | `gform_field_value_directory_email` | 114 |
| `add_filter` | `gform_field_value_directory_first_name` | 119 |
| `add_filter` | `gform_field_value_directory_last_name` | 124 |
| `add_filter` | `gform_field_value_directory_hide_pronouns` | 129 |
| `add_filter` | `gform_field_value_directory_hide_phone` | 135 |
| `add_filter` | `gform_field_value_directory_hide_fax` | 141 |
| `add_filter` | `gform_field_value_directory_hide_location` | 147 |
| `add_filter` | `gform_field_value_directory_unsync_department` | 153 |
| `add_filter` | `gform_field_value_directory_department` | 159 |
| `add_filter` | `gform_field_value_directory_hide_department` | 164 |
| `add_filter` | `gform_field_value_directory_cv` | 170 |
| `add_filter` | `gform_field_value_directory_hide_cv` | 175 |
| `add_filter` | `gform_field_value_directory_office_hours` | 181 |
| `add_filter` | `gform_field_value_directory_hide_office_hours` | 186 |
| `add_filter` | `gform_field_value_directory_hide_photo` | 192 |
| `add_filter` | `gform_field_value_directory_bio` | 198 |
| `add_filter` | `gform_field_value_directory_hide_bio` | 203 |
| `add_filter` | `gform_field_value_directory_hide_email` | 209 |
| `add_filter` | `gform_field_value_directory_hide_courses` | 215 |
| `add_action` | `gform_after_submission_12` | 224 |
