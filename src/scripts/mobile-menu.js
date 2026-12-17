/**
 * Perilaku menu navigasi mobile: buka/tutup, tutup setelah tautan diklik,
 * Escape untuk menutup, klik di luar, dan reset saat viewport melebar ke desktop.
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

	menu?.querySelectorAll('a[href^="#"]').forEach((link) => {
		link.addEventListener('click', (event) => {
			const href = link.getAttribute('href');
			const target = href ? document.querySelector(href) : null;

			if (!target) {
				setMenuOpen(false);
				return;
			}

			// Tangani navigasi sendiri supaya aksi default anchor tidak memindahkan
			// fokus kembali ke <body> setelah panel menu disembunyikan.
			event.preventDefault();
			const focusTarget = target.querySelector('h1, h2') ?? target;

			setMenuOpen(false);
			target.scrollIntoView({ block: 'start' });
			history.pushState(null, '', href);

			if (focusTarget) {
				focusTarget.setAttribute('tabindex', '-1');
				focusTarget.focus({ preventScroll: true });
				focusTarget.addEventListener('blur', () => focusTarget.removeAttribute('tabindex'), {
					once: true,
				});
			}
		});
	});

	document.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape' || toggle?.getAttribute('aria-expanded') !== 'true') return;

		const focusInMenu = menu?.contains(document.activeElement);
		setMenuOpen(false);
		if (focusInMenu) toggle.focus();
	});

	document.addEventListener('click', (event) => {
		if (toggle?.getAttribute('aria-expanded') !== 'true') return;
		if (!(event.target instanceof Node)) return;
		if (menu?.contains(event.target) || toggle?.contains(event.target)) return;

		setMenuOpen(false);
	});

	window.matchMedia('(min-width: 48rem)').addEventListener('change', (event) => {
		if (event.matches) setMenuOpen(false);
	});
}
