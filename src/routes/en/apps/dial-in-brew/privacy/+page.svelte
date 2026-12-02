<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { dialInBrewPrivacyContent, dialInBrewPrivacyPaths } from '$lib/dialInBrewPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={dialInBrewPrivacyContent.en}
	docKind="privacy"
	documentPaths={dialInBrewPrivacyPaths}
/>
