<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import type { ResolvedPathname } from '$app/types';

	let {
		href,
		variant = 'bar',
		children,
		onclick
	}: {
		/** Pass through resolve(). */
		href: ResolvedPathname;
		variant?: 'bar' | 'menu';
		children: Snippet;
		onclick?: () => void;
	} = $props();

	let isActive = $derived(page.url.pathname === href);
</script>

<a
	{href}
	class="nav-link nav-link--{variant}"
	class:nav-link--active={isActive}
	aria-current={isActive ? 'page' : undefined}
	{onclick}
>
	<span class="highlight" class:highlight--on={isActive && variant === 'bar'}>
		{@render children()}
	</span>
</a>

<style>
	.nav-link {
		color: inherit;
		text-decoration: none;
		text-transform: uppercase;
		font-size: var(--text-nav);
		font-weight: 500;
		letter-spacing: 0.02em;
		transition: color 0.25s var(--ease);
	}

	.nav-link--bar {
		padding: 0.35rem 0;
	}

	.nav-link--bar:hover {
		color: var(--color-accent);
	}

	.nav-link--menu {
		display: block;
		padding: 0.7rem 1rem;
		white-space: nowrap;
	}

	.nav-link--menu + :global(.nav-link--menu),
	:global(li + li) > .nav-link--menu {
		border-top: 1px solid var(--color-border);
	}

	.nav-link--menu:hover,
	.nav-link--menu.nav-link--active {
		color: var(--color-accent);
	}
</style>
