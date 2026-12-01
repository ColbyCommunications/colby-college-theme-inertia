# Show.vue

**Source** · `resources/js/pages/Post/Show.vue`  
**Category** · Vue page  
**Size** · 96 source lines

Renders the `Post/Show` Inertia screen. Its inputs come from the selected PHP template and shared site props.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@inertiajs/vue3` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `title` | String | Unspecified |  |
| `acf` | Object | Unspecified |  |
| `date` | String | Unspecified |  |
| `image` | Object | Unspecified |  |
| `excerpt` | String | Unspecified |  |
| `use_post_date` | Boolean | Unspecified |  |
| `blocks` | Array | null |  |

## Reactive state

`resolvedBlocks` (computed)

## Related source

- [`resources/js/components/ComponentRouter/ComponentRouter.vue`](../../components/ComponentRouter/ComponentRouter.vue.md)
- [`resources/js/components/FullBleedHero/FullBleedHero.vue`](../../components/FullBleedHero/FullBleedHero.vue.md)
- [`resources/js/pages/Layouts/App.vue`](../Layouts/App.vue.md)
