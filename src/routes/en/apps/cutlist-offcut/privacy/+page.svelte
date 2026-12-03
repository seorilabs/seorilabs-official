<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		cutListOffcutPrivacyContent,
		cutListOffcutPrivacyPaths
	} from '$lib/cutListOffcutPrivacyContent';
</script>

<LegalDocPage
	locale="en"
	content={cutListOffcutPrivacyContent.en}
	docKind="privacy"
	documentPaths={cutListOffcutPrivacyPaths}
/>
