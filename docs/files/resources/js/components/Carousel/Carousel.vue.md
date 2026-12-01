# Carousel.vue

**Source** · `resources/js/components/Carousel/Carousel.vue`  
**Category** · Vue component  
**Size** · 641 source lines

Standard carousel component section.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Behavior

### Slides and controls

The component chooses between manual cards and server-provided `initial_items` based on `render_api`. The normalizers adapt image and card shapes for rendering. Glide manages slide navigation while Vue tracks the active slide and playback state. Initialization and cleanup are tied to Vue lifecycle hooks so the carousel does not keep its previous instance after unmount.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `normalizeImage` | `image` | Implicit | 445 |
| `normalizeItem` | `item` | Implicit | 456 |
| `normalizeItems` | `items = []` | Implicit | 467 |
| `destroyGlide` | None | Implicit | 488 |
| `buildGlide` | None | Implicit | 504 |
| `startAutoplay` | None | Implicit | 537 |
| `stopAutoplay` | None | Implicit | 543 |
| `pauseCarousel` | None | Implicit | 550 |
| `playCarousel` | None | Implicit | 555 |
| `next` | None | Implicit | 562 |
| `prev` | None | Implicit | 567 |
| `changeSlide` | `dir` | Implicit | 572 |
| `initializeCarousel` | None | Implicit | 576 |

## Imported packages

`@glidejs/glide` · `vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `render_api` | Boolean | false |  |
| `api` | String | See declaration |  |
| `heading` | String | See declaration |  |
| `subheading` | String | See declaration |  |
| `paragraph` | String | See declaration |  |
| `cta` | String | See declaration |  |
| `buttons` | Array | See declaration |  |
| `FAbuttons` | Array | See declaration |  |
| `items` | Array | See declaration |  |
| `size` | String | See declaration |  |
| `perView` | Number | 1 |  |
| `gap` | Number | 0 |  |
| `autoplay` | Boolean | true |  |
| `interval` | [Number, String] | 5000 |  |
| `initial_items` | Array | See declaration |  |
| `hydrated_from_server` | Boolean | false |  |
| `should_client_refresh` | Boolean | false |  |

## Reactive state

`currentSubheading` (ref) · `currentSize` (ref) · `isApi` (computed) · `mode` (computed) · `apiLeftButtonItems` (computed) · `basicButtonItems` (computed) · `slides` (computed) · `rootEl` (ref) · `activeSlide` (ref) · `glide` (ref) · `isPlaying` (ref) · `intervalMs` (computed)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook, reactive watcher.

## Related source

- [`resources/js/components/ArrowControls/ArrowControls.vue`](../ArrowControls/ArrowControls.vue.md)
- [`resources/js/components/ButtonGroup/ButtonGroup.vue`](../ButtonGroup/ButtonGroup.vue.md)
- [`resources/js/components/Carousel/acf/block.json`](acf/block.json.md)
- [`resources/js/components/Carousel/acf/get_remote_data.php`](acf/get_remote_data.php.md)
- [`resources/js/components/Context/Context.vue`](../Context/Context.vue.md)
- [`resources/js/components/Picture/Picture.vue`](../Picture/Picture.vue.md)
- [`resources/js/components/TextGroup/TextGroup.vue`](../TextGroup/TextGroup.vue.md)
