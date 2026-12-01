# TextGroup.vue

**Source** · `resources/js/components/TextGroup/TextGroup.vue`  
**Category** · Vue component  
**Size** · 322 source lines

Renders the text group interface in the TextGroup subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`gsap` · `gsap/SplitText` · `vue` · `waypoints/lib/noframework.waypoints`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `size` | String | See declaration |  |
| `align` | String | See declaration |  |
| `subheading` | String | Unspecified |  |
| `heading` | String | Unspecified |  |
| `paragraph` | String | Unspecified |  |
| `static` | Boolean | false |  |
| `hero` | Boolean | false |  |
| `date` | Boolean | false |  |
| `disableAnimations` | Boolean | false |  |

## Events

`animation-complete`

## Reactive state

`container` (ref) · `isBot` (ref) · `sizes` (computed) · `textAlign` (computed) · `subheadingColor` (computed) · `headingColor` (computed) · `paragraphColor` (computed) · `subheadingTag` (computed) · `headingTag` (computed) · `subheadingSize` (computed) · `headingSize` (computed) · `headingSizeMobile` (computed) · `headingWeight` (computed) · `strippedHeading` (computed)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, HTML insertion.

## Related source

- [`resources/js/components/WYSIWYG/WYSIWYG.vue`](../WYSIWYG/WYSIWYG.vue.md)
