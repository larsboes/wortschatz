import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// GitHub Pages shows 404.html for an unknown address.
			adapter: adapter({ fallback: '404.html' }),
			// GitHub Pages serves a project site below its repository name.
			paths: { base: '/wortschatz' }
		})
	]
});
