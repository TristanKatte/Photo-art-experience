import { env } from '$env/dynamic/private';
import type { Slide } from '$lib/types';

const DEFAULT_WORDPRESS_URL = 'https://photoartexperience.nl';

// The shape ACF returns for an image when the request asks for acf_format=standard.
interface AcfImage {
	url: string;
	alt: string;
	title: string;
	width: number;
	height: number;
	sizes?: Record<string, string | number>;
}

function apiUrl(path: string): string {
	const base = (env.WORDPRESS_URL || DEFAULT_WORDPRESS_URL).replace(/\/$/, '');
	return `${base}/wp-json${path}`;
}

function isAcfImage(value: unknown): value is AcfImage {
	if (!value || typeof value !== 'object') return false;
	const image = value as Partial<AcfImage>;
	return (
		typeof image.url === 'string' &&
		typeof image.width === 'number' &&
		typeof image.height === 'number'
	);
}

/**
 * Builds a srcset from the sizes WordPress generated, so phones get a smaller file.
 * Cropped sizes (like the square thumbnail) are skipped: they don't match the photo's shape.
 */
function toSrcset(image: AcfImage): string {
	const ratio = image.height / image.width;
	const candidates = new Map<number, string>([[image.width, image.url]]);

	for (const [name, url] of Object.entries(image.sizes ?? {})) {
		const width = image.sizes?.[`${name}-width`];
		const height = image.sizes?.[`${name}-height`];
		if (typeof url !== 'string' || typeof width !== 'number' || typeof height !== 'number')
			continue;
		if (Math.abs(height / width - ratio) > 0.02) continue;
		candidates.set(width, url);
	}

	return [...candidates]
		.sort(([a], [b]) => a - b)
		.map(([width, url]) => `${url} ${width}w`)
		.join(', ');
}

function toSlide(image: AcfImage): Slide {
	return {
		src: image.url,
		alt: image.alt || image.title || '',
		srcset: toSrcset(image),
		width: image.width,
		height: image.height
	};
}

/**
 * The homepage slideshow: the "slideshow" gallery field on the WordPress page "home".
 * Returns an empty list when the field is empty or WordPress can't be reached,
 * so the page can fall back to its placeholders instead of failing.
 */
export async function getHomeSlides(fetch: typeof globalThis.fetch): Promise<Slide[]> {
	try {
		const response = await fetch(apiUrl('/wp/v2/pages?slug=home&_fields=acf&acf_format=standard'));
		if (!response.ok) throw new Error(`WordPress answered with status ${response.status}`);

		const pages = await response.json();
		const gallery: unknown = pages?.[0]?.acf?.slideshow;
		if (!Array.isArray(gallery)) return [];

		return gallery.filter(isAcfImage).map(toSlide);
	} catch (error) {
		console.error('Could not load the homepage slideshow from WordPress:', error);
		return [];
	}
}
