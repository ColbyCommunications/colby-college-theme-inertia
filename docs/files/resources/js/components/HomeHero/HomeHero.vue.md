# HomeHero.vue

**Source** · `resources/js/components/HomeHero/HomeHero.vue`  
**Category** · Vue component  
**Size** · 236 source lines

Large hero component, supporting both video and basic images.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `updateViewport` | None | Implicit | 121 |
| `normalizeMediaUrl` | `src` | Implicit | 126 |
| `optimizedPosterUrl` | `src` | Implicit | 152 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `heading` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `caption` | String | See declaration |  |
| `video` | String | See declaration |  |
| `video_tablet` | String | See declaration |  |
| `video_mobile` | String | See declaration |  |
| `hls_video` | String | See declaration |  |
| `hls_video_tablet` | String | See declaration |  |
| `hls_video_mobile` | String | See declaration |  |
| `poster` | String | See declaration |  |
| `priority` | Boolean | false |  |
| `image` | Object | See declaration |  |

## Reactive state

`isMobile` (ref) · `isTablet` (ref) · `posterUrl` (computed) · `selectedVideo` (computed) · `selectedMp4Fallback` (computed) · `selectedHlsVideo` (computed) · `showPosterImage` (computed)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook.

## Related source

- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/HlsBackground/HlsBackground.vue`](../HlsBackground/HlsBackground.vue.md)
- [`resources/js/components/HomeHero/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
