# block.json

**Source** · `resources/js/components/AdvancedAccordionPanel/acf/block.json`  
**Category** · Block registration  
**Size** · 29 source lines

Declares the Gutenberg editor block `acf/advanced-accordion-panel` for the AdvancedAccordionPanel subsystem.

[Subsystem guide](../../../../../../07-runtime.md) · [Source index](../../../../../../15-file-index.md)

| Key | Declared value |
| --- | --- |
| `name` | `"acf/advanced-accordion-panel"` |
| `title` | `"Panel"` |
| `category` | `"layout"` |
| `description` | `"A custom accordion panel block."` |
| `supports` | `{"align": false, "anchor": true, "mode": false, "jsx": true}` |
| `parent` | `["acf/advanced-accordion"]` |
| `allowedBlocks` | `["acf/paragraph", "acf/image", "acf/image-text", "acf/heading", "acf/table", "acf/embed", "core/embed"]` |
| `usesContext` | `["acf/fields"]` |
| `acf` | `{"mode": "preview", "renderTemplate": "template.php"}` |
## Related source

- [`resources/js/components/AdvancedAccordionPanel/acf/fields.php`](fields.php.md)
- [`resources/js/components/AdvancedAccordionPanel/acf/template.php`](template.php.md)
