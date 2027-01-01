<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { odomarkPrivacyContent, odomarkPrivacyPaths } from '$lib/odomarkPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={odomarkPrivacyContent.en}
	docKind="privacy"
	productSlug="odomark"
	documentPaths={odomarkPrivacyPaths}
/>
