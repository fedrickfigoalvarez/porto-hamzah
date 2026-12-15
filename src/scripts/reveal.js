import { animate, inView } from 'motion';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Menandai bahwa animasi dikelola skrip ini, sehingga watchdog di <head>
// tidak perlu membuka paksaan tampilan.
root.dataset.revealReady = 'true';

if (!reduceMotion.matches) {
	const items = [...document.querySelectorAll('[data-reveal]')].filter(
		(element) => element.dataset.revealed !== 'true',
	);

	// Elemen yang sudah terlihat saat halaman dibuka dianimasikan langsung,
	// sisanya menunggu sampai masuk viewport.
	const viewportHeight = window.innerHeight;
	const visibleAtLoad = [];
	const belowFold = [];

	for (const item of items) {
		const rect = item.getBoundingClientRect();
		const isVisible = rect.bottom > 0 && rect.top < viewportHeight * 0.95;
		(isVisible ? visibleAtLoad : belowFold).push(item);
	}

	for (const element of items) {
		element.style.willChange = 'opacity, transform';
	}

	function reveal(element, delay = 0) {
		if (element.dataset.revealed === 'true') return;

		// State tersembunyi ditulis inline lebih dulu: atribut `data-revealed`
		// mematikan selektor CSS, jadi tanpa ini elemen bisa berkedip penuh
		// sebelum animasi menulis frame pertamanya.
		element.style.opacity = '0';
		element.style.transform = 'translateY(16px)';
		element.dataset.revealed = 'true';

		animate(
			element,
			{ opacity: 1, transform: 'translateY(0)' },
			{
				duration: 0.5,
				ease: 'ease-out',
				delay,
				onComplete: () => {
					element.style.willChange = '';
				},
			},
		);
	}

	if (visibleAtLoad.length > 0) {
		requestAnimationFrame(() => {
			visibleAtLoad.forEach((element, index) => {
				reveal(element, Math.min(index * 0.08, 0.4));
			});
		});
	}

	if (belowFold.length > 0) {
		let remaining = belowFold.length;

		const stop = inView(
			belowFold,
			(element) => {
				reveal(element);
				remaining -= 1;
				if (remaining === 0) stop();
			},
			{ amount: 0.2, margin: '0px 0px -10% 0px' },
		);
	}
}
