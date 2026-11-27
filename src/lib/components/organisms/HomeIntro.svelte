<section class="home-intro" aria-labelledby="home-intro-title">
	<h1 id="home-intro-title" class="home-intro__statement">
		Mijn naam is Andrea van den Haselkamp. Ik maak fine-art- en fantasieportretten in het licht van
		de oude meesters.
	</h1>

	<div class="home-intro__body">
		<p>
			Licht, kleur en een goed idee: daar begint elk portret. Mijn stijl ligt tussen fine-art,
			fantasie en conceptuele fotografie, soms met een vleugje mode. Ik fotografeer volwassenen en
			kinderen, in een ontspannen sfeer, en werk toe naar een dromerig, schilderachtig beeld dat
			laat zien wie je bent.
		</p>
	</div>
</section>

<style>
	.home-intro {
		box-sizing: border-box;
		max-width: var(--page-max);
		margin: 0 auto;
		padding: var(--section-space) var(--gutter);
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		column-gap: 1.5rem;
		row-gap: 2.5rem;
	}

	.home-intro__statement {
		grid-column: 1 / span 9;
		max-width: 22ch;
		margin: 0;
		font-family: var(--font-heading);
		font-weight: var(--font-heading-weight);
		font-size: var(--text-h2);
		line-height: 1.15;
		letter-spacing: -0.01em;
		text-wrap: balance;
	}

	.home-intro__body {
		grid-column: 6 / span 6;
		max-width: 34rem;
	}

	.home-intro__body p {
		margin: 0;
		font-size: var(--text-lead);
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	@media (max-width: 860px) {
		.home-intro__statement,
		.home-intro__body {
			grid-column: 1 / -1;
		}
	}
</style>
