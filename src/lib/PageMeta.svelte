<script lang="ts">
	// Title, description, canonical URL and link-preview tags (Open Graph) for one page.
	import { page } from '$app/state';
	import { SITE_ORIGIN, SITE_TITLE } from '#lib/site.ts';

	let { title, description }: { title: string; description: string } = $props();

	const url = $derived(new URL(page.url.pathname, SITE_ORIGIN).href);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_TITLE} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta name="twitter:card" content="summary" />
</svelte:head>
