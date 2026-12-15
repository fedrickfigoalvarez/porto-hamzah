// Satu sumber konstanta tema: dipakai skrip pre-paint di BaseLayout maupun toggle runtime.
export const THEME_STORAGE_KEY = 'theme';
export const DARK_CLASS = 'dark';
export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

/** Warna `meta[name="theme-color"]` per tema; samakan dengan token di global.css. */
export const THEME_COLORS = {
	light: '#ffffff',
	dark: '#0b1220',
};
