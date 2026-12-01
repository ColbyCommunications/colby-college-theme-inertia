# ComponentRouter.vue

**Source** · `resources/js/components/ComponentRouter/ComponentRouter.vue`  
**Category** · Vue component  
**Size** · 256 source lines

Renders the component router interface in the ComponentRouter subsystem.

[Subsystem guide](../../../../../02-architecture.md) · [Source index](../../../../../15-file-index.md)

## Behavior

### Runtime behavior

`getComponentProps` adapts a processed block into Vue inputs. It includes its raw attributes and HTML alongside the formatted data. `isEager` checks block position, hero or navigation type, and the mobile exception for Carousel. `getRootMargin` provides the distance from the viewport at which loading may start. `preloadNext` schedules the following import on browser idle or a timer.

## Function declarations

| Function | Parameters | Declared return | Line |
| --- | --- | --- | --- |
| `updateIsMobile` | None | Implicit | 34 |
| `getLoader` | `blockName` | Implicit | 113 |
| `getBlockKey` | `item, index` | Implicit | 117 |
| `isHeroMediaBlock` | `blockName` | Implicit | 121 |
| `getFirstHeroMediaBlockIndex` | None | Implicit | 125 |
| `isPriorityMediaBlock` | `item, index` | Implicit | 131 |
| `getComponentProps` | `item, index` | Implicit | 137 |
| `isEager` | `item, index` | Implicit | 147 |
| `getRootMargin` | `item, index` | Implicit | 165 |
| `getPlaceholderHeight` | `item` | Implicit | 181 |
| `preloadNext` | `nextIndex` | Implicit | 239 |

## Imported packages

`vue`

## Declared props

| Prop | Type | Default | Required |
| --- | --- | --- | --- |
| `components` | Array | See declaration |  |

## Reactive state

`isMobile` (ref)

## Rendering and lifecycle

Source indicators · mount hook, cleanup hook.

## Related source

