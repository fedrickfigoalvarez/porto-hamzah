// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	site: 'https://porto-hamzah.vercel.app',
	build: {
		// CSS hanya ~7 KB terkompresi; inline menghilangkan request render-blocking.
		inlineStylesheets: 'always',
	},
	integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
	vite: {
		plugins: [tailwindcss()],
	},
});
