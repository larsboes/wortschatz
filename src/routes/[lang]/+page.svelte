<script lang="ts">
	import PageMeta from '#lib/PageMeta.svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { PRIORITIES, TYPES } from '#lib/wortschatz.ts';
	import { Progress, MAX_BOX } from '#lib/progress.svelte.ts';
	import Practice from '#lib/Practice.svelte';
	import GitHub from '#lib/icons/GitHub.svelte';
	import Speak from '#lib/Speak.svelte';
	import { entryAnchor, matches } from '#lib/search.ts';
	import { REPO } from '#lib/site.ts';

	let { data } = $props();
	const deck = $derived(data.deck);
	/** Entry anchor in the URL, e.g. from a search result. `:target` misses client-side jumps. */
	const hash = $derived(page.url.hash.slice(1));

	const TYPE_LABEL: Record<string, string> = {
		word: 'Wort',
		phrase: 'Ausdruck',
		question: 'Frage',
		sentence: 'Satz'
	};

	const PRIORITY_LABEL: Record<number, string> = { 1: 'Top', 2: 'Umgangssprache', 3: 'Basis' };

	let query = $state('');
	let priority = $state<number | null>(null);
	let type = $state<string | null>(null);
	let tags = $state<string[]>([]);
	let mode = $state<'list' | 'practice'>('list');
	let progress = $state<Progress | undefined>();

	$effect(() => {
		progress = new Progress(deck.code);
	});

	const allTags = $derived([...new Set(deck.entries.flatMap((e) => e.tags))].sort());
	const usedTypes = $derived(TYPES.filter((t) => deck.entries.some((e) => e.type === t)));

	const filtered = $derived.by(() => {
		return deck.entries.filter(
			(e) =>
				(!priority || e.priority === priority) &&
				(!type || e.type === type) &&
				(!tags.length || e.tags.some((t) => tags.includes(t))) &&
				matches(e, query)
		);
	});

	const toggleTag = (t: string) =>
		(tags = tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t]);
</script>

<PageMeta
	title="{deck.language} → {deck.target} · Wortschatz"
	description="{deck.entries.length} Einträge: {deck.language} → {deck.target}."
/>

