<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { stitchPlanPrivacyContent, stitchPlanPrivacyPaths } from '$lib/stitchPlanPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={stitchPlanPrivacyContent.en}
	docKind="privacy"
	documentPaths={stitchPlanPrivacyPaths}
/>
