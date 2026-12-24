<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import { REPO, SITE_ORIGIN, SITE_TITLE } from '#lib/site.ts';
	import { syncSchemeAcrossTabs, toggleScheme } from '#lib/theme.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	$effect(syncSchemeAcrossTabs);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="site-header">
	<div class="header-inner">
		<a class="home" href={resolve('/')}>
			<span class="dot" aria-hidden="true"></span>
			<span>{SITE_TITLE}</span>
		</a>

		<!-- Both states are in the markup; CSS shows the one that fits the scheme on screen,
		     so the button is right before hydration and without JS. -->
		<button type="button" class="theme-btn" onclick={toggleScheme}>
			<span class="when-light">
				<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
				</svg>
				<span class="sr-only">Dunkles Design</span>
			</span>
			<span class="when-dark">
				<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
				</svg>
				<span class="sr-only">Helles Design</span>
			</span>
		</button>
	</div>
</header>

{@render children()}

<footer>
	<div class="footer-inner">
		<span class="mono muted">Wortschatz von Lars Boes</span>
		<div class="footer-links">
			<a href={SITE_ORIGIN}>Website</a>
			<a href={REPO}>GitHub</a>
		</div>
	</div>
</footer>

<style>
	.site-header {
		/* Own transition group, so the header does not cross-fade with the page. */
		view-transition-name: site-header;
		position: sticky;
		top: 0;
		z-index: 40;
		background: var(--header-bg);
		backdrop-filter: saturate(180%) blur(20px);
		border-bottom: 1px solid var(--line);
	}

	.header-inner {
		max-width: 66rem;
		margin: 0 auto;
		padding: 0.8rem 1.25rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
	}

	.home {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		text-decoration: none;
		font-size: 0.98rem;
	}

	.dot {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--accent);
	}

	.theme-btn {
		display: inline-grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		padding: 0;
		border-radius: 50%;
		border: 1px solid var(--line);
		background: var(--surface-card);
		color: var(--muted);
		font-size: 0.95rem;
		transition:
			border-color 0.15s ease,
			color 0.15s ease;
	}

	.theme-btn:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	.theme-btn > span {
		display: flex;
	}

	/* Scheme on screen is dark: system dark without a light override, or a dark override. */
	.theme-btn > .when-dark {
		display: none;
	}
	@media (prefers-color-scheme: dark) {
		:global(:root:not(:has(> head > meta[name='color-scheme'][content='light']))) .when-light {
			display: none;
		}
		:global(:root:not(:has(> head > meta[name='color-scheme'][content='light']))) .when-dark {
			display: flex;
		}
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .when-light {
		display: none;
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .when-dark {
		display: flex;
	}

	footer {
		max-width: 66rem;
		margin: 0 auto;
		padding: 0 1.25rem 2.75rem;
	}

	.footer-inner {
		border-top: 1px solid var(--line);
		padding-top: 1.35rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		font-size: 0.84rem;
		color: var(--muted);
	}

	.footer-links a {
		text-decoration: none;
	}

	.footer-links a:hover {
		color: var(--accent);
	}
</style>
