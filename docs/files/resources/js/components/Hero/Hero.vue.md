# Hero.vue

**Source** · `resources/js/components/Hero/Hero.vue`  
**Category** · Vue component  
**Size** · 158 source lines

Traditional hero component typically deployed on all first-level landing pages.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `isPrioritySecondaryImage` | `index` | Implicit | 155 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `align` | String | See declaration |  |
| `date` | String | Unspecified |  |
| `subheading` | String | Unspecified |  |
| `heading` | String | Unspecified |  |
| `paragraph` | String | Unspecified |  |
| `buttons` | Array | See declaration |  |
| `image` | Object | Unspecified |  |
| `image_orientation` | String | See declaration |  |
| `images` | Array | See declaration |  |
| `columns` | Number | 3 |  |
| `priority` | Boolean | false |  |

## Reactive state

`imageClass` (computed) · `secondaryImageClass` (computed) · `currentColumns` (ref) · `secondaryImageSizes` (computed)

## Related source

- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/Hero/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
