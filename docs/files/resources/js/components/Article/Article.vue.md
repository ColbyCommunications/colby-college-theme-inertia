# Article.vue

**Source** · `resources/js/components/Article/Article.vue`  
**Category** · Vue component  
**Size** · 123 source lines

Renders the article interface in the Article subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `apiSource` | String | See declaration |  |
| `border` | [Boolean, String] | false |  |
| `image` | Object | null |  |
| `buttons` | Array | See declaration |  |
| `postType` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `subheading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `size` | String | See declaration |  |
| `fromApi` | Boolean | false |  |

## Reactive state

`hasButtons` (computed) · `ariaLabel` (computed) · `isMediaCoverageClass` (computed)

## Rendering and lifecycle

Source indicators · ARIA attributes.

## Related source

- [`resources/js/components/ButtonGroup/ButtonGroup.vue`](../ButtonGroup/ButtonGroup.vue.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
- [`resources/js/components/TextGroup/TextGroup.vue`](../TextGroup/TextGroup.vue.md)
