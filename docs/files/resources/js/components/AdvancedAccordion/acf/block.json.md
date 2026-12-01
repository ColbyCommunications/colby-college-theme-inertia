# block.json

**Source** · `resources/js/components/AdvancedAccordion/acf/block.json`  
**Category** · Block registration  
**Size** · 21 source lines

Declares the Gutenberg editor block `acf/advanced-accordion` for the AdvancedAccordion subsystem.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

| Key | Declared value |
| --- | --- |
| `name` | `"acf/advanced-accordion"` |
| `title` | `"Advanced Accordion"` |
| `category` | `"layout"` |
| `description` | `"A custom accordion block."` |
| `supports` | `{"align": false, "anchor": true, "mode": false, "jsx": true}` |
| `allowedBlocks` | `["acf/advanced-accordion-panel"]` |
| `providesContext` | `{"acf/fields": "data"}` |
| `acf` | `{"mode": "preview", "renderTemplate": "template.php"}` |
## Related source

- [`resources/js/components/AdvancedAccordion/acf/advanced-accordion.js`](advanced-accordion.js.md)
- [`resources/js/components/AdvancedAccordion/acf/fields.php`](fields.php.md)
- [`resources/js/components/AdvancedAccordion/acf/template.php`](template.php.md)
