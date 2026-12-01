# Show.vue

**Source** · `resources/js/pages/Page/Show.vue`  
**Category** · Vue page  
**Size** · 126 source lines

Renders the `Page/Show` Inertia screen. Its inputs come from the selected PHP template and shared site props.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@inertiajs/vue3` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | String | Unspecified |  |
| `content` | String | See declaration |  |
| `acf` | Object | Unspecified |  |
| `layout` | String | null |  |
| `blocks` | Array | null |  |
| `hero` | Object | null |  |
| `sidebar` | Object | null |  |
| `isPost` | See declaration | null |  |
| `siteData` | Object | null |  |
| `menus` | Object | null |  |

## Reactive state

`resolvedLayout` (computed) · `resolvedBlocks` (computed) · `resolvedHero` (computed) · `resolvedSidebar` (computed) · `resolvedContent` (computed) · `resolvedIsPost` (computed) · `resolvedSiteData` (computed) · `resolvedMenus` (computed)

## Related source

- [`resources/js/components/ComponentRouter/ComponentRouter.vue`](../../components/ComponentRouter/ComponentRouter.vue.md)
- [`resources/js/components/Hero/Hero.vue`](../../components/Hero/Hero.vue.md)
- [`resources/js/components/OverlayHero/OverlayHero.vue`](../../components/OverlayHero/OverlayHero.vue.md)
- [`resources/js/components/SubpageNav/SubpageNav.vue`](../../components/SubpageNav/SubpageNav.vue.md)
- [`resources/js/components/Widget/Widget.vue`](../../components/Widget/Widget.vue.md)
- [`resources/js/pages/Layouts/App.vue`](../Layouts/App.vue.md)
