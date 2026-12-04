<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import { limitPackPrivacyContent, limitPackPrivacyPaths } from '$lib/limitPackPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={limitPackPrivacyContent.ko}
	docKind="privacy"
	documentPaths={limitPackPrivacyPaths}
/>
