# Operations and troubleshooting

[Documentation home](README.md) · [Source index](15-file-index.md)

| Symptom | Check first |
|---|---|
| Header or breadcrumbs are stale | Menu assignment, cached transients, and whether save/invalidation hooks ran |
| News list is empty | Block API selection, helper mapping, upstream HTTP response and server transient |
| People count drops unexpectedly | Input feed completeness, cron timing, deletion effects and backup availability |
| Profile update shows no person | SAML source configuration, identity mapping, session state and form ID |
| iframe collapses or shows blank | Query parameter, plugin availability, iframe document response, same-origin message source and browser console |
| Vue fails after a release | Manifest/asset consistency, configured theme base, cached HTML and chunk availability |
| Storybook loads but misses assets | GitHub Pages branch path and `STORYBOOK_BASE` |

Evidence · [`functions.php`](files/functions.php.md), [`directory_sync.php`](files/directory_sync.php.md), [`directory_form_auth.php`](files/directory_form_auth.php.md), [`inc/iframe-embeds/tablepress.php`](files/inc/iframe-embeds/tablepress.php.md), [`.github/workflows/storybook.yml`](files/.github/workflows/storybook.yml.md)

Menu and breadcrumb transients use a 12-hour TTL and corresponding WordPress invalidation hooks. Directory sync targets a daily WordPress cron event. Check feed health before running a reconciliation because it can delete records and media. Keep WordPress database and uploads backups together for recovery. The repository contains no documented operational monitoring, service-level targets or restore runbook.
