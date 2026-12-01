# Architecture and request flow

[Documentation home](README.md) · [Source index](15-file-index.md)

```mermaid
flowchart TD
  WP["WordPress template"]
  PHP["ACF data and enrichment"]
  I["Inertia page payload"]
  V["Vue page and layout"]
  B["Block router and components"]
  WP --> PHP --> I --> V --> B
```

1. WordPress selects a PHP template through its template hierarchy or the named sidebar template. The theme registers the Inertia root view and shares site options, menus, breadcrumbs and authentication data.
2. The template passes a Vue page name and a props array to `Inertia::render()`. The bundled adapter returns JSON for Inertia requests. The initial document uses `app.php` and `bb_inject_inertia('app')`.
3. `createInertiaApp` resolves names against an eager Vite glob of page files, mounts Vue and registers Inertia `Head` and `Link`. Page components use the shared layout for site chrome.
4. The block router looks up a dynamic import by `blockName`. It spreads `attrs.data` and adds `blockAttrs`, `renderedHtml`, `embed` and `priority`. Unknown names resolve to a null component.

Evidence · [`functions.php`](files/functions.php.md), [`app.php`](files/app.php.md), [`resources/js/app.js`](files/resources/js/app.js.md), [`resources/js/pages/Layouts/App.vue`](files/resources/js/pages/Layouts/App.vue.md), [`resources/js/components/ComponentRouter/ComponentRouter.vue`](files/resources/js/components/ComponentRouter/ComponentRouter.vue.md)

| Entry | Output |
|---|---|
| [`page.php`](files/page.php.md) | `Page/Show`, `Page/DirectoryForm` or `Password/Show` |
| [`page_with-sidebar.php`](files/page_with-sidebar.php.md) | `PageWithSidebar/Show` or `Password/Show`; builds sidebar and hero data |
| [`archive-people.php`](files/archive-people.php.md) | `People/Show` for the People archive |
| [`single.php`](files/single.php.md) | `Person/Show` for people and `Post/Show` for ordinary posts |
| [`404.php`](files/404.php.md) | `Errors/NotFound` |
| [`index.php`](files/index.php.md) | Empty fallback template in this snapshot |

## Adding or changing a block

1. Start with an existing component folder. Compare the editor declaration in `acf/block.json`, the field configuration in `acf/fields.php` and the Vue component's props. Check the `name` and editor preview template in the block metadata.
2. Add or update the block-name entry in ComponentRouter. A PHP registration alone does not select a Vue renderer.
3. If data comes from an API or a WordPress query, follow the helper convention and write to the fields the Vue component reads. Preserve the manual-data branch and decide what the component should display if the provider returns an empty list.
4. For nested blocks, test the parent and children on both page templates. When modifying required fields, check the editor rule set and conditional fields. Add or update the story to cover the public props and interactions.

Example chain · [`resources/js/components/Carousel/acf/block.json`](files/resources/js/components/Carousel/acf/block.json.md), [`resources/js/components/Carousel/acf/fields.php`](files/resources/js/components/Carousel/acf/fields.php.md), [`resources/js/components/Carousel/acf/get_remote_data.php`](files/resources/js/components/Carousel/acf/get_remote_data.php.md), [`resources/js/components/Carousel/Carousel.vue`](files/resources/js/components/Carousel/Carousel.vue.md)

## Block contract

`parse_blocks()` reads stored block markup. For ACF, the page template sets temporary metadata, reads formatted fields with `get_fields()`, then resets ACF metadata. Headings retain HTML. Classic and HTML blocks receive markup, and core embeds can be resolved with `wp_oembed_get()`. Nested groups flatten into the outer group's `attrs.data.blocks`. Advanced accordion panels keep their own child block lists. The sidebar template adds People Grid preparation and other context. Keep the default and sidebar paths aligned when changing the block contract. [`page.php`](files/page.php.md), [`page_with-sidebar.php`](files/page_with-sidebar.php.md), [`resources/js/components/Group/Group.vue`](files/resources/js/components/Group/Group.vue.md), [`resources/js/components/AdvancedAccordion/AdvancedAccordion.vue`](files/resources/js/components/AdvancedAccordion/AdvancedAccordion.vue.md)

## Loading

The router starts the first block, selected hero and navigation blocks, and the second-position Carousel on desktop immediately. Other imports are triggered near the viewport, with a larger desktop observation margin. The next import can also be queued when the preceding block loads. Placeholder heights and priority media props address perceived performance. This policy defers Vue code, while PHP enrichment still occurs during page preparation. Actual chunk transfer depends on overlapping imports and the built manifest. [`resources/js/components/ComponentRouter/ComponentRouter.vue`](files/resources/js/components/ComponentRouter/ComponentRouter.vue.md), [`resources/js/components/LazyBlockWrapper/LazyBlockWrapper.vue`](files/resources/js/components/LazyBlockWrapper/LazyBlockWrapper.vue.md), [`helpers/preload_assets.php`](files/helpers/preload_assets.php.md)
