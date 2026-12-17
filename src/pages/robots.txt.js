const FALLBACK_SITE = 'https://porto-hamzah.vercel.app';

export function GET({ site }) {
	const sitemapURL = new URL('sitemap-index.xml', site ?? FALLBACK_SITE);
	const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapURL.href}\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
}
