import { getHomeSlides } from '$lib/server/wordpress';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
	const slides = await getHomeSlides(fetch);

	// Let a CDN keep the page for 5 minutes, so a change in WordPress shows up within
	// about 5 minutes. Don't cache the placeholder fallback.
	if (slides.length > 0) {
		setHeaders({ 'cache-control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600' });
	}

	return { slides };
};
