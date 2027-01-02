<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { moonToSunPrivacyContent, moonToSunPrivacyPaths } from '$lib/moonToSunPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={moonToSunPrivacyContent.en}
	docKind="privacy"
	productSlug="planet-merge"
	documentPaths={moonToSunPrivacyPaths}
/>
