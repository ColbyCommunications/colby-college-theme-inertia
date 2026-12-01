# Gaps and next steps

[Documentation home](README.md) · [Source index](15-file-index.md)

1. **Remove source-embedded credentials.** Verify the deployment status of the SFTP login values, rotate active credentials and externalize their configuration. [`directory_sync.php`](files/directory_sync.php.md)
2. **Protect directory reconciliation.** Validate input before the delete phase, add a dry-run report, and verify backup recovery. [`directory_sync.php`](files/directory_sync.php.md)
3. **Check personalized response caching.** Exercise initial HTML and Inertia navigation as logged-out and logged-in users behind the deployed cache. [`functions.php`](files/functions.php.md)
4. **Define fixtures across page types.** Capture expected props for nested groups, advanced accordion, remote failure, and People Grid. Use them to guide sharing logic between the two page templates. [`page.php`](files/page.php.md), [`page_with-sidebar.php`](files/page_with-sidebar.php.md), [`single.php`](files/single.php.md)
5. **Verify deployment prerequisites.** Record tested PHP, WordPress, Node and plugin versions and the SAML and Vite proxy setup. Add build artifact and manifest checks to release validation. [`composer.json`](files/composer.json.md), [`vite.config.js`](files/vite.config.js.md), [`.github/workflows/storybook.yml`](files/.github/workflows/storybook.yml.md)
6. **Add operational signals.** Track reconciliation counts, feed failures and Cloudflare purge results. Keep logs clear of credentials and personal data. [`directory_sync.php`](files/directory_sync.php.md), [`functions.php`](files/functions.php.md)

**Not present** · WordPress environment, deployment manifests, directory feed data, active SAML metadata/configuration, compiled theme assets, and repository history. Features depending on those items require runtime verification.
