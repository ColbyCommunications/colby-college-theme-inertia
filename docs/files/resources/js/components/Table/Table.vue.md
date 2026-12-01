# Table.vue

**Source** · `resources/js/components/Table/Table.vue`  
**Category** · Vue component  
**Size** · 913 source lines

Standard table layout with Colby API integrations for several data types.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `initFuse` | None | Implicit | 604 |
| `updateQueryParams` | None | Implicit | 660 |
| `navigateFn` | `index` | Implicit | 683 |
| `navigatePages` | `dir` | Implicit | 688 |
| `toggleDepartment` | `event` | Implicit | 697 |
| `toggleTermType` | `term` | Implicit | 713 |
| `toggleTermDivision` | `event, runUpdate` | Implicit | 719 |
| `onSearchChange` | None | Implicit | 786 |

## Imported packages

`fuse.js` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `render_api` | Boolean | false |  |
| `api` | String | See declaration |  |
| `departmentCode` | String | See declaration |  |
| `itemsPerPage` | Number | 20 |  |
| `externalItems` | Array | null |  |
| `manualItems` | Array | See declaration |  |
| `headings` | Array | See declaration |  |
| `initial_items` | Array | See declaration |  |
| `initial_heading` | String | See declaration |  |
| `initial_headings` | Array | See declaration |  |
| `initial_filter_options` | Array | See declaration |  |
| `hydrated_from_server` | Boolean | false |  |
| `should_client_refresh` | Boolean | false |  |

## Reactive state

`fuse` (ref) · `heading` (ref) · `currentHeadings` (ref) · `items` (ref) · `currentPage` (ref) · `searchTerm` (ref) · `filterOptions` (ref) · `selectedDepartment` (ref) · `selectedDivision` (ref) · `windowWidth` (ref) · `filters` (ref) · `filteredItems` (computed) · `inputFilteredItems` (computed) · `pageIndexStart` (computed) · `pageIndexEnd` (computed) · `paginatedItems` (computed) · `totalPages` (computed) · `visiblePages` (computed) · `normalizedHeadings` (computed)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, HTML insertion, ARIA attributes.

## Related source

- [`resources/js/components/Modal/Modal.vue`](../Modal/Modal.vue.md)
- [`resources/js/components/Table/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Table/acf/get_remote_data.php`](acf/get_remote_data.php.md)
