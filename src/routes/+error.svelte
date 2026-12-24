<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} · Wortschatz</title>
</svelte:head>

<main>
	<h1>{page.status === 404 ? 'Nicht gefunden' : 'Fehler'}</h1>
	<p class="muted">
		{page.status === 404 ? 'Diese Seite oder Sprache gibt es hier nicht.' : page.error?.message}
	</p>
	<p><a href={resolve('/')}>Zu allen Listen</a></p>
</main>
