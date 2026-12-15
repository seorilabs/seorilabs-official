<script lang="ts">
	import { trackContactClick } from '$lib/analytics';
	import { content, site, type Locale } from '$lib/content';
	import { organizationSchema, webSiteSchema } from '$lib/seo/jsonld';
	import Seo from '$lib/seo/Seo.svelte';
	import { ogImage } from '$lib/seo/urls';
	import Catalog from './products/Catalog.svelte';
	import SiteFooter from './ui/SiteFooter.svelte';
	import SiteHeader from './ui/SiteHeader.svelte';
	import { homeHref, otherLocale } from './ui/nav';
	let { locale }: { locale: Locale } = $props();
	let query = $state('');
	const c = $derived(content[locale]);
	const path = $derived(homeHref(locale));
</script>

<Seo
	title={c.metaTitle}
	description={c.metaDescription}
	{path}
	{locale}
	alternates={[
		{ hreflang: 'ko-KR', path: '/' },
		{ hreflang: 'en', path: '/en/' }
	]}
	xDefaultPath="/"
	image={ogImage(
		locale === 'ko' ? '/og/home-1200x630.png' : '/og/home-en-1200x630.png',
		c.metaTitle
	)}
	jsonLd={[organizationSchema(), webSiteSchema(c.hreflang)]}
/>
<SiteHeader
	{locale}
	onHomeSelect={() => (query = '')}
	currentPath={path}
	otherLocalePath={homeHref(otherLocale(locale))}
/>
<main>
	<Catalog bind:query {locale} />
	<div class="info" id="how">
		<section id="studio">
			<h2>{c.studio.title}</h2>
			<p>{c.studio.body}</p>
			{#if locale === 'en'}<a href="/en/studio/">Studio logo and game splash →</a>{/if}
		</section>
		<section id="support">
			<h2>{c.support.title}</h2>
			<p>{c.support.body}</p>
			<a href={'mailto:' + site.email} onclick={() => trackContactClick('home_support')}
				>{site.email}</a
			>
			{#each c.support.links as link}<a href={link.href}>{link.label}</a>{/each}
		</section>
	</div>
</main>
<SiteFooter {locale} />

<style>
	.info {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 5%;
		width: min(var(--container), 91%);
		margin: 0 auto;
		padding: 36px 0 52px;
		border-top: 1px solid #d3dfe0;
		word-break: keep-all;
		overflow-wrap: anywhere;
	}
	h2 {
		margin: 0;
		font-size: 1.25rem;
	}
	p {
		color: var(--c-muted);
		line-height: 1.65;
	}
	a {
		display: inline-block;
		color: var(--c-accent-strong);
		font-weight: 650;
		margin-right: 16px;
		padding: 10px 0;
	}
	a:hover {
		text-decoration: underline;
	}
	@media (max-width: 720px) {
		.info {
			grid-template-columns: 1fr;
			gap: 28px;
		}
	}
</style>
