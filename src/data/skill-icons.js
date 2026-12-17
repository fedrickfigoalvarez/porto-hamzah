/**
 * Pemetaan nama skill ke ikon lokal di `public/icons/`.
 * `mono: true` berarti ikon berwarna tunggal sehingga dirender sebagai mask `currentColor`.
 *
 * @typedef {{ pattern: RegExp, icon: string, mono?: boolean }} SkillIcon
 * @type {SkillIcon[]}
 */
export const skillIcons = [
	{ pattern: /portrait|potret/i, icon: '/icons/camera.svg', mono: true },
	{ pattern: /event|acara/i, icon: '/icons/calendar.svg', mono: true },
	{ pattern: /landscape|lanskap/i, icon: '/icons/mountain.svg', mono: true },
	{ pattern: /podcast/i, icon: '/icons/mic.svg', mono: true },
	{ pattern: /videografi|video/i, icon: '/icons/video.svg', mono: true },
	{ pattern: /editing|penyuntingan/i, icon: '/icons/clapperboard.svg', mono: true },
	{ pattern: /color grading|grading/i, icon: '/icons/palette.svg', mono: true },
	{ pattern: /photoshop/i, icon: '/icons/adobe-photoshop.svg' },
	{ pattern: /lightroom/i, icon: '/icons/adobe-lightroom.svg' },
	{ pattern: /premiere/i, icon: '/icons/adobe-premiere.svg' },
	{ pattern: /capcut/i, icon: '/icons/capcut.svg', mono: true },
	{ pattern: /davinci/i, icon: '/icons/davinci-resolve.svg', mono: true },
];
