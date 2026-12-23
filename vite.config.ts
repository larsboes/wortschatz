import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			prerender: {
				// /notes/[slug] has no pages while every note is a draft. Any other unseen route fails the build.
				handleUnseenRoutes: ({ routes, message }) => {
					if (routes.some((r) => r !== '/notes/[slug]')) throw new Error(message);
				}
			}
		})
	]
});
