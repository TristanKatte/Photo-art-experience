<script lang="ts">
	const STORAGE_KEY = 'theme';

	let { vertical = false }: { vertical?: boolean } = $props();

	let isDark = $state(false);

	function resolveIsDark(): boolean {
		const explicit = document.documentElement.getAttribute('data-theme');
		if (explicit === 'dark') return true;
		if (explicit === 'light') return false;
		return window.matchMedia('(prefers-color-scheme: dark)').matches;
	}

	$effect(() => {
		isDark = resolveIsDark();

		const media = window.matchMedia('(prefers-color-scheme: dark)');
		function handleChange() {
			if (!document.documentElement.getAttribute('data-theme')) {
				isDark = media.matches;
			}
		}
		// Keep every toggle on the page in step (the rail and the side panel both have one).
		const observer = new MutationObserver(() => (isDark = resolveIsDark()));
		observer.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		media.addEventListener('change', handleChange);
		return () => {
			media.removeEventListener('change', handleChange);
			observer.disconnect();
		};
	});

	function toggle() {
		const next = isDark ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', next);
		localStorage.setItem(STORAGE_KEY, next);
		isDark = next === 'dark';
	}
</script>

<!-- The label names the theme the button switches to, as on the reference design. -->
<button
	type="button"
	class="theme-toggle"
	class:theme-toggle--vertical={vertical}
	class:theme-toggle--dark={isDark}
	onclick={toggle}
	aria-label={isDark ? 'Schakel naar licht thema' : 'Schakel naar donker thema'}
	aria-pressed={isDark}
>
	<span class="theme-toggle__knob" aria-hidden="true"></span>
	<span class="theme-toggle__label" aria-hidden="true">{isDark ? 'Light' : 'Dark'}</span>
</button>

<style>
	.theme-toggle {
		--track: 5rem;
		position: relative;
		display: inline-flex;
		align-items: center;
		box-sizing: border-box;
		width: var(--track);
		height: 2.25rem;
		padding: 0 0.25rem;
		border: 1px solid var(--color-border);
		border-radius: 999px;
		background: var(--color-bg-raised);
		color: var(--color-text);
		font: inherit;
		font-size: var(--text-micro);
		font-weight: 600;
		cursor: pointer;
		flex-shrink: 0;
		transition:
			background-color 0.4s var(--ease),
			border-color 0.4s var(--ease);
	}

	.theme-toggle:hover {
		border-color: var(--color-accent);
	}

	.theme-toggle__knob {
		position: absolute;
		top: 0.2rem;
		left: 0.2rem;
		width: 1.75rem;
		height: 1.75rem;
		border-radius: 50%;
		background: var(--color-text);
		transition: transform 0.4s var(--ease);
	}

	.theme-toggle--dark .theme-toggle__knob {
		transform: translateX(calc(var(--track) - 2.25rem));
	}

	.theme-toggle__label {
		position: relative;
		margin-left: auto;
		padding-right: 0.35rem;
	}

	.theme-toggle--dark .theme-toggle__label {
		margin-left: 0;
		margin-right: auto;
		padding: 0 0 0 0.35rem;
	}

	/* Upright on the side rail; reads bottom to top. */
	.theme-toggle--vertical {
		transform: rotate(-90deg);
	}
</style>
