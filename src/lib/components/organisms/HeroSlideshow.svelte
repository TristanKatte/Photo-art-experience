<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '$lib/components/atoms/Icon.svelte';
	import SlideshowSlide from '$lib/components/molecules/SlideshowSlide.svelte';
	import type { Slide } from '$lib/types';

	const SLIDE_DURATION_MS = 6000;

	// Captions are paired with the photos by position: the first photo in the WordPress
	// gallery gets the first caption, and so on. Photos past the last caption show none.
	// Placeholder copy: swap in Andrea's own wording.
	const CAPTIONS = [
		{
			category: 'Fantasie',
			title: 'Een sprookje waarin jij de hoofdrol speelt',
			href: '/portfolio/fantasie'
		},
		{
			category: 'Painterly portret',
			title: 'Geschilderd licht, zoals de oude meesters',
			href: '/portfolio/painterly-portret'
		},
		{
			category: 'Kinderen',
			title: 'Een portret om later te koesteren',
			href: '/portfolio/kinderen'
		},
		{
			category: 'Locatie en Urbex',
			title: 'Verhalen tussen vergane muren',
			href: '/portfolio/locatie-en-urbex'
		},
		{
			category: 'Voor & na',
			title: 'Van foto naar kunstwerk',
			href: '/editing'
		}
	] as const;

	// Shown until the slideshow gallery in WordPress has photos, or when WordPress can't be reached.
	const PLACEHOLDER_SLIDES: Slide[] = [
		{ src: '/images/hero/placeholder-1.svg', alt: 'Placeholder photo 1' },
		{ src: '/images/hero/placeholder-2.svg', alt: 'Placeholder photo 2' },
		{ src: '/images/hero/placeholder-3.svg', alt: 'Placeholder photo 3' },
		{ src: '/images/hero/placeholder-4.svg', alt: 'Placeholder photo 4' },
		{ src: '/images/hero/placeholder-5.svg', alt: 'Placeholder photo 5' }
	];

	let { slides: wordpressSlides = [] }: { slides?: Slide[] } = $props();

	let slides = $derived(wordpressSlides.length > 0 ? wordpressSlides : PLACEHOLDER_SLIDES);

	let currentIndex = $state(0);
	let activationCounter = $state(0);
	let hovered = $state(false);
	let focusWithin = $state(false);
	let reducedMotion = $state(false);
	let paused = $derived(hovered || focusWithin || reducedMotion);
	let caption = $derived(CAPTIONS[currentIndex]);

	$effect(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = media.matches;
		const handleChange = () => (reducedMotion = media.matches);
		media.addEventListener('change', handleChange);
		return () => media.removeEventListener('change', handleChange);
	});

	function goTo(rawIndex: number) {
		const newIndex = ((rawIndex % slides.length) + slides.length) % slides.length;
		if (newIndex === currentIndex) return;
		currentIndex = newIndex;
		activationCounter += 1;
	}

	function handleFocusOut(event: FocusEvent) {
		const container = event.currentTarget as HTMLElement;
		const nextFocused = event.relatedTarget as Node | null;
		if (!nextFocused || !container.contains(nextFocused)) {
			focusWithin = false;
		}
	}

	$effect(() => {
		if (paused) return;
		const slideAtArmTime = currentIndex;
		const timeoutId = setTimeout(() => {
			goTo(slideAtArmTime + 1);
		}, SLIDE_DURATION_MS);
		return () => clearTimeout(timeoutId);
	});
</script>

<section
	class="hero"
	aria-roledescription="carousel"
	aria-label="Uitgelicht werk"
	style:--slide-duration="{SLIDE_DURATION_MS}ms"
	onmouseenter={() => (hovered = true)}
	onmouseleave={() => (hovered = false)}
	onfocusin={() => (focusWithin = true)}
	onfocusout={handleFocusOut}
