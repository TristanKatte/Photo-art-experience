<script lang="ts">
	import { resolve } from '$app/paths';
	import { afterNavigate } from '$app/navigation';
	import Icon from '$lib/components/atoms/Icon.svelte';
	import { portfolioLinks } from '$lib/site';

	let { data } = $props();

	const PAGE_SIZE = 6;
	let shown = $state(PAGE_SIZE);

	// back to the first batch when switching category
	afterNavigate(() => (shown = PAGE_SIZE));
</script>

<svelte:head>
	<title>{data.title} | Photo &amp; Art Experience</title>
</svelte:head>

<main class="page">
	<h1 class="page-title">{data.title}</h1>

	<nav class="gallery-filter" aria-label="Portfoliocategorieën">
		{#each portfolioLinks as link (link.href)}
			<a
				href={resolve(link.href)}
				aria-current={link.href === data.href ? 'page' : undefined}
				data-sveltekit-noscroll
			>
				<span class="highlight" class:highlight--on={link.href === data.href}>{link.label}</span>
			</a>
		{/each}
	</nav>

	<ul class="gallery-grid">
		{#each data.photos.slice(0, shown) as photo, i (data.href + i)}
			<li class="gallery-grid__item" style:--i={i % PAGE_SIZE}>
				<img
					src={photo.src}
					alt={photo.alt}
					style:aspect-ratio={photo.ratio}
					loading={i < 3 ? 'eager' : 'lazy'}
				/>
			</li>
		{/each}
	</ul>

	{#if shown < data.photos.length}
		<div class="gallery-more">
			<button type="button" class="text-link" onclick={() => (shown += PAGE_SIZE)}>
				Meer laden <Icon name="chevron-down" size="0.8rem" />
			</button>
		</div>
	{/if}
</main>

<style>
	.gallery-filter {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem 2rem;
		margin: 1.75rem auto 0;
		padding: 0 var(--gutter);
	}

	.gallery-filter a {
		color: inherit;
		text-decoration: none;
		text-transform: uppercase;
		font-size: var(--text-nav);
		font-weight: 500;
		transition: color 0.25s var(--ease);
	}

	.gallery-filter a:hover {
		color: var(--color-accent);
	}

	/* Masonry by CSS columns: three on desktop, two on tablet, one on phones. */
	.gallery-grid {
		box-sizing: border-box;
		max-width: var(--content-max);
		margin: 2.5rem auto 0;
		padding: 0 var(--gutter);
		list-style: none;
		columns: 3;
		column-gap: 1.5rem;
	}

	.gallery-grid__item {
		break-inside: avoid;
		margin-bottom: 1.5rem;
		overflow: hidden;
		background: var(--color-surface-inverted);
		animation: photo-in 0.7s var(--ease) both;
		animation-delay: calc(var(--i) * 70ms);
	}

	.gallery-grid__item img {
		display: block;
		width: 100%;
		height: auto;
		object-fit: cover;
		transition:
			transform 0.8s var(--ease),
			opacity 0.4s var(--ease);
	}

	.gallery-grid__item:hover img {
		transform: scale(1.05);
		opacity: 0.85;
	}

	@keyframes photo-in {
		from {
			opacity: 0;
			transform: translateY(1.5rem);
		}
	}

	.gallery-more {
		display: flex;
		justify-content: center;
		margin-top: 1.5rem;
	}

	.gallery-more button {
		background: transparent;
		border: none;
		padding: 0.5rem;
		font-family: inherit;
		cursor: pointer;
	}

	@media (max-width: 860px) {
		.gallery-grid {
			columns: 2;
		}
	}

	@media (max-width: 520px) {
		.gallery-grid {
			columns: 1;
		}
	}
</style>
