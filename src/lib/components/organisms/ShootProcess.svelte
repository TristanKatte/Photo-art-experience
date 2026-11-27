<script lang="ts">
	const steps = [
		{
			title: 'Kennismaking',
			text: 'Je vertelt je verhaal en wat je voor ogen hebt. Samen bedenken we het portret.'
		},
		{
			title: 'Moodboard',
			text: 'Ik werk het idee uit in een moodboard en een korte beschrijving, zodat we weten waar we naartoe werken.'
		},
		{
			title: 'De shoot',
			text: 'Styling, haar, make-up en poseren: ik begeleid je van begin tot eind, in een ontspannen sfeer.'
		},
		{
			title: 'Bewerking en print',
			text: 'Ik bewerk de foto’s in Photoshop tot het schilderachtige eindresultaat. Je kunt ze ook laten afdrukken.'
		}
	];
</script>

<section class="process" aria-labelledby="process-title">
	<h1 id="process-title" class="process__title">Zo verloopt een shoot</h1>

	<ol class="process__steps">
		{#each steps as step, i (step.title)}
			<li class="process__step">
				<span class="process__number" aria-hidden="true">{i + 1}</span>
				<h2 class="process__step-title">{step.title}</h2>
				<p class="process__step-text">{step.text}</p>
			</li>
		{/each}
	</ol>
</section>

<style>
	.process {
		box-sizing: border-box;
		max-width: var(--page-max);
		margin: 0 auto;
		padding: var(--section-space) var(--gutter);
	}

	.process__title {
		margin: 0 0 3rem;
		font-family: var(--font-heading);
		font-weight: var(--font-heading-weight);
		font-size: var(--text-h2);
		line-height: 1.1;
	}

	.process__steps {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 2.5rem 1.5rem;
	}

	.process__step {
		padding-top: 1.25rem;
		border-top: 1px solid var(--color-border);
	}

	.process__number {
		display: block;
		margin-bottom: 1.5rem;
		font-family: var(--font-heading);
		font-size: 3rem;
		line-height: 1;
		color: var(--color-accent);
	}

	.process__step-title {
		margin: 0 0 0.5rem;
		font-size: var(--text-body);
		font-weight: 500;
	}

	.process__step-text {
		margin: 0;
		max-width: 30ch;
		color: var(--color-text-muted);
	}

	@media (max-width: 960px) {
		.process__steps {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 560px) {
		.process__steps {
			grid-template-columns: minmax(0, 1fr);
		}

		.process__number {
			margin-bottom: 1rem;
			font-size: 2.25rem;
		}
	}
</style>
