# DirectoryForm.vue

**Source** · `resources/js/pages/Page/DirectoryForm.vue`  
**Category** · Vue page  
**Size** · 52 source lines

Renders the `Page/DirectoryForm` Inertia screen. Its inputs come from the selected PHP template and shared site props.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@inertiajs/vue3` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | String | Unspecified |  |
| `blocks` | Array | See declaration |  |
| `person_data` | Object | null |  |
| `siteData` | Object | null |  |
| `menus` | Object | null |  |

## Reactive state

`resolvedBlocks` (computed) · `resolvedSiteData` (computed) · `resolvedMenus` (computed)

## Related source

- [`resources/js/components/ComponentRouter/ComponentRouter.vue`](../../components/ComponentRouter/ComponentRouter.vue.md)
- [`resources/js/pages/Layouts/App.vue`](../Layouts/App.vue.md)
