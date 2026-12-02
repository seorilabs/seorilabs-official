<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { dialInBrewPrivacyContent, dialInBrewPrivacyPaths } from '$lib/dialInBrewPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={dialInBrewPrivacyContent.ko}
	docKind="privacy"
	documentPaths={dialInBrewPrivacyPaths}
/>
