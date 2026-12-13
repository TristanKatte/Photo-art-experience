<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '$lib/components/atoms/Icon.svelte';
	import SignatureLogo from '$lib/components/atoms/SignatureLogo.svelte';
	import { portfolioLinks, socialLinks, contact } from '$lib/site';

	const year = new Date().getFullYear();

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer class="site-footer">
	<ul class="site-footer__social">
		{#each socialLinks as link (link.href)}
			<li>
				<a href={link.href} target="_blank" rel="external noreferrer">
					<Icon name={link.icon} size="0.85rem" />
					{link.label}
				</a>
			</li>
		{/each}
	</ul>

	<div class="site-footer__main">
		<div class="site-footer__col">
			<a href={resolve('/')} class="site-footer__logo">
				<span class="visually-hidden">Photo &amp; Art Experience</span>
				<SignatureLogo />
			</a>
			<p>
				Fine-art-, fantasie- en painterly portretten in het licht van de oude meesters, voor
				volwassenen en kinderen.
			</p>
		</div>

		<div class="site-footer__col">
			<h2 class="site-footer__heading">Portfolio</h2>
			<ul class="site-footer__list">
				{#each portfolioLinks as link (link.href)}
					<li><a href={resolve(link.href)}>{link.label}</a></li>
				{/each}
			</ul>
		</div>

		<div class="site-footer__col">
			<h2 class="site-footer__heading">Contact</h2>
			<ul class="site-footer__list">
				<li><a href="mailto:{contact.email}">{contact.email}</a></li>
				<li>{contact.place}</li>
				<li><a href={resolve('/booking')}>Boek een fotoshoot</a></li>
			</ul>
		</div>
	</div>

	<div class="site-footer__bottom">
		<small>&copy; {year} Photo &amp; Art Experience. Alle rechten voorbehouden.</small>
		<button
			type="button"
			class="site-footer__to-top"
			onclick={scrollToTop}
			aria-label="Terug naar boven"
		>
			<Icon name="arrow-up" size="0.9rem" />
		</button>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: var(--section-space);
		background: var(--color-bg-raised);
		color: var(--color-text);
		font-size: var(--text-small);
	}

	/* Centred social band with copper dots between the links. */
	.site-footer__social {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin: 0;
		padding: 1rem var(--gutter);
		list-style: none;
		background: var(--color-bg);
		border-bottom: 1px solid var(--color-border);
	}

	.site-footer__social li {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.site-footer__social li + li::before {
		content: '';
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--color-highlight);
	}

	.site-footer__social a {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: inherit;
		text-decoration: none;
		transition: color 0.25s var(--ease);
	}

	.site-footer a:hover {
		color: var(--color-accent);
	}

	.site-footer__main {
		box-sizing: border-box;
		max-width: var(--content-max);
		margin: 0 auto;
		padding: clamp(2.5rem, 2rem + 2vw, 4rem) var(--gutter);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2.5rem;
	}

	.site-footer__col p {
		margin: 1rem 0 0;
		color: var(--color-text-muted);
		max-width: 22rem;
	}

	.site-footer__logo {
		display: block;
		width: 9rem;
		color: inherit;
	}

	.site-footer__heading {
		margin: 0 0 1rem;
		font-size: 1.25rem;
	}

	.site-footer__list {
		margin: 0;
		padding: 0;
		list-style: none;
		color: var(--color-text-muted);
	}

	.site-footer__list li + li {
		margin-top: 0.4rem;
	}

	.site-footer__list a {
		color: inherit;
		text-decoration: none;
		transition: color 0.25s var(--ease);
	}

	.site-footer__bottom {
		box-sizing: border-box;
		max-width: var(--content-max);
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.25rem var(--gutter);
		border-top: 1px solid var(--color-border);
		font-size: var(--text-micro);
		color: var(--color-text-muted);
	}

	.site-footer__to-top {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 50%;
		border: 1px solid var(--color-accent);
		background: transparent;
		color: var(--color-accent);
		cursor: pointer;
		flex-shrink: 0;
		transition:
			background-color 0.25s var(--ease),
			color 0.25s var(--ease);
	}

	.site-footer__to-top:hover {
		background: var(--color-accent);
		color: var(--color-on-accent);
	}

	@media (max-width: 720px) {
		.site-footer__main {
			grid-template-columns: 1fr;
			gap: 2rem;
		}
	}
</style>
