# OverlayHero.vue

**Source** · `resources/js/components/OverlayHero/OverlayHero.vue`  
**Category** · Vue component  
**Size** · 227 source lines

Dynamic hero component typically deployed on all first-level landing pages, featuring text overlay.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `updateViewport` | None | Implicit | 149 |
| `setActive` | None | Implicit | 201 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `size` | String | See declaration |  |
| `subheading` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `image` | Object | null |  |
| `video` | Object | null |  |
| `video_loop` | String | See declaration |  |
| `video_loop_tablet` | String | See declaration |  |
| `video_loop_mobile` | String | See declaration |  |
| `hls_video_loop` | String | See declaration |  |
| `hls_video_loop_tablet` | String | See declaration |  |
| `hls_video_loop_mobile` | String | See declaration |  |
| `fromPage` | Boolean | false |  |
| `priority` | Boolean | false |  |

## Reactive state

`overlayHeroRef` (ref) · `active` (ref) · `isMobile` (ref) · `isTablet` (ref) · `selectedHlsVideoLoop` (computed) · `selectedVideoLoop` (computed) · `hasBackgroundLoopVideo` (computed) · `hasAnyVideo` (computed) · `isDecorativeBackgroundVideo` (computed)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook.

## Related source

- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/Icon/Icon.vue`](../Icon/Icon.vue.md)
- [`resources/js/components/OverlayHero/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
- [`resources/js/components/Video/Video.vue`](../Video/Video.vue.md)