<main class="wide">
	<a class="back mono" href={resolve('/')}>← Wortschatz</a>

	<header class="deck-head">
		<div class="deck-title">
			<span class="big-flag" aria-hidden="true">{deck.flag}</span>
			<div>
				<span class="mono muted">{deck.entries.length} Einträge · Ziel: {deck.target}</span>
				<h1 lang={deck.code}>{deck.language}</h1>
				{#if deck.links.length}
					<p class="sources muted">
						Mehr:
						{#each deck.links as l, i (l.url)}{#if i}, {/if}<a href={l.url} rel="noopener">{l.label}</a>{/each}
					</p>
				{/if}
			</div>
		</div>

		<div class="mode" role="group" aria-label="Ansicht wählen">
			<button aria-pressed={mode === 'list'} onclick={() => (mode = 'list')}>
				Liste
			</button>
			<button aria-pressed={mode === 'practice'} onclick={() => (mode = 'practice')}>
				Üben
			</button>
		</div>
	</header>

	<div class="filters-card">
		<input type="search" placeholder="In {deck.language} suchen…" bind:value={query} aria-label="Suchen" />
		<div class="chips">
			{#each PRIORITIES as p (p)}
				<button class="chip" aria-pressed={priority === p} onclick={() => (priority = priority === p ? null : p)}>
					{PRIORITY_LABEL[p]}
				</button>
			{/each}
			<span class="sep"></span>
			{#each usedTypes as t (t)}
				<button class="chip" aria-pressed={type === t} onclick={() => (type = type === t ? null : t)}>
					{TYPE_LABEL[t]}
				</button>
			{/each}
			{#if allTags.length}
				<span class="sep"></span>
				{#each allTags as t (t)}
					<button class="chip" aria-pressed={tags.includes(t)} onclick={() => toggleTag(t)}>#{t}</button>
				{/each}
			{/if}
		</div>
	</div>

	{#if mode === 'practice' && progress}
		<Practice entries={filtered} {progress} code={deck.code} language={deck.language} target={deck.target} speech={deck.speech} />
	{:else}
		<div class="list-bar">
			<span class="mono muted" role="status">{filtered.length} von {deck.entries.length} angezeigt</span>
		</div>

		<ul class="entries" role="list">
			{#each filtered as e (e.id)}
				<li class={['entry-card', { hit: hash === entryAnchor(e.id) }]} id={entryAnchor(e.id)}>
					<div class="head">
						<span class="term"><span lang={deck.code}>{e.term}</span>{#if deck.speech}<Speak text={e.term} lang={deck.speech} />{/if}</span>
						{#if progress && progress.box(e.id) > 0}
							<span class="level" role="img" aria-label="Fortschritt {progress.box(e.id)} von {MAX_BOX}">
								{'●'.repeat(progress.box(e.id))}{'○'.repeat(MAX_BOX - progress.box(e.id))}
							</span>
						{/if}
					</div>
					<div class="de">{e.de}</div>
					{#if e.literal}<div class="literal muted">wörtlich: {e.literal}</div>{/if}
					{#if e.note}<div class="note muted">{e.note}</div>{/if}
					{#if e.example}
						<div class="example"><i lang={deck.code}>{e.example.term}</i> — {e.example.de}</div>
					{/if}
					<div class="meta mono muted">
						{PRIORITY_LABEL[e.priority]} · {TYPE_LABEL[e.type]}
						{#if e.tags.length}· {e.tags.map((t) => `#${t}`).join(' ')}{/if}
					</div>
				</li>
			{/each}
		</ul>
		{#if !filtered.length}
			<p class="muted">Keine Einträge für diesen Filter.</p>
		{/if}
	{/if}

	<p class="edit muted">
		<a href="{REPO}/edit/main/content/wortschatz/{deck.code}.yaml">
			<GitHub /> Fehler gefunden oder Ergänzung? Auf GitHub bearbeiten
		</a>
	</p>
</main>

<style>
	.back {
		display: inline-block;
		margin-bottom: 1rem;
		color: var(--muted);
		text-decoration: none;
	}

	.back:hover {
		color: var(--accent);
	}

	.deck-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1.25rem;
		flex-wrap: wrap;
		margin-bottom: 1.5rem;
	}

	.deck-title {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.big-flag {
		font-size: 2.75rem;
		line-height: 1;
	}

	.deck-title h1 {
		margin: 0.1rem 0 0;
	}

	.sources {
		margin: 0.25rem 0 0;
		font-size: 0.88rem;
	}

	.mode {
		display: inline-flex;
		padding: 4px;
		background: var(--surface-soft);
		border: 1px solid var(--line);
		border-radius: var(--radius-pill);
	}

	.mode button {
		border: none;
		background: none;
		padding: 0.4rem 1.1rem;
		border-radius: var(--radius-pill);
		font-size: 0.88rem;
		font-weight: 500;
		color: var(--muted);
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.mode button[aria-pressed='true'] {
		background: var(--accent);
		color: var(--on-accent);
	}

	.filters-card {
		display: grid;
		gap: 0.8rem;
		padding: 1.1rem;
		background: var(--glass);
		backdrop-filter: blur(14px);
		border: 1px solid var(--line);
		border-radius: var(--radius-bento);
		box-shadow: var(--shadow-sm);
		margin-bottom: 1.4rem;
	}

	input[type='search'] {
		width: 100%;
		padding: 0.72rem 1rem;
		background: var(--surface-soft);
		border: 1px solid var(--line);
		border-radius: var(--radius-pill);
	}

	input[type='search']:focus {
		outline: none;
		border-color: var(--accent);
		box-shadow: 0 0 0 3px rgb(13 148 136 / 0.12);
	}

	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		align-items: center;
	}

	.chip {
		padding: 0.25rem 0.75rem;
		font-size: 0.82rem;
		border: 1px solid var(--line);
		border-radius: var(--radius-pill);
		background: var(--surface-card);
		color: var(--muted);
		transition:
			border-color 0.15s ease,
			color 0.15s ease;
	}

	.chip:hover {
		border-color: var(--accent);
		color: var(--ink);
	}

	.chip[aria-pressed='true'] {
		background: var(--accent-soft);
		border-color: var(--accent);
		color: var(--accent);
		font-weight: 500;
	}

	.sep {
		width: 1px;
		height: 1.1rem;
		background: var(--line);
		margin: 0 0.15rem;
	}

	.list-bar {
		margin-bottom: 0.85rem;
	}

	.entries {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.9rem;
	}

	/* Jumped to from search: clear the sticky header and mark the entry. */
	.entry-card.hit {
		border-color: var(--accent);
		box-shadow: 0 0 0 3px var(--accent-soft);
	}

	.entry-card {
		scroll-margin-top: 5rem;
		padding: 1.2rem 1.3rem;
		background: var(--glass);
		border: 1px solid var(--line);
		border-radius: var(--radius);
		box-shadow: var(--shadow-sm);
		display: grid;
		gap: 0.3rem;
		align-content: start;
		transition:
			border-color 0.15s ease,
			box-shadow 0.15s ease;
	}

	.entry-card:hover {
		border-color: rgb(13 148 136 / 0.3);
		box-shadow: var(--shadow-md);
	}

	.head {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		align-items: baseline;
	}

	.term {
		font-size: 1.18rem;
		font-weight: 600;
		letter-spacing: -0.015em;
	}

	.level {
		color: var(--good);
		font-size: 0.65rem;
		letter-spacing: 2px;
		white-space: nowrap;
	}

	.de {
		color: var(--accent);
		font-weight: 500;
	}

	.literal,
	.note,
	.example {
		font-size: 0.9rem;
	}

	.literal {
		font-style: italic;
	}

	.meta {
		font-size: 0.7rem;
		margin-top: 0.3rem;
	}

	.edit {
		margin-top: 2.5rem;
		font-size: 0.85rem;
	}

	.edit a {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		text-decoration: none;
	}

	@media (max-width: 700px) {
		.entries {
			grid-template-columns: 1fr;
		}
	}
</style>
