<script lang="ts">
	import SignatureLogo from '$lib/components/atoms/SignatureLogo.svelte';

	// Scroll track, as fractions of the pinned distance:
	// write the signature, pause, fly it into the header, then hold before releasing the pin.
	const WRITE_END = 0.55;
	const FLY_START = 0.62;
	const FLY_END = 0.9;

	let trackElement: HTMLDivElement;
	let logoFrame: HTMLDivElement;

	let reducedMotion = $state(false);
	let trackProgress = $state(0);
	// Offset and scale that place the centred logo exactly over the header logo.
	let flight = $state({ x: 0, y: 0, scale: 1 });

	let writeProgress = $derived(clamp(trackProgress / WRITE_END));
	let flyProgress = $derived(
		easeInOutCubic(clamp((trackProgress - FLY_START) / (FLY_END - FLY_START)))
	);
	let landed = $derived(flyProgress >= 1);

	function clamp(value: number) {
		return Math.min(Math.max(value, 0), 1);
	}

	function easeInOutCubic(t: number) {
		return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
	}

	$effect(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = media.matches;
		const handleChange = () => (reducedMotion = media.matches);
		media.addEventListener('change', handleChange);
		return () => media.removeEventListener('change', handleChange);
	});

	$effect(() => {
		if (reducedMotion) return;

		let frame = 0;
		const update = () => {
			frame = 0;
			const distance = trackElement.offsetHeight - window.innerHeight;
			const scrolled = -trackElement.getBoundingClientRect().top;
			trackProgress = distance > 0 ? clamp(scrolled / distance) : 1;

			const target = document.querySelector('[data-signature-target]')?.getBoundingClientRect();
			const origin = logoFrame.getBoundingClientRect();
			if (target && origin.width > 0) {
				flight = {
					x: target.left - origin.left,
					y: target.top - origin.top,
					scale: target.width / origin.width
				};
			}
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};

		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	});

	// The header (outside this component) fades in during the flight and shows its own logo on landing.
	$effect(() => {
		if (reducedMotion) return;

		const root = document.documentElement;
		root.style.setProperty('--intro-header-reveal', String(flyProgress));
		root.style.setProperty('--intro-brand-reveal', landed ? '1' : '0');
		root.toggleAttribute('data-intro-header-hidden', flyProgress === 0);
	});

	$effect(() => {
		const root = document.documentElement;
		return () => {
			root.style.removeProperty('--intro-header-reveal');
			root.style.removeProperty('--intro-brand-reveal');
			root.removeAttribute('data-intro-header-hidden');
		};
	});
</script>

<svelte:head>
	<!-- Without JavaScript nothing would write the signature, so skip the intro entirely. -->
	<noscript>
		<style>
			.signature-intro {
				display: none !important;
			}
			.site-header,
			.site-header__logo-mark {
				opacity: 1 !important;
			}
		</style>
	</noscript>
</svelte:head>

<div class="signature-intro" bind:this={trackElement} aria-hidden="true">
	<div class="signature-intro__stage">
		<p class="signature-intro__cue" style:opacity={1 - clamp(trackProgress / 0.06)}>Scroll</p>
	</div>

	<div class="signature-intro__logo-frame" bind:this={logoFrame}>
		<div
			class="signature-intro__logo"
			class:signature-intro__logo--landed={landed}
			style:--ink-shift={clamp((flyProgress - 0.7) / 0.3)}
			style:transform={`translate(${flight.x * flyProgress}px, ${flight.y * flyProgress}px) scale(${1 + (flight.scale - 1) * flyProgress})`}
		>
			<SignatureLogo progress={writeProgress} />
		</div>
	</div>
</div>

<style>
	/* Tall track: the stage stays pinned while the extra height is scrolled through. */
	.signature-intro {
		position: relative;
		height: 320vh;
		background: var(--color-surface-inverted);
	}

	.signature-intro__stage {
		position: sticky;
		top: 0;
		height: 100vh;
		display: flex;
		align-items: flex-end;
		justify-content: center;
	}

	.signature-intro__cue {
		margin: 0 0 2.5rem;
		color: var(--color-text-inverted-muted);
		font-size: var(--text-small);
		letter-spacing: 0.2em;
		text-transform: uppercase;
	}

	.signature-intro__cue::after {
		content: '';
		display: block;
		width: 1px;
		height: 2.5rem;
		margin: 0.75rem auto 0;
		background: currentColor;
	}

	/* Fixed above the header so the logo can travel into it; the frame itself never moves,
	   which keeps it a stable reference for measuring the flight. */
	.signature-intro__logo-frame {
		position: fixed;
		top: 50%;
		left: 50%;
		z-index: 101;
		width: min(88vw, 64rem);
		translate: -50% -50%;
		pointer-events: none;
	}

	.signature-intro__logo {
		transform-origin: 0 0;
		/* Light while over the dark stage; shifts to the header's text colour only on the final approach. */
		color: color-mix(
			in srgb,
			var(--color-text) calc(var(--ink-shift) * 100%),
			var(--color-text-inverted)
		);
		will-change: transform;
	}

	/* Hand over to the header's own logo, which scrolls and themes with the header. */
	.signature-intro__logo--landed {
		visibility: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		.signature-intro {
			display: none;
		}
	}
</style>
