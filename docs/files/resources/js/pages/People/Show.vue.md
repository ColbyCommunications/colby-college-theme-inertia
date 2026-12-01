# Show.vue

**Source** · `resources/js/pages/People/Show.vue`  
**Category** · Vue page  
**Size** · 77 source lines

Renders the `People/Show` Inertia screen. Its inputs come from the selected PHP template and shared site props.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@inertiajs/vue3` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `hero` | Object | Unspecified | Yes |
| `people` | Array | See declaration |  |
| `peopleMenu` | Object | See declaration |  |

## Reactive state

`resolvedLayout` (computed) · `resolvedSiteData` (computed) · `resolvedMenus` (computed)

## Related source

- [`resources/js/components/Hero/Hero.vue`](../../components/Hero/Hero.vue.md)
- [`resources/js/components/SubpageNav/SubpageNav.vue`](../../components/SubpageNav/SubpageNav.vue.md)
- [`resources/js/components/Table/Table.vue`](../../components/Table/Table.vue.md)
- [`resources/js/components/Widget/Widget.vue`](../../components/Widget/Widget.vue.md)
- [`resources/js/pages/Layouts/App.vue`](../Layouts/App.vue.md)
