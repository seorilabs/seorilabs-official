<script lang="ts">
	import Catalog from './Catalog.svelte';
	import type { ProductCategory } from './types';
	import { site, type Locale } from '$lib/content';
	import { appsIndexContent } from '$lib/products/appsIndexContent';
	import { liveProducts } from '$lib/products/derive';
	import { breadcrumbSchema } from '$lib/seo/jsonld';
	import { absoluteUrl, ogImage } from '$lib/seo/urls';
	import Seo from '$lib/seo/Seo.svelte';

	import SiteFooter from '$lib/ui/SiteFooter.svelte';
	import SiteHeader from '$lib/ui/SiteHeader.svelte';
	import { homeHref } from '$lib/ui/nav';

	let { locale, category = 'app' }: { locale: Locale; category?: ProductCategory } = $props();
	const c = $derived(appsIndexContent[locale][category]);
	const base = $derived('/' + category + 's/');
	const path = $derived((locale === 'ko' ? '' : '/en') + base);
	const otherPath = $derived((locale === 'ko' ? '/en' : '') + base);
	const itemList = $derived({
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: c.title,
		itemListElement: liveProducts
			.filter((p) => p.category === category)
			.map((product, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: product.name[locale],
				...(product.hasLanding
					? { url: absoluteUrl(`${locale === 'ko' ? '' : '/en'}/apps/${product.slug}/`) }
					: {})
			}))
	});
</script>

<Seo
	title={c.title + ' | ' + site.name}
	description={c.description}
	{path}
	{locale}
	alternates={[
		{ hreflang: 'ko-KR', path: base },
		{ hreflang: 'en', path: '/en' + base }
	]}
	xDefaultPath={base}
	image={ogImage(locale === 'ko' ? '/og/apps-1200x630.png' : '/og/apps-en-1200x630.png', c.title)}
	jsonLd={[
		breadcrumbSchema([
			{ name: site.name, path: homeHref(locale) },
			{ name: c.title, path }
		]),
		itemList
	]}
/>

<SiteHeader {locale} otherLocalePath={otherPath} currentPath={path} />
<main><Catalog {locale} {category} /></main>
<SiteFooter {locale} />
