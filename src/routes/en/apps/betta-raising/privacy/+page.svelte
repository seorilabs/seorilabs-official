<script lang="ts">
	import {
		bettaAtelierPrivacyContent,
		bettaAtelierPrivacyPaths
	} from '$lib/bettaAtelierPrivacyContent';
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
</script>

<LegalDocPage
	locale="en"
	content={bettaAtelierPrivacyContent.en}
	docKind="privacy"
	documentPaths={bettaAtelierPrivacyPaths}
	contactHref="mailto:cs@seorilabs.com?subject=Betta%20Atelier%20account%20deletion%20request"
/>
