<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		fretRelayPrivacyContent,
		fretRelayPrivacyPaths
	} from '$lib/fretRelayPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={fretRelayPrivacyContent.en}
	docKind="privacy"
	documentPaths={fretRelayPrivacyPaths}
/>
