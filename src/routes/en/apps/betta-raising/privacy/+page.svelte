<script lang="ts">
	import {
		bettaAtelierPrivacyContent,
		bettaAtelierPrivacyPaths
	} from '$lib/bettaAtelierPrivacyContent';
	import { site } from '$lib/content';
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';

	const contactHref = `mailto:${site.email}?subject=${encodeURIComponent('Betta Atelier account deletion request')}`;
</script>

<LegalDocPage
	locale="en"
	content={bettaAtelierPrivacyContent.en}
	docKind="privacy"
	productSlug="betta-raising"
	documentPaths={bettaAtelierPrivacyPaths}
	{contactHref}
/>
