import { contact } from '../data/contact.js';

const whatsappNumber = contact.whatsapp.replace(/\D/g, '');

export const emailHref = `mailto:${contact.email}`;
export const whatsappHref = whatsappNumber ? `https://wa.me/${whatsappNumber}` : null;

function isHttpUrl(value) {
	if (!value) return false;

	try {
		const url = new URL(value);
		return url.protocol === 'https:' || url.protocol === 'http:';
	} catch {
		return false;
	}
}

/** Hanya kanal yang sudah diisi dan berupa URL http(s) yang ditampilkan. */
export const socialLinks = [
	{ label: 'Instagram', href: contact.instagram },
	{ label: 'YouTube', href: contact.youtube },
].filter((link) => isHttpUrl(link.href));
