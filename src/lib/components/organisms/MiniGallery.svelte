<script lang="ts">
	import { resolve } from '$app/paths';

	// TODO: replace the placeholder images with one real photo per portfolio.
	const works = [
		{
			style: 'fantasie',
			title: 'Fantasie',
			description: 'Een artistiek portret in een fantasiewereld die we samen bedenken.',
			src: '/images/hero/placeholder-1.svg',
			alt: 'Voorbeeld uit het portfolio Fantasie',
			hang: 'fantasie'
		},
		{
			style: 'kinderen',
			title: 'Kinderen',
			description: 'Fine-art portretten van je kinderen of kleinkinderen, licht of juist donker.',
			src: '/images/hero/placeholder-2.svg',
			alt: 'Voorbeeld uit het portfolio Kinderen',
			hang: 'kinderen'
		},
		{
			style: 'painterly-portret',
			title: 'Painterly portret',
			description:
				'Een portret in het licht van de oude meesters, met styling en een schilderachtige afwerking.',
			src: '/images/hero/placeholder-3.svg',
			alt: 'Voorbeeld uit het portfolio Painterly portret',
			hang: 'painterly'
		},
		{
			style: 'locatie-en-urbex',
			title: 'Locatie en urbex',
			description: 'Buiten of in een verlaten gebouw, met het licht dat er op dat moment is.',
			src: '/images/hero/placeholder-4.svg',
			alt: 'Voorbeeld uit het portfolio Locatie en urbex',
			hang: 'locatie'
		}
	];
</script>

<section class="salon" aria-labelledby="salon-title">
	<div class="salon__inner">
		<header class="salon__header">
			<h2 id="salon-title" class="salon__title">Portfolio</h2>
			<p class="salon__intro">
				Vier soorten shoots, elk met een eigen sfeer. Kies een stijl om rond te kijken.
			</p>
		</header>

		<ul class="salon__wall">
			{#each works as work (work.style)}
				<li class="salon__work salon__work--{work.hang}">
					<a class="salon__link" href={resolve('/portfolio/[style]', { style: work.style })}>
						<span class="salon__mat">
							<img class="salon__image" src={work.src} alt={work.alt} loading="lazy" />
						</span>
						<span class="salon__label">
							<span class="salon__work-title">{work.title}</span>
							<span class="salon__work-description">{work.description}</span>
						</span>
					</a>
				</li>
			{/each}

			<li class="salon__work salon__work--note">
				<p class="salon__note">
					Benieuwd wat de bewerking doet? Bekijk foto’s van voor en na de bewerking in Photoshop.
				</p>
				<a class="salon__note-link" href={resolve('/editing')}>Bekijk voor en na</a>
			</li>
		</ul>
	</div>
</section>

<style>
	.salon {
		background: var(--color-surface-inverted);
		color: var(--color-text-inverted);
	}

	.salon__inner {
		box-sizing: border-box;
		max-width: var(--page-max);
		margin: 0 auto;
		padding: var(--section-space) var(--gutter);
	}

	.salon__header {
		max-width: 34rem;
		margin-bottom: clamp(3rem, 2rem + 4vw, 6rem);
	}

	.salon__title {
		margin: 0 0 1rem;
		font-family: var(--font-heading);
		font-weight: var(--font-heading-weight);
		font-size: var(--text-h2);
		line-height: 1.1;
	}

	.salon__intro {
		margin: 0;
		color: var(--color-text-inverted-muted);
	}

	/* The salon hang: works of different sizes, hung at different heights. */
	.salon__wall {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		column-gap: 1.5rem;
		row-gap: 4rem;
		align-items: start;
	}

	.salon__work--fantasie {
		grid-column: 1 / span 4;
		--ratio: 3 / 4;
	}

	.salon__work--kinderen {
		grid-column: 5 / span 3;
		margin-top: 7rem;
		--ratio: 1 / 1;
	}

	.salon__work--painterly {
		grid-column: 9 / span 4;
		margin-top: 2.5rem;
		--ratio: 4 / 5;
	}

	.salon__work--locatie {
		grid-column: 3 / span 5;
		--ratio: 3 / 2;
	}

	.salon__work--note {
		grid-column: 9 / span 4;
		align-self: end;
	}

	.salon__link {
		display: block;
		color: inherit;
		text-decoration: none;
	}

	.salon__link:focus-visible {
		outline-color: var(--color-accent-inverted);
		outline-offset: 6px;
	}

	/* A lead-white passe-partout, as if the photo were framed for the wall. */
	.salon__mat {
		display: block;
		padding: clamp(0.5rem, 0.3rem + 0.8vw, 1rem);
		background: var(--color-mat);
		box-shadow: 0 1.5rem 2.5rem -1.5rem rgb(0 0 0 / 0.55);
	}

	.salon__image {
		display: block;
		width: 100%;
		aspect-ratio: var(--ratio);
		object-fit: cover;
		background: var(--color-border-inverted);
	}

	/* The museum label beside each work. */
	.salon__label {
		display: block;
		max-width: 26rem;
		margin-top: 1.25rem;
	}

	.salon__work-title {
		display: block;
		font-family: var(--font-heading);
		font-size: var(--text-h3);
		line-height: 1.2;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.25em;
		transition: text-decoration-color 0.2s ease;
	}

	.salon__link:hover .salon__work-title {
		text-decoration-color: currentColor;
	}

	.salon__work-description {
		display: block;
		margin-top: 0.35rem;
		font-size: var(--text-small);
		line-height: 1.5;
		color: var(--color-text-inverted-muted);
	}

	.salon__note {
		margin: 0 0 1rem;
		max-width: 22rem;
		color: var(--color-text-inverted-muted);
	}

	.salon__note-link {
		color: var(--color-accent-inverted);
		font-weight: 500;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 0.3em;
	}

	.salon__note-link:hover {
		text-decoration-thickness: 2px;
	}

	.salon__note-link:focus-visible {
		outline-color: var(--color-accent-inverted);
	}

	@media (max-width: 860px) {
		.salon__wall {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			row-gap: 3rem;
		}

		.salon__work--fantasie,
		.salon__work--locatie {
			grid-column: 1;
			margin-top: 0;
		}

		.salon__work--kinderen,
		.salon__work--painterly {
			grid-column: 2;
			margin-top: 4rem;
		}

		.salon__work--note {
			grid-column: 1 / -1;
		}
	}

	@media (max-width: 560px) {
		.salon__wall {
			grid-template-columns: minmax(0, 1fr);
		}

		.salon__work--fantasie,
		.salon__work--kinderen,
		.salon__work--painterly,
		.salon__work--locatie,
		.salon__work--note {
			grid-column: 1;
			margin-top: 0;
		}

		/* Keep a little of the salon rhythm on a phone: alternate the hang. */
		.salon__work--kinderen,
		.salon__work--locatie {
			width: 82%;
			margin-left: auto;
		}

		.salon__work--fantasie,
		.salon__work--painterly {
			width: 90%;
		}
	}
</style>
