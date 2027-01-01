<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		toyboxDispatchPrivacyContent,
		toyboxDispatchPrivacyPaths
	} from '$lib/toyboxDispatchPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={toyboxDispatchPrivacyContent.ko}
	docKind="privacy"
	productSlug="toybox-dispatch"
	documentPaths={toyboxDispatchPrivacyPaths}
/>
