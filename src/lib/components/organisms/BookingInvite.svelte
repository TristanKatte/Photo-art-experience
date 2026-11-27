<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '$lib/components/atoms/Button.svelte';
</script>

<section class="booking-invite" aria-labelledby="booking-invite-title">
	<div class="booking-invite__inner">
		<h1 id="booking-invite-title" class="booking-invite__title">Neem contact op</h1>

		<div class="booking-invite__body">
			<p>
				Ik neem een beperkt aantal shoots per maand aan, dus vraag op tijd aan. Een aanvraag is
				vrijblijvend en je hoort binnen 24 uur van me, behalve in het weekend.
			</p>

			<div class="booking-invite__actions">
				<Button href={resolve('/booking')}>Boek een fotoshoot</Button>
				<p class="booking-invite__mail">
					Of mail naar <a href="mailto:info@photoartexperience.nl">info@photoartexperience.nl</a>
				</p>
			</div>
		</div>
	</div>
</section>

<style>
	.booking-invite__inner {
		box-sizing: border-box;
		max-width: var(--page-max);
		margin: 0 auto;
		padding: var(--section-space) var(--gutter);
		display: grid;
		grid-template-columns: repeat(12, minmax(0, 1fr));
		column-gap: 1.5rem;
		row-gap: 1.5rem;
	}

	.booking-invite__title {
		grid-column: 1 / span 5;
		margin: 0;
		font-family: var(--font-heading);
		font-weight: var(--font-heading-weight);
		font-size: var(--text-h2);
		line-height: 1.1;
	}

	.booking-invite__body {
		grid-column: 6 / span 6;
		max-width: 34rem;
	}

	.booking-invite__body > p {
		margin: 0 0 2rem;
		font-size: var(--text-lead);
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	.booking-invite__actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
	}

	.booking-invite__mail {
		margin: 0;
		font-size: var(--text-small);
		color: var(--color-text-muted);
	}

	.booking-invite__mail a {
		color: var(--color-accent);
		text-underline-offset: 0.25em;
	}

	@media (max-width: 860px) {
		.booking-invite__title,
		.booking-invite__body {
			grid-column: 1 / -1;
		}
	}
</style>
