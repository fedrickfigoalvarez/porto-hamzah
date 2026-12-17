/**
 * Reveal saat scroll tanpa library animasi.
 *
 * Elemen yang sudah terlihat saat load tidak disentuh, sehingga konten utama
 * selalu tampil tanpa JavaScript. Elemen di bawah lipatan diberi kelas
 * `reveal-pending` lalu dianimasikan lewat CSS saat masuk viewport.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
	const items = [...document.querySelectorAll('[data-reveal]')].filter(
		(element) => !element.classList.contains('reveal-pending'),
	);

	const pending = items.filter((element) => {
		const rect = element.getBoundingClientRect();
		const belowFold = rect.top >= window.innerHeight * 0.9;
		if (belowFold) element.classList.add('reveal-pending');
		return belowFold;
	});

	if (pending.length > 0) {
		const observer = new IntersectionObserver(
			(entries, instance) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;

					const element = entry.target;
					instance.unobserve(element);
					element.classList.add('is-revealed');
					element.addEventListener(
						'transitionend',
						() => {
							element.classList.remove('reveal-pending', 'is-revealed');
						},
						{ once: true },
					);
				}
			},
			{ threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
		);

		for (const element of pending) observer.observe(element);
	}
}
