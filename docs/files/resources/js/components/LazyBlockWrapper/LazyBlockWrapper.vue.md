# LazyBlockWrapper.vue

**Source** · `resources/js/components/LazyBlockWrapper/LazyBlockWrapper.vue`  
**Category** · Vue component  
**Size** · 152 source lines

Renders the lazy block wrapper interface in the LazyBlockWrapper subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Behavior

### Loading lifecycle

Mount either loads immediately or installs an observer against the wrapper. When the observed node intersects, `loadComponent` calls the supplied asynchronous loader once per instance, stores the raw component and emits `loaded`. It logs failures and disconnects the observer on completion and before unmount. The started flag persists after a failed load, so this instance has no automatic retry.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `loadComponent` | None | Implicit | 85 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `loader` | Function | Unspecified | Yes |
| `componentProps` | Object | See declaration |  |
| `eager` | Boolean | false |  |
| `rootMargin` | String | See declaration |  |
| `threshold` | Number | 0 |  |
| `tag` | String | See declaration |  |
| `placeholderMinHeight` | [String, Number] | 0 |  |
| `blockName` | String | Unspecified |  |

## Events

`loaded`

## Reactive state

`root` (ref) · `resolvedComponent` (shallowRef)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, ARIA attributes, viewport observation.
