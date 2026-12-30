import nodeAdapter from '@sveltejs/adapter-node';
import staticAdapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

const target = process.env.DEPLOY_TARGET ?? 'app';

if (target !== 'app' && target !== 'marketing') {
	throw new Error(
		`Invalid DEPLOY_TARGET="${target}". Must be "app" or "marketing".`
	);
}

const isMarketing = target === 'marketing';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			extensions: ['.svelte', '.svx'],
			preprocess: [vitePreprocess(), mdsvex({ extensions: ['.svx'] })],
			files: {
				routes: `src/routes-${target}`
			},
			adapter: isMarketing
				? staticAdapter({
						pages: 'build',
						assets: 'build',
						fallback: undefined,
						strict: true
					})
				: nodeAdapter({
						out: 'build'
					}),
			csrf: {
				trustedOrigins: ['*']
			}
		})
	]
});
