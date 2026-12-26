import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import unocss from 'unocss/astro';
import { voidPlugin } from 'void';

export default defineConfig({
	adapter: cloudflare({
		configPath: './.void-wrangler.jsonc',
		imageService: 'compile',
	}),
	base: '/',
	fonts: [
		{
			cssVariable: '--font-roboto-condensed',
			name: 'Roboto Condensed',
			options: {
				variants: [
					{
						src: ['@fontsource/roboto-condensed/files/roboto-condensed-latin-300-normal.woff2'],
						style: 'normal',
						weight: 300,
					},
					{
						src: ['@fontsource/roboto-condensed/files/roboto-condensed-latin-400-normal.woff2'],
						style: 'normal',
						weight: 400,
					},
				],
			},
			provider: fontProviders.local(),
		},
		{
			cssVariable: '--font-roboto-slab',
			name: 'Roboto Slab',
			options: {
				variants: [
					{
						src: ['@fontsource/roboto-slab/files/roboto-slab-latin-300-normal.woff2'],
						style: 'normal',
						weight: 300,
					},
					{
						src: ['@fontsource/roboto-slab/files/roboto-slab-latin-400-normal.woff2'],
						style: 'normal',
						weight: 400,
					},
				],
			},
			provider: fontProviders.local(),
		},
	],
	output: 'static',
	integrations: [
		unocss(),
		sitemap(),
	],
	prefetch: {
		defaultStrategy: 'tap',
		prefetchAll: true,
	},
	trailingSlash: 'never',
	session: false,
	vite: {
		plugins: [
			voidPlugin(),
		],
	},
});
