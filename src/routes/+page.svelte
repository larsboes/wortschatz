<script lang="ts">
	import PageMeta from '#lib/PageMeta.svelte';
	import { resolve } from '$app/paths';
	import { entryAnchor, matches } from '#lib/search.ts';

	let { data } = $props();

	const LIMIT = 50;
	let query = $state('');
	const results = $derived(query.trim() ? data.entries.filter((e) => matches(e, query)) : []);
	const totalEntries = $derived(data.decks.reduce((sum, d) => sum + d.count, 0));
</script>

<PageMeta
	title="Wortschatz · Ausdrücke und Dialekte auf Deutsch"
	description="Wörter, Ausdrücke und Dialekte, die ich auf Reisen und im Alltag sammle – immer mit Deutsch als Ziel."
/>

<main class="wide">
	<header class="page-head">
		<span class="eyebrow mono">{data.decks.length} Listen · {totalEntries} Einträge</span>
		<h1>Wortschatz</h1>
		<p class="lead muted">
			Wörter, Ausdrücke und Dialekte, die ich auf Reisen und im Alltag sammle – immer mit Deutsch
			als Ziel.
		</p>

		<div class="search-wrap">
			<input
				type="search"
				placeholder="In allen {totalEntries} Einträgen suchen…"
				bind:value={query}
				aria-label="In allen Listen suchen"
			/>
		</div>
	</header>

	{#if query.trim()}
		<section class="section">
			<div class="section-head">
				<h2>Suchergebnisse</h2>
				<span class="mono muted">
					{results.length} Treffer{results.length > LIMIT ? ` (erste ${LIMIT})` : ''}
				</span>
			</div>

			{#if results.length === 0}
				<div class="empty-card">
					<p class="muted">Keine Treffer für „{query}“.</p>
				</div>
			{:else}
				<div class="results-grid">
					{#each results.slice(0, LIMIT) as e (e.deck + e.id)}
						<a class="result-card" href={resolve('/[lang]', { lang: e.deck }) + '#' + entryAnchor(e.id)}>
							<div class="result-top">
								<span class="flag" aria-hidden="true">{e.flag}</span>
								<span class="mono muted">{e.deck}</span>
							</div>
							<strong class="term" lang={e.deck}>{e.term}</strong>
							<span class="de">{e.de}</span>
						</a>
					{/each}
				</div>
			{/if}
		</section>
	{:else}
		<section class="section">
			<div class="decks-grid">
				{#each data.decks as deck (deck.code)}
					<a class="deck-card" href={resolve('/[lang]', { lang: deck.code })}>
						<div class="deck-top">
							<span class="flag" aria-hidden="true">{deck.flag}</span>
							<span class="count-pill mono">{deck.count}</span>
						</div>

						<div class="deck-body">
							<h2 lang={deck.code}>{deck.language}</h2>
							<p class="muted">→ {deck.target}</p>
						</div>

						<span class="deck-cta">Liste &amp; Üben →</span>
					</a>
				{/each}
			</div>
		</section>
	{/if}
</main>

<style>
	.page-head {
		text-align: center;
		max-width: 42rem;
		margin: 0 auto;
		padding: 1.5rem 0 2.25rem;
	}

	.eyebrow {
		display: inline-block;
		color: var(--accent);
		background: var(--accent-soft);
		padding: 0.25rem 0.75rem;
		border-radius: var(--radius-pill);
		margin-bottom: 0.75rem;
	}

	.lead {
		margin: 0.5rem 0 1.5rem;
		font-size: 1.05rem;
	}

	.search-wrap input[type='search'] {
		width: 100%;
		padding: 0.85rem 1.25rem;
		background: var(--glass);
		backdrop-filter: blur(12px);
		border: 1px solid var(--line);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-sm);
		transition:
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	.search-wrap input[type='search']:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 4px rgb(13 148 136 / 0.12);
	}

	.section {
		padding-top: 0.5rem;
	}

	.section-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.decks-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.1rem;
	}

	.deck-card {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 1.35rem;
		padding: 1.5rem;
		background: var(--glass);
		backdrop-filter: blur(16px);
		border: 1px solid var(--line);
		border-radius: var(--radius-bento);
		box-shadow: var(--shadow-sm);
		text-decoration: none;
		transition:
			transform 0.2s ease,
			border-color 0.2s ease,
			box-shadow 0.2s ease;
	}

	.deck-card:hover {
		transform: translateY(-3px);
		border-color: rgb(13 148 136 / 0.35);
		box-shadow: var(--shadow-md);
	}

	.deck-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.flag {
		font-size: 2rem;
		line-height: 1;
	}

	.count-pill {
		padding: 0.22rem 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 500;
	}

	.deck-body h2 {
		margin: 0;
		font-size: 1.35rem;
	}

	.deck-body p {
		margin: 0.2rem 0 0;
		font-size: 0.92rem;
	}

	.deck-cta {
		font-size: 0.88rem;
		font-weight: 500;
		color: var(--accent);
	}

	.results-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.85rem;
	}

	.result-card {
		display: grid;
		gap: 0.3rem;
		padding: 1.1rem 1.25rem;
		background: var(--glass);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		text-decoration: none;
		box-shadow: var(--shadow-sm);
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}

	.result-card:hover {
		border-color: var(--accent);
		transform: translateY(-1px);
	}

	.result-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.result-top .flag {
		font-size: 1.25rem;
	}

	.term {
		font-size: 1.12rem;
		font-weight: 600;
	}

	.de {
		color: var(--accent);
		font-size: 0.94rem;
	}

	.empty-card {
		padding: 2rem;
		text-align: center;
		background: var(--surface);
		border: 1px solid var(--line);
		border-radius: var(--radius-bento);
	}

	@media (max-width: 820px) {
		.decks-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 560px) {
		.decks-grid,
		.results-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
