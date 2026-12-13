<script lang="ts">
	import Icon from '$lib/components/atoms/Icon.svelte';
	import { contact } from '$lib/site';

	let name = $state('');
	let email = $state('');
	let message = $state('');

	// There is no mail backend yet: the form opens the visitor's own mail app, pre-filled.
	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const subject = `Bericht van ${name}`;
		const body = `${message}\n\n${name}\n${email}`;
		window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
	}
</script>

<svelte:head>
	<title>Contact | Photo &amp; Art Experience</title>
</svelte:head>

<main class="page">
	<h1 class="page-title">Contact</h1>

	<ul class="contact-points">
		<li>
			<span class="contact-points__icon"><Icon name="mail" size="1.2rem" /></span>
			<a href="mailto:{contact.email}">{contact.email}</a>
		</li>
		<li>
			<span class="contact-points__icon"><Icon name="instagram" size="1.2rem" /></span>
			<a
				href="https://www.instagram.com/andrea.photo.art.portrait/"
				target="_blank"
				rel="noreferrer">{contact.instagram}</a
			>
		</li>
		<li>
			<span class="contact-points__icon"><Icon name="map-pin" size="1.2rem" /></span>
			<span>{contact.place}</span>
		</li>
	</ul>

	<p class="contact-intro">
		Ik neem een beperkt aantal shoots per maand aan, dus vraag op tijd aan. Een aanvraag is
		vrijblijvend en je hoort binnen 24 uur van me, behalve in het weekend.
	</p>

	<section class="contact-form" aria-labelledby="contact-form-title">
		<h2 id="contact-form-title" class="contact-form__title">Stuur me een bericht</h2>

		<form onsubmit={handleSubmit}>
			<label class="contact-form__field">
				<span class="visually-hidden">Naam</span>
				<input
					type="text"
					name="name"
					autocomplete="name"
					placeholder="Je naam"
					required
					bind:value={name}
				/>
			</label>
			<label class="contact-form__field">
				<span class="visually-hidden">E-mailadres</span>
				<input
					type="email"
					name="email"
					autocomplete="email"
					placeholder="Je e-mailadres"
					required
					bind:value={email}
				/>
			</label>
			<label class="contact-form__field">
				<span class="visually-hidden">Bericht</span>
				<textarea name="message" rows="4" placeholder="Je bericht" required bind:value={message}
				></textarea>
			</label>

			<button type="submit" class="contact-form__send">Verstuur</button>
		</form>
	</section>
</main>

<style>
	.contact-points {
		box-sizing: border-box;
		max-width: var(--content-max);
		margin: clamp(1.5rem, 1rem + 2vw, 2.5rem) auto 0;
		padding: 0 var(--gutter);
		list-style: none;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
		text-align: center;
	}

	.contact-points li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.5rem;
		overflow-wrap: anywhere;
	}

	/* Outlined copper circle that fills on hover. */
	.contact-points__icon {
		display: grid;
		place-items: center;
		width: 4rem;
		height: 4rem;
		border: 1px solid var(--color-accent);
		border-radius: 50%;
		transition:
			background-color 0.3s var(--ease),
			color 0.3s var(--ease);
	}

	.contact-points li:hover .contact-points__icon {
		background: var(--color-accent);
		color: var(--color-on-accent);
	}

	.contact-points a {
		color: inherit;
		text-decoration: none;
		transition: color 0.25s var(--ease);
	}

	.contact-points a:hover {
		color: var(--color-accent);
	}

	.contact-intro {
		box-sizing: border-box;
		max-width: 46rem;
		margin: clamp(2rem, 1.5rem + 2vw, 3rem) auto 0;
		padding: 0 var(--gutter);
		text-align: center;
		color: var(--color-text-muted);
	}

	.contact-form {
		box-sizing: border-box;
		max-width: 34rem;
		margin: clamp(2.5rem, 2rem + 2vw, 4rem) auto 0;
		padding: 0 var(--gutter);
		text-align: center;
	}

	.contact-form__title {
		margin: 0 0 0.5rem;
		font-size: clamp(1.5rem, 1.2rem + 1vw, 2rem);
	}

	.contact-form__field {
		display: block;
		max-width: 22rem;
		margin: 0 auto;
	}

	/* Bare underlined fields with centred italic placeholders. */
	.contact-form__field input,
	.contact-form__field textarea {
		box-sizing: border-box;
		display: block;
		width: 100%;
		padding: 1rem 0 0.6rem;
		border: none;
		border-bottom: 1px solid var(--color-text-muted);
		background: transparent;
		color: var(--color-text);
		font: inherit;
		font-size: var(--text-small);
		text-align: center;
		resize: vertical;
		transition: border-color 0.25s var(--ease);
	}

	.contact-form__field ::placeholder {
		color: var(--color-text-muted);
		font-style: italic;
		opacity: 1;
	}

	.contact-form__field input:focus,
	.contact-form__field textarea:focus {
		outline: none;
		border-bottom-color: var(--color-accent);
	}

	.contact-form__send {
		margin-top: 1.5rem;
		padding: 0.6rem 1.25rem;
		border: 1px solid var(--color-accent);
		background: transparent;
		color: var(--color-text);
		font: inherit;
		font-size: var(--text-micro);
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		cursor: pointer;
		transition:
			background-color 0.25s var(--ease),
			color 0.25s var(--ease);
	}

	.contact-form__send:hover {
		background: var(--color-accent);
		color: var(--color-on-accent);
	}

	@media (max-width: 640px) {
		.contact-points {
			grid-template-columns: 1fr;
		}
	}
</style>
