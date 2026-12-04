<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		fretRelayPrivacyContent,
		fretRelayPrivacyPaths
	} from '$lib/fretRelayPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={fretRelayPrivacyContent.ko}
	docKind="privacy"
	documentPaths={fretRelayPrivacyPaths}
/>
