<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		crestAndMorphPrivacyContent,
		crestAndMorphPrivacyPaths
	} from '$lib/crestAndMorphPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={crestAndMorphPrivacyContent.ko}
	docKind="privacy"
	productSlug="crest-and-morph"
	documentPaths={crestAndMorphPrivacyPaths}
/>
