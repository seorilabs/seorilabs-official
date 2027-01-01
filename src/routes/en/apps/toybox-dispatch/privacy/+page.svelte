<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		toyboxDispatchPrivacyContent,
		toyboxDispatchPrivacyPaths
	} from '$lib/toyboxDispatchPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={toyboxDispatchPrivacyContent.en}
	docKind="privacy"
	productSlug="toybox-dispatch"
	documentPaths={toyboxDispatchPrivacyPaths}
/>
