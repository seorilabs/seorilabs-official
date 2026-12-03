<script lang="ts">
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';
	import {
		cutListOffcutPrivacyContent,
		cutListOffcutPrivacyPaths
	} from '$lib/cutListOffcutPrivacyContent';
</script>

<LegalDocPage
	locale="ko"
	content={cutListOffcutPrivacyContent.ko}
	docKind="privacy"
	documentPaths={cutListOffcutPrivacyPaths}
/>
