<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { jomulPrivacyContent, jomulPrivacyPaths } from '$lib/jomulPrivacyContent';
</script>

<LegalDocPage
	locale="ja"
	content={jomulPrivacyContent.ja}
	docKind="privacy"
	productSlug="jomul"
	documentPaths={jomulPrivacyPaths}
/>
