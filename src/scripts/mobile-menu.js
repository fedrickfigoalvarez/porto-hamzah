/**
 * Perilaku menu navigasi mobile: buka/tutup, tutup setelah tautan diklik,
 * Escape untuk menutup, dan reset saat viewport melebar ke desktop.
 */
export function initMobileMenu() {
	const toggle = document.getElementById('nav-toggle');
	const menu = document.getElementById('mobile-menu');
	const iconOpen = document.getElementById('nav-icon-open');
	const iconClose = document.getElementById('nav-icon-close');

	/** @param {boolean} open */
	function setMenuOpen(open) {
		if (!toggle || !menu || !iconOpen || !iconClose) return;

		toggle.setAttribute('aria-expanded', String(open));
		toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
		menu.classList.toggle('hidden', !open);
		iconOpen.classList.toggle('hidden', open);
		iconClose.classList.toggle('hidden', !open);
	}

	toggle?.addEventListener('click', () => {
		const isOpen = toggle.getAttribute('aria-expanded') === 'true';
		setMenuOpen(!isOpen);
	});

	menu?.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => setMenuOpen(false));
	});

	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape' || toggle?.getAttribute('aria-expanded') !== 'true') return;

		const focusInMenu = menu?.contains(document.activeElement);
		setMenuOpen(false);
		if (focusInMenu) toggle.focus();
	});

	window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
		if (event.matches) setMenuOpen(false);
	});
}
