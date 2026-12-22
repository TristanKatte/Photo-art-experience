<script lang="ts">
	let {
		src,
		alt,
		srcset,
		width,
		height,
		active,
		first = false
	}: {
		src: string;
		alt: string;
		srcset?: string;
		width?: number;
		height?: number;
		active: boolean;
		first?: boolean;
	} = $props();
</script>

<div class="slideshow-slide" class:slideshow-slide--active={active} aria-hidden={!active}>
	<img
		{src}
		{srcset}
		sizes={srcset ? '100vw' : undefined}
		{alt}
		{width}
		{height}
		fetchpriority={first ? 'high' : 'auto'}
		class="slideshow-slide__image"
	/>
</div>

<style>
	.slideshow-slide {
		position: absolute;
		inset: 0;
		opacity: 0;
		z-index: 1;
		transition: opacity 1.2s ease;
	}

	.slideshow-slide--active {
		opacity: 1;
		z-index: 2;
	}

	.slideshow-slide__image {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.slideshow-slide--active .slideshow-slide__image {
		animation: slideshow-slide-zoom 5s ease-out forwards;
	}

	@media (prefers-reduced-motion: reduce) {
		.slideshow-slide--active .slideshow-slide__image {
			animation: none;
		}
	}

	@keyframes slideshow-slide-zoom {
		from {
			transform: scale(1.15);
		}
		to {
			transform: scale(1);
		}
	}
</style>
