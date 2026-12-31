import { defineConfig } from 'astro/config'
import { copyFile } from 'node:fs/promises'

export default defineConfig({
  site: 'https://mrunalpuram.github.io',
  output: 'static',
  // Accept old bookmarks with or without the slash. Build directory indexes.
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [{
    name: 'legacy-about-url',
    hooks: {
      // The old site linked both /about/ and /about.html.
      'astro:build:done': ({ dir }) =>
        copyFile(new URL('about/index.html', dir), new URL('about.html', dir)),
    },
  }],
})
