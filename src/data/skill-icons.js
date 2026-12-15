/**
 * Pemetaan nama skill ke ikon Iconify.
 * `mono: true` berarti ikon berwarna tunggal sehingga dirender sebagai mask `currentColor`.
 *
 * @typedef {{ pattern: RegExp, icon: string, mono?: boolean }} SkillIcon
 * @type {SkillIcon[]}
 */
export const skillIcons = [
	{ pattern: /photoshop/i, icon: 'logos/adobe-photoshop' },
	{ pattern: /lightroom/i, icon: 'logos/adobe-lightroom' },
	{ pattern: /premiere/i, icon: 'logos/adobe-premiere' },
	{ pattern: /after ?effects/i, icon: 'logos/adobe-after-effects' },
	{ pattern: /illustrator/i, icon: 'logos/adobe-illustrator' },
	{ pattern: /canva/i, icon: 'devicon/canva' },
	{ pattern: /figma/i, icon: 'logos/figma' },
	{ pattern: /capcut/i, icon: 'hugeicons/capcut', mono: true },
	{ pattern: /davinci/i, icon: 'simple-icons/davinciresolve', mono: true },
	{ pattern: /\bobs\b/i, icon: 'simple-icons/obsstudio', mono: true },
	{ pattern: /filmora/i, icon: 'simple-icons/wondersharefilmora', mono: true },
];
