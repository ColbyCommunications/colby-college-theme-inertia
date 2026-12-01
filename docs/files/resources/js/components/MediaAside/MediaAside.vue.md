# MediaAside.vue

**Source** · `resources/js/components/MediaAside/MediaAside.vue`  
**Category** · Vue component  
**Size** · 185 source lines

Large image with small context. Supports carousel functionality.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`@glidejs/glide` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `carousel` | Boolean | false |  |
| `image` | Object | null |  |
| `heading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `items` | Array | See declaration |  |

## Reactive state

`activeSlide` (ref) · `glideEl` (ref)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook.

## Related source

- [`resources/js/components/ButtonGroup/ButtonGroup.vue`](../ButtonGroup/ButtonGroup.vue.md)
- [`resources/js/components/Icon/Icon.vue`](../Icon/Icon.vue.md)
- [`resources/js/components/MediaAside/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
