<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		crestAndMorphPrivacyContent,
		crestAndMorphPrivacyPaths
	} from '$lib/crestAndMorphPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={crestAndMorphPrivacyContent.en}
	docKind="privacy"
	productSlug="crest-and-morph"
	documentPaths={crestAndMorphPrivacyPaths}
/>
