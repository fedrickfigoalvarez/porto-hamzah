import {
	applyTheme,
	DARK_SCHEME_QUERY,
	readCurrentTheme,
	readStoredTheme,
	readSystemTheme,
	storeTheme,
} from './theme.js';

/**
 * Menyambungkan tombol tema dengan status tema halaman.
 * Tema awal sudah dipasang skrip pre-paint di BaseLayout; di sini cukup menyelaraskan tombol.
 */
export function initThemeToggle() {
	const buttons = document.querySelectorAll('[data-theme-toggle]');

	/** @param {'light' | 'dark'} theme */
	function syncButtons(theme) {
		const isDark = theme === 'dark';

		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(isDark));
			button.setAttribute('aria-label', isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
			button.querySelector('[data-theme-icon="sun"]')?.classList.toggle('hidden', isDark);
			button.querySelector('[data-theme-icon="moon"]')?.classList.toggle('hidden', !isDark);
		}
	}

	/** @param {'light' | 'dark'} theme */
	function setTheme(theme) {
		applyTheme(theme);
		syncButtons(theme);
	}

	syncButtons(readCurrentTheme());

	for (const button of buttons) {
		button.addEventListener('click', () => {
			const nextTheme = readCurrentTheme() === 'dark' ? 'light' : 'dark';
			setTheme(nextTheme);
			storeTheme(nextTheme);
		});
	}

	window.matchMedia(DARK_SCHEME_QUERY).addEventListener('change', () => {
		if (readStoredTheme() === null) setTheme(readSystemTheme());
	});
}
