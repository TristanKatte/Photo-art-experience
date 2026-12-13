<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';
	import { page } from '$app/state';
	import { tick } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import Icon from '$lib/components/atoms/Icon.svelte';
	import NavLink from '$lib/components/molecules/NavLink.svelte';
	import ThemeToggle from '$lib/components/atoms/ThemeToggle.svelte';
	import SignatureLogo from '$lib/components/atoms/SignatureLogo.svelte';
	import { portfolioLinks, socialLinks, contact } from '$lib/site';

	const mainLinks = [
		{ href: '/booking', label: 'Boek een fotoshoot' },
		{ href: '/about', label: 'Over Andrea' },
		{ href: '/contact', label: 'Contact' }
	] as const;

	let panelOpen = $state(false);
	let portfolioOpen = $state(false);
	let dropdownEl: HTMLDivElement | undefined;
	let panelToggleEl: HTMLButtonElement | undefined;
	let panelCloseEl: HTMLButtonElement | undefined = $state();

	let portfolioActive = $derived(portfolioLinks.some((link) => page.url.pathname === link.href));

	const current = (href: Pathname) => (page.url.pathname === resolve(href) ? 'page' : undefined);

	function closeMenus() {
		portfolioOpen = false;
		if (panelOpen) closePanel();
	}

	async function openPanel() {
		panelOpen = true;
		portfolioOpen = false;
		await tick();
		panelCloseEl?.focus();
	}

	function closePanel() {
		panelOpen = false;
		panelToggleEl?.focus();
	}

	function handleDocumentClick(event: MouseEvent) {
		if (dropdownEl && !dropdownEl.contains(event.target as Node)) {
			portfolioOpen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') closeMenus();
	}

	// close any open menu whenever the route changes
	afterNavigate(() => {
		portfolioOpen = false;
		panelOpen = false;
	});
</script>

<svelte:window onclick={handleDocumentClick} onkeydown={handleKeydown} />

<header class="site-header">
	<div class="site-header__bar">
		<div class="site-header__start">
			<button
				type="button"
				class="site-header__panel-toggle"
				aria-expanded={panelOpen}
				aria-controls="side-panel"
				aria-label="Open menu"
				bind:this={panelToggleEl}
				onclick={openPanel}
			>
				<Icon name="menu" size="1.1rem" />
			</button>

			<a href={resolve('/')} class="site-header__logo" onclick={closeMenus}>
				<span class="visually-hidden">Photo &amp; Art Experience</span>
				<!-- The home page intro flies its signature onto this element. -->
				<span class="site-header__logo-mark" data-signature-target>
					<SignatureLogo />
				</span>
			</a>
		</div>

		<nav class="site-header__nav" aria-label="Primary">
			<NavLink href={resolve('/')}>Home</NavLink>

			<div
				class="site-header__dropdown"
				bind:this={dropdownEl}
				role="presentation"
				onmouseenter={() => (portfolioOpen = true)}
				onmouseleave={() => (portfolioOpen = false)}
			>
				<button
					type="button"
					class="site-header__dropdown-toggle"
					aria-haspopup="true"
					aria-expanded={portfolioOpen}
					onclick={() => (portfolioOpen = !portfolioOpen)}
				>
					<span class="highlight" class:highlight--on={portfolioActive}>Portfolio</span>
				</button>

				{#if portfolioOpen}
					<ul class="site-header__dropdown-menu">
						{#each portfolioLinks as link (link.href)}
							<li>
								<NavLink href={resolve(link.href)} variant="menu" onclick={closeMenus}>
									{link.label}
								</NavLink>
							</li>
						{/each}
					</ul>
				{/if}
			</div>

			{#each mainLinks as link (link.href)}
				<NavLink href={resolve(link.href)}>{link.label}</NavLink>
			{/each}
		</nav>
	</div>
</header>

<!-- Side panel, opened by the hamburger: the full menu on small screens, extras on large. -->
<div
	class="side-panel__scrim"
	class:side-panel__scrim--open={panelOpen}
	role="presentation"
	onclick={closePanel}
></div>
<div
	id="side-panel"
	class="side-panel"
	class:side-panel--open={panelOpen}
	role="dialog"
	aria-modal="true"
	aria-label="Menu"
	inert={!panelOpen}
>
	<div class="side-panel__head">
		<button
			type="button"
			class="side-panel__close"
			aria-label="Sluit menu"
			bind:this={panelCloseEl}
			onclick={closePanel}
		>
			<Icon name="close" size="1.1rem" />
		</button>
		<ThemeToggle />
	</div>

	<nav class="side-panel__nav" aria-label="Menu">
		<a href={resolve('/')} class="side-panel__link" aria-current={current('/')}>Home</a>
		<p class="side-panel__group">Portfolio</p>
		{#each portfolioLinks as link (link.href)}
			<a
				href={resolve(link.href)}
				class="side-panel__link side-panel__link--sub"
				aria-current={current(link.href)}>{link.label}</a
			>
		{/each}
		{#each mainLinks as link (link.href)}
			<a href={resolve(link.href)} class="side-panel__link" aria-current={current(link.href)}
				>{link.label}</a
			>
		{/each}
	</nav>

	<div class="side-panel__foot">
		<a href="mailto:{contact.email}">{contact.email}</a>
		<p>{contact.place}</p>
		<ul class="side-panel__social">
			{#each socialLinks as link (link.href)}
				<li><a href={link.href} target="_blank" rel="external noreferrer">{link.label}</a></li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.site-header {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 100;
		background: var(--color-bg);
		color: var(--color-text);
		transition:
			background-color 0.4s var(--ease),
			color 0.4s var(--ease);
	}

	.site-header__bar {
		box-sizing: border-box;
		height: var(--header-height);
		padding: 0 clamp(1rem, 0.5rem + 1.5vw, 2.5rem);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.site-header__start {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.site-header__panel-toggle,
	.side-panel__close {
		display: inline-flex;
		background: transparent;
		border: none;
		color: inherit;
		cursor: pointer;
		padding: 0.25rem;
		transition: color 0.25s var(--ease);
	}

	.site-header__panel-toggle:hover,
	.side-panel__close:hover {
		color: var(--color-accent);
	}

	.site-header__logo {
		color: inherit;
		text-decoration: none;
	}

	.site-header__logo-mark {
		display: block;
		width: 9rem;
	}

	/* While the home page intro is on screen it reveals the header and hands its logo over
	   (see SignatureIntro). Keyboard focus always brings the header back. */
	@media (prefers-reduced-motion: no-preference) {
		:global(html:has(.signature-intro)) .site-header:not(:focus-within) {
			opacity: var(--intro-header-reveal, 0);
		}

		:global(html[data-intro-header-hidden]) .site-header:not(:focus-within) {
			pointer-events: none;
		}

		:global(html:has(.signature-intro)) .site-header:not(:focus-within) .site-header__logo-mark {
			opacity: var(--intro-brand-reveal, 0);
		}
	}

	.site-header__nav {
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.site-header__dropdown {
		position: relative;
	}

	.site-header__dropdown-toggle {
		background: transparent;
		border: none;
		color: inherit;
		font: inherit;
		font-size: var(--text-nav);
		font-weight: 500;
		letter-spacing: 0.02em;
		text-transform: uppercase;
		cursor: pointer;
		padding: 0.35rem 0;
		transition: color 0.25s var(--ease);
	}

	.site-header__dropdown-toggle:hover,
	.site-header__dropdown-toggle[aria-expanded='true'] {
		color: var(--color-accent);
	}

	/* Boxed dropdown with hairline rules between items. The top padding bridges the hover gap. */
	.site-header__dropdown-menu {
		position: absolute;
		top: 100%;
		right: -1rem;
		min-width: 12rem;
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
		background: var(--color-bg);
		border: 1px solid var(--color-border);
		animation: dropdown-in 0.25s var(--ease);
	}

	.site-header__dropdown-menu::before {
		content: '';
		position: absolute;
		inset: -0.7rem 0 100% 0;
	}

	.site-header__dropdown-menu li + li {
		border-top: 1px solid var(--color-border);
	}

	@keyframes dropdown-in {
		from {
			opacity: 0;
			transform: translateY(-0.35rem);
		}
	}

	/* Side panel */
	.side-panel__scrim {
		position: fixed;
		inset: 0;
		z-index: 110;
		background: rgb(10 10 9 / 0.6);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.4s var(--ease);
	}

	.side-panel__scrim--open {
		opacity: 1;
		pointer-events: auto;
	}

	.side-panel {
		position: fixed;
		inset: 0 auto 0 0;
		z-index: 120;
		box-sizing: border-box;
		width: min(22rem, 100vw);
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		padding: 1.25rem clamp(1.25rem, 1rem + 1vw, 2.5rem) 2rem;
		overflow-y: auto;
		background: var(--color-bg);
		color: var(--color-text);
		border-right: 1px solid var(--color-border);
		transform: translateX(-100%);
		visibility: hidden;
		transition:
			transform 0.5s var(--ease),
			visibility 0s linear 0.5s;
	}

	.side-panel--open {
		transform: none;
		visibility: visible;
		transition: transform 0.5s var(--ease);
	}

	.side-panel__head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: calc(var(--header-height) - 1.25rem);
	}

	.side-panel__nav {
		display: flex;
		flex-direction: column;
	}

	.side-panel__link {
		padding: 0.55rem 0;
		color: inherit;
		text-decoration: none;
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.25rem;
		transition: color 0.25s var(--ease);
	}

	.side-panel__link--sub {
		padding: 0.3rem 0 0.3rem 1rem;
		font-family: var(--font-body);
		font-weight: 500;
		font-size: var(--text-small);
		color: var(--color-text-muted);
	}

	.side-panel__link:hover,
	.side-panel__link[aria-current='page'] {
		color: var(--color-accent);
	}

	.side-panel__group {
		margin: 0.55rem 0 0.2rem;
		font-family: var(--font-heading);
		font-weight: 700;
		font-size: 1.25rem;
	}

	.side-panel__foot {
		margin-top: auto;
		font-size: var(--text-small);
		color: var(--color-text-muted);
	}

	.side-panel__foot p {
		margin: 0.25rem 0 1rem;
	}

	.side-panel__foot a {
		color: inherit;
	}

	.side-panel__foot a:hover {
		color: var(--color-accent);
	}

	.side-panel__social {
		display: flex;
		gap: 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	@media (max-width: 860px) {
		.site-header__nav {
			display: none;
		}

		.site-header__logo-mark {
			width: 7.5rem;
		}
	}
</style>
