<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '$lib/components/atoms/Icon.svelte';
	import ThemeToggle from '$lib/components/atoms/ThemeToggle.svelte';
	import { socialLinks } from '$lib/site';
</script>

<!-- Fixed vertical rails framing the page on wide screens: theme + socials left, sections right. -->
<aside class="rail rail--left" aria-label="Thema en sociale media">
	<div class="rail__toggle">
		<ThemeToggle vertical />
	</div>

	<ul class="rail__list">
		{#each socialLinks as link (link.href)}
			<li>
				<a href={link.href} target="_blank" rel="external noreferrer" class="rail__link">
					<Icon name={link.icon} size="0.8rem" />
					<span>{link.label}</span>
				</a>
			</li>
		{/each}
	</ul>
</aside>

<nav class="rail rail--right" aria-label="Over Andrea">
	<a href={resolve('/about')} class="rail__link rail__link--caps">Over Andrea</a>
</nav>

<style>
	.rail {
		position: fixed;
		top: var(--header-height);
		bottom: 0;
		z-index: 90;
		width: var(--rail);
		display: flex;
		flex-direction: column;
		align-items: center;
		color: var(--color-text);
		pointer-events: none;
	}

	.rail > * {
		pointer-events: auto;
	}

	.rail--left {
		left: 0;
		padding-top: 1.5rem;
	}

	.rail--right {
		right: 0;
		justify-content: center;
	}

	/* A box the size of the rotated pill, so it takes the right space in the rail. */
	.rail__toggle {
		width: 2.25rem;
		height: 5rem;
		display: grid;
		place-items: center;
	}

	.rail--left .rail__list {
		margin-top: auto;
		margin-bottom: 18vh;
	}

	.rail__list {
		--gap: 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--gap);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Copper dot centred between items. */
	.rail__list li + li::before {
		content: '';
		display: block;
		width: 3px;
		height: 3px;
		margin: 0 auto var(--gap);
		border-radius: 50%;
		background: var(--color-highlight);
	}

	.rail__link {
		writing-mode: vertical-rl;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: inherit;
		text-decoration: none;
		font-size: var(--text-micro);
		font-weight: 500;
		transition: color 0.25s var(--ease);
	}

	/* Left rail reads bottom to top, icon at the foot; right rail reads top to bottom. */
	.rail--left .rail__link {
		transform: rotate(180deg);
	}

	.rail__link :global(.icon) {
		transform: rotate(90deg);
	}

	.rail__link--caps {
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.rail__link:hover {
		color: var(--color-accent);
	}

	/* Hidden behind the home page intro until the header is revealed (see SignatureIntro). */
	@media (prefers-reduced-motion: no-preference) {
		:global(html:has(.signature-intro)) .rail {
			opacity: var(--intro-header-reveal, 0);
		}

		:global(html[data-intro-header-hidden]) .rail > * {
			pointer-events: none;
		}
	}

	@media (max-width: 860px) {
		.rail {
			display: none;
		}
	}
</style>
