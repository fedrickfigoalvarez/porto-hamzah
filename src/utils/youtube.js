const YOUTUBE_HOSTS = new Set([
	'youtube.com',
	'www.youtube.com',
	'm.youtube.com',
	'youtu.be',
	'www.youtu.be',
]);

const VIDEO_ID = /^[\w-]{11}$/;

/**
 * Mengembalikan URL YouTube yang aman, atau `null` bila tautan tidak valid.
 * Mendukung format watch, youtu.be, shorts, dan embed.
 *
 * @param {unknown} value Nilai `videoUrl` dari data proyek.
 * @returns {string | null}
 */
export function getYouTubeUrl(value) {
	if (typeof value !== 'string' || value.trim() === '') return null;

	let url;
	try {
		url = new URL(value.trim());
	} catch {
		return null;
	}

	if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
	if (!YOUTUBE_HOSTS.has(url.hostname)) return null;

	const isShortHost = url.hostname === 'youtu.be' || url.hostname === 'www.youtu.be';
	const pathMatch = url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/);
	const id = isShortHost
		? url.pathname.slice(1).split('/')[0]
		: (url.searchParams.get('v') ?? pathMatch?.[1]);

	if (!id || !VIDEO_ID.test(id)) return null;

	url.protocol = 'https:';
	return url.toString();
}
