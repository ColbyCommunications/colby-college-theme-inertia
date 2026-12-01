# package.json

**Source** · `package.json`  
**Category** · Dependency manifest  
**Size** · 61 source lines

Declares frontend dependencies, development tools and npm scripts.

[Subsystem guide](../04-dependencies-build.md) · [Source index](../15-file-index.md)

### `dependencies`

| Name | Constraint or command |
| --- | --- |
| `@embedpdf/vue-pdf-viewer` | `^2.7.0` |
| `@fontsource-variable/libre-franklin` | `^5.2.8` |
| `@fontsource-variable/noto-sans` | `^5.2.10` |
| `@fontsource/material-symbols-sharp` | `^5.2.40` |
| `@glidejs/glide` | `3.6.0` |
| `@inertiajs/progress` | `^0.2.7` |
| `@inertiajs/vue3` | `^1.0.0` |
| `algoliasearch` | `^5.52.1` |
| `axios` | `^1.12.2` |
| `fuse.js` | `^7.1.0` |
| `gsap` | `^3.13.0` |
| `hls.js` | `^1.6.16` |
| `moment` | `^2.30.1` |
| `sass` | `^1.93.2` |
| `vue` | `^3.4.0` |
| `vue-final-modal` | `^3.4.10` |
| `vue-instantsearch` | `^4.26.2` |
| `vue3-toastify` | `^0.2.8` |
| `waypoints` | `^4.0.1` |
| `youtube-player` | `^5.6.0` |
| `yt-player` | `^3.6.1` |

### `devDependencies`

| Name | Constraint or command |
| --- | --- |
| `@chromatic-com/storybook` | `^5.0.0` |
| `@storybook/addon-a11y` | `^10.2.0` |
| `@storybook/addon-docs` | `^10.2.0` |
| `@storybook/addon-viewport` | `^9.0.8` |
| `@storybook/addon-vitest` | `^10.2.0` |
| `@storybook/vue3-vite` | `^10.2.0` |
| `@tailwindcss/forms` | `^0.5.10` |
| `@tailwindcss/postcss` | `^4.1.13` |
| `@tailwindcss/typography` | `^0.5.19` |
| `@tailwindcss/vite` | `^4.1.14` |
| `@vitejs/plugin-vue` | `^6.0.1` |
| `@vitest/browser-playwright` | `^4.0.18` |
| `@vitest/coverage-v8` | `^4.0.18` |
| `autoprefixer` | `^10.4.21` |
| `laravel-vite-plugin` | `^2.0.0` |
| `playwright` | `^1.58.0` |
| `postcss` | `^8.5.6` |
| `prettier` | `^3.6.2` |
| `prettier-plugin-tailwindcss` | `^0.7.1` |
| `storybook` | `^10.2.0` |
| `tailwindcss` | `^4.1.13` |
| `vite` | `^7.0.0` |
| `vite-bundle-visualizer` | `^1.2.1` |
| `vite-svg-loader` | `^5.1.0` |
| `vitest` | `^4.0.18` |

### `scripts`

| Name | Constraint or command |
| --- | --- |
| `dev` | `vite` |
| `build` | `vite build` |
| `preview` | `vite preview` |
| `storybook` | `storybook dev -p 6006` |
| `build-storybook` | `storybook build -o storybook-static && touch storybook-static/.nojekyll` |
| `test:storybook` | `vitest --project storybook --no-file-parallelism` |
