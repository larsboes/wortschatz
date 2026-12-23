/**
 * Colour scheme override. No stored value = follow the system. The toggle stores the scheme
 * opposite to the one on screen, or clears the override when that scheme is the system one.
 * app.html applies the stored value before first paint; CSS reads it from <meta name="color-scheme">.
 */
export type Scheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

const meta = () => document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')!;
const systemScheme = (): Scheme => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function stored(): Scheme | null {
	try {
		const v = localStorage.getItem(STORAGE_KEY);
		return v === 'light' || v === 'dark' ? v : null;
	} catch {
		return null;
	}
}

function apply(scheme: Scheme | null) {
	meta().content = scheme ?? 'light dark';
}

/** The scheme on screen: the override in <meta>, else the system one. */
function rendered(): Scheme {
	const c = meta().content;
	return c === 'light' || c === 'dark' ? c : systemScheme();
}

export function toggleScheme() {
	const target: Scheme = rendered() === 'dark' ? 'light' : 'dark';
	const override = target === systemScheme() ? null : target;
	try {
		if (override) localStorage.setItem(STORAGE_KEY, override);
		else localStorage.removeItem(STORAGE_KEY);
	} catch {
		// Storage blocked: still switch for this page view.
	}
	apply(override);
}

/** Keeps other open tabs in step. Returns the cleanup function. */
export function syncSchemeAcrossTabs() {
	const onStorage = (e: StorageEvent) => {
		if (e.key === STORAGE_KEY) apply(stored());
	};
	addEventListener('storage', onStorage);
	return () => removeEventListener('storage', onStorage);
}
