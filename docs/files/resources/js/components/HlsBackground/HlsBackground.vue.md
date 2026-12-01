# HlsBackground.vue

**Source** · `resources/js/components/HlsBackground/HlsBackground.vue`  
**Category** · Vue component  
**Size** · 136 source lines

Renders the hls background interface in the HlsBackground subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `destroyHls` | None | Implicit | 31 |
| `playVideo` | `video` | Implicit | 38 |
| `loadFallback` | `video` | Implicit | 42 |
| `attachSource` | None | Implicit | 50 |

## Imported packages

`hls.js` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `src` | String | See declaration |  |
| `fallbackSrc` | String | See declaration |  |
| `poster` | String | See declaration |  |

## Events

`error` · `ready`

## Reactive state

`videoRef` (ref)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, reactive watcher.
