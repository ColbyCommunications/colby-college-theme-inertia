# DarkInterstitial.vue

**Source** · `resources/js/components/DarkInterstitial/DarkInterstitial.vue`  
**Category** · Vue component  
**Size** · 169 source lines

Navy colored divider component, typically utilized to highlight facts and figures or breakup page monotony.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Imported packages

`gsap` · `vue` · `waypoints/lib/noframework.waypoints`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `icon` | Boolean | false |  |
| `subheading` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `facts` | Array | See declaration |  |
| `images` | Array | See declaration |  |

## Reactive state

`factContainers` (ref) · `isBot` (ref)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, ARIA attributes.

## Related source

- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/DarkInterstitial/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
