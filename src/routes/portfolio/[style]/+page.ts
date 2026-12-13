import { error } from '@sveltejs/kit';
import { portfolioLinks } from '$lib/site';
import type { PageLoad } from './$types';

// Placeholder photos until the real ones are added. `ratio` is width / height.
const placeholders = [1, 2, 3, 4, 5].map((n) => `/images/hero/placeholder-${n}.svg`);
const ratios = [1.5, 0.8, 1.33, 0.66, 1.5, 1, 0.75, 1.5, 0.8];

export const load: PageLoad = ({ params }) => {
	const href = `/portfolio/${params.style}`;
	const current = portfolioLinks.find((link) => link.href === href);
	if (!current) error(404, 'Deze portfoliocategorie bestaat niet');

	const photos = ratios.map((ratio, i) => ({
		src: placeholders[i % placeholders.length],
		alt: `${current.label}: placeholder ${i + 1}`,
		ratio
	}));

	return { title: current.label, href, photos };
};
