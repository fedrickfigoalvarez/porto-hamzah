import { getYouTubeUrl } from './youtube.js';

const DRIVE_PATH = /^\/file\/d\/[^/]+/;

/**
 * URL berkas Google Drive yang aman, atau `null` bila bukan tautan berkas.
 *
 * @param {unknown} value
 * @returns {string | null}
 */
function getDriveUrl(value) {
	if (typeof value !== 'string' || value.trim() === '') return null;

	let url;
	try {
		url = new URL(value.trim());
	} catch {
		return null;
	}

	if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
	if (url.hostname !== 'drive.google.com') return null;
	if (!DRIVE_PATH.test(url.pathname)) return null;

	url.protocol = 'https:';
	return url.toString();
}

/**
 * Menerjemahkan `videoUrl` data proyek menjadi tautan keluar yang siap dipakai.
 * Satu tempat untuk aturan platform, sehingga komponen tinggal menampilkan.
 *
 * @param {unknown} value
 * @returns {{ href: string, platform: 'YouTube' | 'Google Drive' } | null}
 */
export function resolveVideoLink(value) {
	const youtubeUrl = getYouTubeUrl(value);
	if (youtubeUrl) return { href: youtubeUrl, platform: 'YouTube' };

	const driveUrl = getDriveUrl(value);
	if (driveUrl) return { href: driveUrl, platform: 'Google Drive' };

	return null;
}
