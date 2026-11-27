<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href,
		type = 'button',
		variant = 'primary',
		children,
		onclick
	}: {
		href?: string;
		type?: 'button' | 'submit';
		variant?: 'primary' | 'quiet';
		children: Snippet;
		onclick?: () => void;
	} = $props();
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- callers pass a resolve()d path -->
	<a {href} class="button button--{variant}" {onclick}>{@render children()}</a>
{:else}
	<button {type} class="button button--{variant}" {onclick}>{@render children()}</button>
{/if}

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 3rem;
		padding: 0 1.5rem;
		border: 1px solid var(--color-accent);
		border-radius: 2px;
		font: inherit;
		font-size: var(--text-body);
		font-weight: 500;
		text-decoration: none;
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			border-color 0.2s ease;
	}

	.button--primary {
		background: var(--color-accent);
		color: var(--color-on-accent);
	}

	.button--primary:hover {
		background: var(--color-accent-hover);
		border-color: var(--color-accent-hover);
	}

	.button--quiet {
		background: transparent;
		color: var(--color-accent);
	}

	.button--quiet:hover {
		border-color: var(--color-accent-hover);
		color: var(--color-accent-hover);
	}
</style>