>
	<h1 class="visually-hidden">Photo &amp; Art Experience: fine-art portretten in Montfoort</h1>

	<div class="hero__frame">
		{#each slides as slide, i (`${i}-${slide.src}`)}
			<SlideshowSlide {...slide} active={i === currentIndex} first={i === 0} />
		{/each}

		{#key currentIndex}
			{#if caption}
				<div class="hero__caption">
					<p class="hero__category">{caption.category}</p>
					<h2 class="hero__title">{caption.title}</h2>
					<a href={resolve(caption.href)} class="text-link hero__more">
						Bekijk meer <Icon name="chevron-right" size="0.8rem" />
					</a>
				</div>
			{/if}
		{/key}

		<div class="hero__arrows">
			<button type="button" onclick={() => goTo(currentIndex - 1)} aria-label="Vorige foto">
				<Icon name="chevron-left" size="1.3rem" />
			</button>
			<button type="button" onclick={() => goTo(currentIndex + 1)} aria-label="Volgende foto">
				<Icon name="chevron-right" size="1.3rem" />
			</button>
		</div>
	</div>

	<div class="hero__pager">
		{#each slides as slide, i (`${i}-${slide.src}`)}
			<button
				type="button"
				class="hero__page"
				class:hero__page--active={i === currentIndex}
				aria-current={i === currentIndex ? 'true' : undefined}
				onclick={() => goTo(i)}
				aria-label={CAPTIONS[i]
					? `Ga naar foto ${i + 1}: ${CAPTIONS[i].category}`
					: `Ga naar foto ${i + 1}`}
			>
				{String(i + 1).padStart(2, '0')}
			</button>
			{#if i === currentIndex}
				{#key activationCounter}
					<span class="hero__progress" class:hero__progress--paused={paused} aria-hidden="true"
					></span>
				{/key}
			{/if}
		{/each}
	</div>
</section>

<style>
	.hero {
		box-sizing: border-box;
		height: 100svh;
		min-height: 32rem;
		padding: var(--header-height) var(--rail) 0;
		display: flex;
		flex-direction: column;
	}

	.hero__frame {
		position: relative;
		flex: 1;
		overflow: hidden;
		background: var(--color-surface-inverted);
		color: var(--color-text-inverted);
	}

	/* Shade the lower part of the photo so the caption stays readable on any image. */
	.hero__frame::after {
		content: '';
		position: absolute;
		inset: 45% 0 0 0;
		z-index: 2;
		background: linear-gradient(to bottom, transparent, rgb(20 20 19 / 0.7));
		pointer-events: none;
	}

	.hero__caption {
		position: absolute;
		z-index: 3;
		left: clamp(1.5rem, 30%, 30rem);
		right: 1.5rem;
		bottom: clamp(1.75rem, 1rem + 3vh, 3.5rem);
		max-width: 30rem;
	}

	.hero__caption > * {
		animation: caption-in 0.9s var(--ease) both;
	}

	.hero__title {
		animation-delay: 0.1s;
	}

	.hero__more {
		animation-delay: 0.2s;
	}

	@keyframes caption-in {
		from {
			opacity: 0;
			transform: translateY(1.25rem);
		}
	}

	/* "— Category": a short copper rule before the label. */
	.hero__category {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin: 0 0 0.75rem;
		font-size: var(--text-small);
		font-weight: 500;
	}

	.hero__category::before {
		content: '';
		width: 1.25rem;
		height: 1px;
		background: var(--color-accent-inverted);
	}

	.hero__title {
		margin: 0 0 1.25rem;
		font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem);
		line-height: 1.15;
	}

	.hero__more {
		color: var(--color-accent-inverted);
	}

	.hero__arrows {
		position: absolute;
		z-index: 3;
		right: clamp(1rem, 0.5rem + 1.5vw, 2rem);
		bottom: clamp(1.75rem, 1rem + 3vh, 3.5rem);
		display: flex;
		gap: 0.25rem;
	}

	.hero__arrows button {
		display: inline-flex;
		padding: 0.35rem;
		background: transparent;
		border: none;
		color: inherit;
		cursor: pointer;
		transition: color 0.25s var(--ease);
	}

	.hero__arrows button:hover {
		color: var(--color-accent-inverted);
	}

	/* 01  02 ——— 03  04: the line after the active number fills as the slide runs. */
	.hero__pager {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 1.25rem;
		height: 3.5rem;
		padding-right: clamp(1rem, 0.5rem + 1.5vw, 2rem);
	}

	.hero__page {
		padding: 0.25rem 0;
		background: transparent;
		border: none;
		color: var(--color-text);
		font: inherit;
		font-size: var(--text-micro);
		font-weight: 600;
		cursor: pointer;
		transition: color 0.25s var(--ease);
	}

	.hero__page:hover,
	.hero__page--active {
		color: var(--color-accent);
	}

	.hero__progress {
		position: relative;
		width: 2.5rem;
		height: 1px;
		background: var(--color-border);
	}

	.hero__progress::after {
		content: '';
		position: absolute;
		inset: 0;
		background: var(--color-text);
		transform-origin: left;
		animation: progress var(--slide-duration) linear forwards;
	}

	.hero__progress--paused::after {
		animation-play-state: paused;
	}

	@keyframes progress {
		from {
			transform: scaleX(0);
		}
	}

	@media (max-width: 640px) {
		.hero {
			height: 85svh;
		}

		.hero__caption {
			left: 1.5rem;
		}

		.hero__caption {
			left: 1.5rem;
		}

		.hero__pager {
			justify-content: center;
			padding-right: 0;
		}

		.hero__arrows {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero__progress::after {
			animation: none;
			transform: scaleX(1);
		}
	}
</style>
