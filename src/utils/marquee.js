/**
 * Membagi daftar grup (mis. kategori skill) menjadi beberapa baris marquee.
 * Grup tidak pernah dipecah: batas baris selalu jatuh di antara grup, dan
 * pembagiannya dipilih agar baris terpanjang tetap sependek mungkin.
 * Tiap baris digandakan agar trek cukup panjang untuk animasi `translateX(-50%)`,
 * dan durasinya mengikuti jumlah item dalam satu salinan.
 *
 * @template T
 * @param {T[][]} groups
 * @param {{ rows?: number, minItemsPerCopy?: number, secondsPerItem?: number }} [options]
 * @returns {{ size: number, loop: T[], duration: number }[]}
 */
export function buildMarqueeRows(
	groups,
	{ rows = 2, minItemsPerCopy = 20, secondsPerItem = 3 } = {},
) {
	const filled = groups.filter((group) => group.length > 0);
	if (filled.length === 0) return [];

	const chunks = packGroups(filled, Math.min(rows, filled.length));

	return chunks.map((chunk) => {
		const items = chunk.flat();
		const copies = Math.ceil(minItemsPerCopy / items.length);
		const loop = Array.from({ length: copies }, () => items).flat();

		return { size: items.length, loop, duration: loop.length * secondsPerItem };
	});
}

/**
 * Mempartisi grup berurutan menjadi `rowCount` baris tanpa memecah grup.
 * Memakai partisi linear: minimalkan ukuran baris terbesar.
 *
 * @template T
 * @param {T[][]} groups
 * @param {number} rowCount
 * @returns {T[][][]}
 */
function packGroups(groups, rowCount) {
	const sizes = groups.map((group) => group.length);
	const n = groups.length;
	if (rowCount <= 1) return [groups];

	// best[k][i] = ukuran baris terbesar minimal untuk i grup pertama dalam k baris.
	const best = Array.from({ length: rowCount + 1 }, () =>
		Array(n + 1).fill(Number.POSITIVE_INFINITY),
	);
	// cut[k][i] = jumlah grup yang dipakai baris 1..k-1 pada pembagian terbaik di atas.
	const cut = Array.from({ length: rowCount + 1 }, () => Array(n + 1).fill(0));

	best[0][0] = 0;

	for (let k = 1; k <= rowCount; k++) {
		for (let i = 1; i <= n; i++) {
			let sum = 0;

			for (let j = i; j >= 1; j--) {
				sum += sizes[j - 1];
				if (best[k - 1][j - 1] === Number.POSITIVE_INFINITY) continue;

				const candidate = Math.max(best[k - 1][j - 1], sum);
				if (candidate < best[k][i]) {
					best[k][i] = candidate;
					cut[k][i] = j - 1;
				}
			}
		}
	}

	const chunks = [];
	let remaining = n;

	for (let k = rowCount; k >= 1; k--) {
		const boundary = cut[k][remaining];
		chunks.unshift(groups.slice(boundary, remaining));
		remaining = boundary;
	}

	return chunks;
}
