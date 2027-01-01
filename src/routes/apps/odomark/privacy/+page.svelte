<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { odomarkPrivacyContent, odomarkPrivacyPaths } from '$lib/odomarkPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={odomarkPrivacyContent.ko}
	docKind="privacy"
	productSlug="odomark"
	documentPaths={odomarkPrivacyPaths}
/>
