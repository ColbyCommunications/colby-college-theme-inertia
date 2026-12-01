# Configuration reference

[Documentation home](README.md) · [Source index](15-file-index.md)

| Name or location | Meaning |
|---|---|
| `LANDO`, `PRIMARY_DOMAIN` | Theme emits the primary host into `window.colby`; the fallback uses the home host outside Lando |
| `window.colby.DISABLE_ANIMATIONS` | Bot-dependent runtime flag used by selected components |
| `STORYBOOK_BASE` | Production Storybook asset base, defaults to `./` |
| `/vite/`, 5173, WSS 443 | Dev server base, port and public hot-reload endpoint |
| `dist/.vite/manifest.json` | Production module and CSS entry lookup |
| WordPress menu locations | `main`, `utility`, `footer`, `action`, `people`, `social` enter shared props |
| Theme Customizer settings | Logos, logo styles, footer and utility variants, custom action settings and search indexes |
| ACF options | Site alert, address and phone joined to the site payload |
| Cloudflare option keys | `cloudflare_api_email` and `cloudflare_api_key`; values are private |
| `default-sp` and form 12 | Directory SAML source and Gravity Forms hook target |
| `WP_CONTENT_DIR/directory_data/` | Directory and course feed file location |

Evidence · [`functions.php`](files/functions.php.md), [`vite.config.js`](files/vite.config.js.md), [`.storybook/main.js`](files/.storybook/main.js.md), [`directory_sync.php`](files/directory_sync.php.md), [`directory_form_auth.php`](files/directory_form_auth.php.md)
