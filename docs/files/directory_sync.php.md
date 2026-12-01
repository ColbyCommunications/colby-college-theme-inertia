# directory_sync.php

**Source** · `directory_sync.php`  
**Category** · Directory  
**Size** · 321 source lines

Schedules a daily directory import, reconciles People by employee ID, and imports or updates profiles and images. The deletion phase permanently removes missing published people and thumbnail attachments.

[Subsystem guide](../11-operations.md) · [Source index](../15-file-index.md)

## Behavior

### Reconciliation

`updateStaffDirectory` loads report entries and calls deletion before upsert. `deletePeople` compares the existing employee ID against incoming IDs padded to seven digits. Missing published records and their thumbnail attachments are permanently deleted. `getNewPeople` takes directory and course arrays, looks for SFTP photos and writes WordPress posts and metadata. It skips incoming people without a primary work email. The source contains a literal SFTP login. Rotate active values and provision replacements outside source.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `updateStaffDirectory` | None | Implicit | 3 |
| `deletePeople` | `$directory_data` | Implicit | 13 |
| `getNewPeople` | `$directory_data, $course_data` | Implicit | 56 |

## Hook, type and route bindings

| Call | Name | Line |
| --- | --- | --- |
| `add_action` | `directory_sync` | 316 |
