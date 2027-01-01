<script lang="ts">
	import {
		bettaAtelierPrivacyContent,
		bettaAtelierPrivacyPaths
	} from '$lib/bettaAtelierPrivacyContent';
	import { site } from '$lib/content';
	import LegalDocPage from '$lib/legal/LegalDocPage.svelte';

	const contactHref = `mailto:${site.email}?subject=${encodeURIComponent('Betta Atelier 계정 삭제 요청')}`;
</script>

<LegalDocPage
	locale="ko"
	content={bettaAtelierPrivacyContent.ko}
	docKind="privacy"
	productSlug="betta-raising"
	documentPaths={bettaAtelierPrivacyPaths}
	{contactHref}
/>