- [`resources/js/components/Accordion/Accordion.vue`](../Accordion/Accordion.vue.md)
- [`resources/js/components/AdvancedAccordion/AdvancedAccordion.vue`](../AdvancedAccordion/AdvancedAccordion.vue.md)
- [`resources/js/components/ArticleGrid/ArticleGrid.vue`](../ArticleGrid/ArticleGrid.vue.md)
- [`resources/js/components/ArticleSection/ArticleSection.vue`](../ArticleSection/ArticleSection.vue.md)
- [`resources/js/components/BlockQuote/BlockQuote.vue`](../BlockQuote/BlockQuote.vue.md)
- [`resources/js/components/BorderedArticleRow/BorderedArticleRow.vue`](../BorderedArticleRow/BorderedArticleRow.vue.md)
- [`resources/js/components/Carousel/Carousel.vue`](../Carousel/Carousel.vue.md)
- [`resources/js/components/Classic/Classic.vue`](../Classic/Classic.vue.md)
- [`resources/js/components/CollageSection/CollageSection.vue`](../CollageSection/CollageSection.vue.md)
- [`resources/js/components/ContextArticleGrid/ContextArticleGrid.vue`](../ContextArticleGrid/ContextArticleGrid.vue.md)
- [`resources/js/components/ContextSection/ContextSection.vue`](../ContextSection/ContextSection.vue.md)
- [`resources/js/components/DarkInterstitial/DarkInterstitial.vue`](../DarkInterstitial/DarkInterstitial.vue.md)
- [`resources/js/components/Embed/Embed.vue`](../Embed/Embed.vue.md)
- [`resources/js/components/EndpointFilter/EndpointFilter.vue`](../EndpointFilter/EndpointFilter.vue.md)
- [`resources/js/components/FactsFigures/FactsFigures.vue`](../FactsFigures/FactsFigures.vue.md)
- [`resources/js/components/FeaturedEvents/FeaturedEvents.vue`](../FeaturedEvents/FeaturedEvents.vue.md)
- [`resources/js/components/FeaturedPost/FeaturedPost.vue`](../FeaturedPost/FeaturedPost.vue.md)
- [`resources/js/components/FullBleedHero/FullBleedHero.vue`](../FullBleedHero/FullBleedHero.vue.md)
- [`resources/js/components/FullBleedImage/FullBleedImage.vue`](../FullBleedImage/FullBleedImage.vue.md)
- [`resources/js/components/GravityForm/GravityForm.vue`](../GravityForm/GravityForm.vue.md)
- [`resources/js/components/Group/Group.vue`](../Group/Group.vue.md)
- [`resources/js/components/Heading/Heading.vue`](../Heading/Heading.vue.md)
- [`resources/js/components/Hero/Hero.vue`](../Hero/Hero.vue.md)
- [`resources/js/components/HomeHero/HomeHero.vue`](../HomeHero/HomeHero.vue.md)
- [`resources/js/components/HomeSection/HomeSection.vue`](../HomeSection/HomeSection.vue.md)
- [`resources/js/components/Html/Html.vue`](../Html/Html.vue.md)
- [`resources/js/components/HwImageSection/HwImageSection.vue`](../HwImageSection/HwImageSection.vue.md)
- [`resources/js/components/IconSection/IconSection.vue`](../IconSection/IconSection.vue.md)
- [`resources/js/components/Image/Image.vue`](../Image/Image.vue.md)
- [`resources/js/components/ImageGrid/ImageGrid.vue`](../ImageGrid/ImageGrid.vue.md)
- [`resources/js/components/ImageText/ImageText.vue`](../ImageText/ImageText.vue.md)
- [`resources/js/components/InsetWidget/InsetWidget.vue`](../InsetWidget/InsetWidget.vue.md)
- [`resources/js/components/IntroContext/IntroContext.vue`](../IntroContext/IntroContext.vue.md)
- [`resources/js/components/LazyBlockWrapper/LazyBlockWrapper.vue`](../LazyBlockWrapper/LazyBlockWrapper.vue.md)
- [`resources/js/components/ListBlockGrid/ListBlockGrid.vue`](../ListBlockGrid/ListBlockGrid.vue.md)
- [`resources/js/components/ListContext/ListContext.vue`](../ListContext/ListContext.vue.md)
- [`resources/js/components/ListSection/ListSection.vue`](../ListSection/ListSection.vue.md)
- [`resources/js/components/MediaAside/MediaAside.vue`](../MediaAside/MediaAside.vue.md)
- [`resources/js/components/MediaContext/MediaContext.vue`](../MediaContext/MediaContext.vue.md)
- [`resources/js/components/MediaContextSection/MediaContextSection.vue`](../MediaContextSection/MediaContextSection.vue.md)
- [`resources/js/components/OverlayHero/OverlayHero.vue`](../OverlayHero/OverlayHero.vue.md)
- [`resources/js/components/OverlayWideImage/OverlayWideImage.vue`](../OverlayWideImage/OverlayWideImage.vue.md)
- [`resources/js/components/Paragraph/Paragraph.vue`](../Paragraph/Paragraph.vue.md)
- [`resources/js/components/PdfEmbed/PdfEmbed.vue`](../PdfEmbed/PdfEmbed.vue.md)
- [`resources/js/components/PeopleGrid/PeopleGrid.vue`](../PeopleGrid/PeopleGrid.vue.md)
- [`resources/js/components/RelatedContent/RelatedContent.vue`](../RelatedContent/RelatedContent.vue.md)
- [`resources/js/components/RelatedSection/RelatedSection.vue`](../RelatedSection/RelatedSection.vue.md)
- [`resources/js/components/SectionNav/SectionNav.vue`](../SectionNav/SectionNav.vue.md)
- [`resources/js/components/StatGroup/StatGroup.vue`](../StatGroup/StatGroup.vue.md)
- [`resources/js/components/Table/Table.vue`](../Table/Table.vue.md)
- [`resources/js/components/TablePress/TablePress.vue`](../TablePress/TablePress.vue.md)
- [`resources/js/components/TableSection/TableSection.vue`](../TableSection/TableSection.vue.md)
- [`resources/js/components/TestimonialCarousel/TestimonialCarousel.vue`](../TestimonialCarousel/TestimonialCarousel.vue.md)
