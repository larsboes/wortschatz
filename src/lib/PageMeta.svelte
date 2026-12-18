<script lang="ts">
	// Title, description, canonical URL and link-preview tags (Open Graph, X) for one page.
	import { page } from '$app/state';
	import { photoUrl } from '#lib/photos.ts';
	import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '#lib/site.ts';

	let {
		title,
		description = SITE_DESCRIPTION,
		photo = 'nyc-central-park.jpg'
	}: {
		title: string;
		description?: string;
		/** File name in src/lib/assets/trips/ for the preview image. */
		photo?: string;
	} = $props();

	const url = $derived(new URL(page.url.pathname, SITE_URL).href);
	const image = $derived(new URL(photoUrl(photo), SITE_URL).href);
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
	<meta property="og:image" content={image} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
