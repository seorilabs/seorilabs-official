<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { limitPackPrivacyContent, limitPackPrivacyPaths } from '$lib/limitPackPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={limitPackPrivacyContent.en}
	docKind="privacy"
	documentPaths={limitPackPrivacyPaths}
/>
