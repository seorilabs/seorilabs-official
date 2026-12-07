<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { stitchPlanPrivacyContent, stitchPlanPrivacyPaths } from '$lib/stitchPlanPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={stitchPlanPrivacyContent.ko}
	docKind="privacy"
	documentPaths={stitchPlanPrivacyPaths}
/>
