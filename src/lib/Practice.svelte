<script lang="ts">
	import { untrack } from 'svelte';
	import type { Entry } from './wortschatz.ts';
	import { MAX_BOX, type Progress } from './progress.svelte.ts';
	import Speak from './Speak.svelte';

	let {
		entries,
		progress,
		language,
		target,
		speech
	}: { entries: Entry[]; progress: Progress; language: string; target: string; speech?: string } =
		$props();

	let reverse = $state(false);
	let revealed = $state(false);
	let current = $state<Entry | undefined>();
	let last: string | undefined;

	const score = (e: Entry) => progress.box(e.id) + (e.priority - 1) * 2;

	function next() {
		revealed = false;
		const pool = entries.length > 1 ? entries.filter((e) => e.id !== last) : entries;
		if (!pool.length) return (current = undefined);
		const low = Math.min(...pool.map(score));
		const candidates = pool.filter((e) => score(e) === low);
		current = candidates[Math.floor(Math.random() * candidates.length)];
		last = current.id;
	}

	function grade(known: boolean) {
		if (!current) return;
		progress.grade(current.id, known);
		next();
	}

	$effect(() => {
		void entries;
		untrack(next);
	});

	function onkey(e: KeyboardEvent) {
		if (e.target instanceof HTMLInputElement) return;
		if (e.key === ' ' && !revealed) {
			e.preventDefault();
			revealed = true;
		} else if (revealed && e.key === '1') grade(false);
		else if (revealed && e.key === '2') grade(true);
	}

	const solid = $derived(entries.filter((e) => progress.box(e.id) >= 3).length);
	const seen = $derived(entries.filter((e) => progress.box(e.id) > 0).length);
</script>

<svelte:window onkeydown={onkey} />

<div class="practice-wrap">
	<div class="bar">
		<button class="dir-btn" onclick={() => ((reverse = !reverse), (revealed = false))}>
			{reverse ? `${target} → ${language}` : `${language} → ${target}`} ⇄
		</button>
		<span class="mono muted">{solid} sitzen · {seen - solid} in Arbeit · {entries.length - seen} neu</span>
	</div>

	{#if current}
		<div class="card" class:revealed>
			<div class="front">
				{reverse ? current.de : current.term}
				{#if speech && !reverse}<Speak text={current.term} lang={speech} />{/if}
			</div>

			{#if revealed}
				<div class="back">
					{reverse ? current.term : current.de}
					{#if speech && reverse}<Speak text={current.term} lang={speech} />{/if}
				</div>
				{#if current.literal}<div class="muted literal">wörtlich: {current.literal}</div>{/if}
				{#if current.note}<div class="muted note">{current.note}</div>{/if}
			{/if}

			<div class="boxes" aria-label="Fortschritt {progress.box(current.id)} von {MAX_BOX}">
				{#each { length: MAX_BOX }, i (i)}
					<span class:on={i < progress.box(current.id)}></span>
				{/each}
			</div>
		</div>

		<div class="actions">
			{#if revealed}
				<button class="again" onclick={() => grade(false)}>Nochmal <kbd>1</kbd></button>
				<button class="known" onclick={() => grade(true)}>Gewusst <kbd>2</kbd></button>
			{:else}
				<button class="reveal" onclick={() => (revealed = true)}>Aufdecken <kbd>Leertaste</kbd></button>
			{/if}
		</div>
	{:else}
		<div class="empty-card">
			<p class="muted">Keine Einträge für diesen Filter.</p>
		</div>
	{/if}

	<p class="foot muted">
		Der Fortschritt bleibt nur in diesem Browser.
		<button class="link" onclick={() => confirm('Fortschritt löschen?') && progress.reset()}>
			Zurücksetzen
		</button>
	</p>
</div>

<style>
	.practice-wrap {
		max-width: 44rem;
		margin: 0 auto;
	}

	.bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.dir-btn {
		padding: 0.35rem 0.85rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--line);
		background: var(--surface-card);
		font-size: 0.85rem;
		font-weight: 500;
	}

	.dir-btn:hover {
		border-color: var(--accent);
		color: var(--accent);
	}

	.card {
		margin-top: 1rem;
		min-height: 17rem;
		padding: 2.5rem 2rem 1.5rem;
		background: var(--glass);
		backdrop-filter: blur(16px);
		border: 1px solid var(--line);
		border-radius: var(--radius-bento);
		box-shadow: var(--shadow-sm);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		text-align: center;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease;
	}

	.card.revealed {
		border-color: rgb(13 148 136 / 0.28);
		box-shadow: var(--shadow-md);
	}

	.front {
		font-size: clamp(1.65rem, 3.5vw, 2.25rem);
		font-weight: 600;
		letter-spacing: -0.025em;
		line-height: 1.2;
	}

	.back {
		font-size: 1.3rem;
		font-weight: 500;
		color: var(--accent);
	}

	.literal {
		font-style: italic;
		font-size: 0.92rem;
	}

	.note {
		font-size: 0.9rem;
		max-width: 30rem;
	}

	.boxes {
		display: flex;
		gap: 5px;
		margin-top: auto;
		padding-top: 1.25rem;
	}

	.boxes span {
		width: 22px;
		height: 5px;
		border-radius: 99px;
		background: var(--line);
	}

	.boxes span.on {
		background: var(--good);
	}

	.actions {
		display: flex;
		gap: 0.75rem;
		margin-top: 0.9rem;
	}

	.actions button {
		flex: 1;
		padding: 0.9rem 1.25rem;
		border-radius: var(--radius-pill);
		border: 1px solid var(--line);
		background: var(--surface-card);
		font-weight: 500;
		transition:
			transform 0.15s ease,
			border-color 0.15s ease;
	}

	.actions button:hover {
		transform: translateY(-1px);
	}

	.actions .known {
		background: var(--accent-soft);
		border-color: var(--accent);
		color: var(--accent);
	}

	.actions .reveal {
		background: var(--accent);
		color: var(--on-accent);
		border-color: var(--accent);
	}

	.actions .reveal:hover {
		background: #0f766e;
		border-color: #0f766e;
	}

	kbd {
		font: 0.75rem var(--sans);
		opacity: 0.7;
		margin-left: 0.35rem;
	}

	.empty-card {
		margin-top: 1rem;
		padding: 2rem;
		text-align: center;
		background: var(--surface-card);
		border: 1px solid var(--line);
		border-radius: var(--radius-bento);
	}

	.link {
		background: none;
		border: none;
		padding: 0;
		text-decoration: underline;
		text-decoration-color: var(--line);
		text-underline-offset: 3px;
	}

	.foot {
		margin-top: 2rem;
		font-size: 0.85rem;
		text-align: center;
	}

	@media (hover: none) {
		kbd {
			display: none;
		}
	}
</style>
