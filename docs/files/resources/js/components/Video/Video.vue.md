# Video.vue

**Source** · `resources/js/components/Video/Video.vue`  
**Category** · Vue component  
**Size** · 182 source lines

Renders the video interface in the Video subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalizeMediaUrl` | `src` | Implicit | 147 |
| `play` | None | Implicit | 165 |

## Imported packages

`vue` · `youtube-player`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `id` | String | See declaration |  |
| `videoLoop` | String | See declaration |  |
| `playIcon` | Boolean | true |  |
| `image` | Object | See declaration |  |

## Reactive state

`active` (ref) · `root` (ref) · `videoReady` (ref) · `isInteractive` (computed) · `posterUrl` (computed) · `showPoster` (computed)

## Rendering and lifecycle

Source indicators · mount hook, ARIA attributes.

## Related source

- [`resources/js/components/HlsBackground/HlsBackground.vue`](../HlsBackground/HlsBackground.vue.md)
- [`resources/js/components/Icon/Icon.vue`](../Icon/Icon.vue.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
