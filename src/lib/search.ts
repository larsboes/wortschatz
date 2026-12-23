import type { Entry } from './wortschatz.ts';

/** Lowercase without accents, so "que" finds "qué". */
export const fold = (s: string) =>
	s
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.toLowerCase();

export const haystack = (e: Entry) =>
	fold([e.term, e.de, e.literal, e.note, e.example?.term, e.example?.de].join(' '));

export const matches = (e: Entry, query: string) => {
	const q = fold(query.trim());
	return !q || haystack(e).includes(q);
};

/** Element id of an entry on its deck page, so a link can jump to it. */
export const entryAnchor = (id: string) => `e-${id}`;

/** One result of ⌘K search. `text` is already folded. */
export interface SearchItem {
	kind: 'page' | 'project' | 'note' | 'trip' | 'phrase';
	title: string;
	sub: string;
	href: string;
	text: string;
}

/**
 * Items that contain every word of the query, best first: title starts with the query,
 * then title contains it, then anything else. An empty query lists pages and trips.
 */
export function rank(items: SearchItem[], query: string, limit = 20): SearchItem[] {
	const q = fold(query.trim());
	if (!q) return items.filter((i) => i.kind !== 'phrase').slice(0, limit);
	const words = q.split(/\s+/);
	const score = (i: SearchItem) => {
		const t = fold(i.title);
		return t.startsWith(q) || t.includes(` ${q}`) ? 0 : t.includes(q) ? 1 : 2;
	};
	return items
		.filter((i) => words.every((w) => i.text.includes(w) || fold(i.title).includes(w)))
		.map((i) => ({ i, s: score(i) }))
		.sort((a, b) => a.s - b.s)
		.slice(0, limit)
		.map(({ i }) => i);
}
