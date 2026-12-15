import { DARK_CLASS, DARK_SCHEME_QUERY, THEME_COLORS, THEME_STORAGE_KEY } from '../data/theme.js';

export { DARK_SCHEME_QUERY };

/**
 * @typedef {'light' | 'dark'} Theme
 */

/** @returns {Theme | null} Tema tersimpan, atau `null` bila belum pernah dipilih. */
export function readStoredTheme() {
	try {
		const value = localStorage.getItem(THEME_STORAGE_KEY);
		return value === 'dark' || value === 'light' ? value : null;
	} catch {
		return null;
	}
}

/** @returns {Theme} Tema dari preferensi sistem operasi. */
export function readSystemTheme() {
	return window.matchMedia(DARK_SCHEME_QUERY).matches ? 'dark' : 'light';
}

/** @returns {Theme} Tema yang sedang aktif di halaman. */
export function readCurrentTheme() {
	return document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';
}

/** @param {Theme} theme */
export function applyTheme(theme) {
	const isDark = theme === 'dark';

	document.documentElement.classList.toggle(DARK_CLASS, isDark);
	document.documentElement.style.colorScheme = theme;
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', isDark ? THEME_COLORS.dark : THEME_COLORS.light);
}

/** @param {Theme} theme */
export function storeTheme(theme) {
	try {
		localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Penyimpanan tidak tersedia (mis. mode privat); tema tetap berlaku untuk sesi ini.
	}
}
