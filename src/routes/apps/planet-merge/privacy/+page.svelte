<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { moonToSunPrivacyContent, moonToSunPrivacyPaths } from '$lib/moonToSunPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={moonToSunPrivacyContent.ko}
	docKind="privacy"
	productSlug="planet-merge"
	documentPaths={moonToSunPrivacyPaths}
/>
