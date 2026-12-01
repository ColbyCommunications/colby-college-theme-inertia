# App.vue

**Source** · `resources/js/pages/Layouts/App.vue`  
**Category** · Vue page  
**Size** · 115 source lines

Renders the `Layouts/App` Inertia screen. Its inputs come from the selected PHP template and shared site props.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@inertiajs/vue3` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `siteData` | Object | null |  |
| `menus` | Object | null |  |
| `pageTitle` | String | null |  |

## Reactive state

`pageSiteData` (computed) · `pageMenus` (computed) · `resolvedSiteData` (computed) · `resolvedMenus` (computed) · `globalAlert` (computed) · `utilityButtonProps` (computed)

## Related source

- [`resources/js/components/Alert/Alert.vue`](../../components/Alert/Alert.vue.md)
- [`resources/js/components/Breadcrumbs/Breadcrumbs.vue`](../../components/Breadcrumbs/Breadcrumbs.vue.md)
- [`resources/js/components/SiteFooter/SiteFooter.vue`](../../components/SiteFooter/SiteFooter.vue.md)
- [`resources/js/components/SiteHeader/SiteHeader.vue`](../../components/SiteHeader/SiteHeader.vue.md)
