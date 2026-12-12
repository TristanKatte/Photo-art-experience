<script lang="ts">
	import HeroSlideshow from '$lib/components/organisms/HeroSlideshow.svelte';
	import SignatureIntro from '$lib/components/organisms/SignatureIntro.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Photo &amp; Art Experience | Fine-art en fantasieportretten in Montfoort</title>
	<meta
		name="description"
		content="Andrea van den Haselkamp maakt fine-art-, fantasie- en painterly portretten in het licht van de oude meesters, voor volwassenen en kinderen."
	/>
</svelte:head>

<main>
	<SignatureIntro />
	<HeroSlideshow slides={data.slides} />
</main>
