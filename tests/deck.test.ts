import { expect, test } from 'bun:test';
import { entryId, parseDeck } from '../src/lib/parse.ts';
import { matches } from '../src/lib/search.ts';

const entry = (extra = '', term = '¿Qué tal?') =>
	`  - term: "${term}"\n    de: Wie geht's?\n    type: question\n    tags: [common]\n    priority: 2\n${extra}`;
const deck = (...entries: string[]) => `language: Español\nentries:\n${entries.join('')}`;

test('a valid deck gets its defaults', () => {
	const d = parseDeck('es', deck(entry()));
	expect(d).toMatchObject({ code: 'es', target: 'Deutsch', flag: '', links: [] });
	expect(d.entries[0].id).toBe('que-tal');
});

test('an id ignores accents and punctuation', () => {
	expect(entryId('¡Está buenísimo!')).toBe('esta-buenisimo');
});

test('entries are sorted by priority and keep the file order within one', () => {
	const first = entry('', 'uno').replace('priority: 2', 'priority: 3');
	const d = parseDeck('es', deck(first, entry('', 'dos'), entry('', 'tres')));
	expect(d.entries.map((e) => e.term)).toEqual(['dos', 'tres', 'uno']);
});

test.each([
	['an unknown field', deck(entry('    notes: x\n')), 'unknown field "notes"'],
	['a duplicate', deck(entry(), entry('', 'que tal')), 'duplicate of entry 1'],
	['a wrong type', deck(entry().replace('type: question', 'type: verb')), '"type" must be one of'],
	['a link without https', `links: [{ label: x, url: "http://x.de" }]\n${deck(entry())}`, 'https URLs'],
	['an empty file', '', 'empty or not a mapping']
])('%s stops the build', (_, text, message) => {
	expect(() => parseDeck('es', text)).toThrow(message);
});

test('search finds terms and translations without accents', () => {
	const [e] = parseDeck('es', deck(entry())).entries;
	expect(matches(e, 'QUE')).toBe(true);
	expect(matches(e, 'geht')).toBe(true);
	expect(matches(e, 'adiós')).toBe(false);
});
