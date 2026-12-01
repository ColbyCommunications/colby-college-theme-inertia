# ImageText.vue

**Source** · `resources/js/components/ImageText/ImageText.vue`  
**Category** · Vue component  
**Size** · 177 source lines

A custom image with text block.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `image` | Object | null |  |
| `image_path` | String | See declaration |  |
| `image_scale` | String | See declaration |  |
| `wrapping_text` | String | See declaration |  |
| `align_image` | String | See declaration |  |
| `align_text` | String | See declaration |  |
| `paragraph_text` | String | See declaration |  |
| `caption` | String | See declaration |  |
| `media_caption` | String | See declaration |  |
| `image_data` | Object | See declaration |  |

## Reactive state

`fallbackImage` (computed) · `normalizedImage` (computed) · `resolvedCaption` (computed) · `captionStyle` (computed) · `imageWrapperStyle` (computed) · `textStyle` (computed) · `scaleClass` (computed)

## Related source

- [`resources/js/components/ImageText/acf/block.json`](acf/block.json.md)
- [`resources/js/components/ImageText/acf/get_remote_data.php`](acf/get_remote_data.php.md)
- [`resources/js/components/TextGroup/TextGroup.vue`](../TextGroup/TextGroup.vue.md)
