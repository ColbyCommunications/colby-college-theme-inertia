# Security and reliability

[Documentation home](README.md) · [Source index](15-file-index.md)

| Area | Source evidence | Maintenance action |
|---|---|---|
| Directory import | The callback reads and decodes files before reconciliation. The deletion branch permanently removes unmatched published posts and their thumbnail attachments. | Validate both files and minimum expected record counts before any mutation. Keep backups and rehearse restoration before changing feeds. |
| Source-embedded SFTP login | The photo sync passes literal credentials to the SFTP client. Values are omitted here. | Treat the credentials as exposed. Rotate them if active and move them to deployment-managed secret storage. |
| Directory identity | The profile form maps SAML attributes to a person and writes WordPress metadata. | Verify correct identity matching, session lifetime, and access controls with controlled accounts. Treat profiles and feed files as sensitive personal data. |
| Shared Inertia props | A logged-in request can include ID, display name, email and roles. | Verify private or bypass caching for personalized responses and correct handling of Inertia response variants. |
| HTML rendering | Templates and Vue components pass through editor, embed and selected remote HTML. | Inventory HTML trust boundaries. Review server sanitization with a strict allowlist where upstream markup is rendered. An editor paste policy covers only the editor path. |
| Cloudflare purge | Theme hooks read credential options and call a fixed zone endpoint. The helper captures the cURL output without reporting its status. | Review credential scope, storage and rotation. Record success and failure without logging credential values. |

Evidence · [`directory_sync.php`](files/directory_sync.php.md), [`directory_form_auth.php`](files/directory_form_auth.php.md), [`functions.php`](files/functions.php.md), [`page.php`](files/page.php.md), [`resources/js/components/Carousel/acf/get_remote_data.php`](files/resources/js/components/Carousel/acf/get_remote_data.php.md), [`resources/js/components/Html/Html.vue`](files/resources/js/components/Html/Html.vue.md)

**Requires verification** · production plugin access policies, session settings, upstream feed validation, credential rotation, deployed dependency versions and cache rules. This review is based on static source evidence.
