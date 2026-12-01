# Picture.vue

**Source** · `resources/js/components/Picture/Picture.vue`  
**Category** · Vue component  
**Size** · 150 source lines

Renders the picture interface in the Picture subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalizeSrc` | `src` | Implicit | 77 |
| `cdnImageUrl` | `width, quality` | Implicit | 99 |
| `enhanceImage` | None | Implicit | 107 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `class` | String | See declaration |  |
| `src` | String | See declaration |  |
| `widthDesktop` | String | See declaration |  |
| `widthMobile` | String | See declaration |  |
| `alt` | String | See declaration |  |
| `width` | Number | 2400 |  |
| `height` | Number | 1320 |  |
| `loading` | String | See declaration |  |
| `quality` | String | See declaration |  |
| `sizes` | String | See declaration |  |
| `fetchPriority` | String | See declaration |  |
| `progressive` | Boolean | false |  |
| `fromApi` | Boolean | false |  |

## Reactive state

`isEnhanced` (ref) · `processedSrc` (computed) · `imageSrc` (computed) · `imageSrcset` (computed) · `resolvedFetchPriority` (computed)

## Rendering and lifecycle

Source indicators · mount hook, reactive watcher.
