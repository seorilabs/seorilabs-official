<script lang="ts">
	import { ArrowLeft, Mail } from '@lucide/svelte';
	import { tick } from 'svelte';
	import { trackContactClick } from '$lib/analytics';
	import { content, site, type Locale } from '$lib/content';
	import { LEGAL_DOC_KIND_LABEL } from '$lib/legal/docs';
	import type { AppLandingSet } from '$lib/products/landing';
	import { channelUrl } from '$lib/products/storeLinks';
	import type { Product } from '$lib/products/types';
	import { breadcrumbSchema, ORGANIZATION_ID } from '$lib/seo/jsonld';
	import { absoluteUrl, ogImage } from '$lib/seo/urls';
	import Seo from '$lib/seo/Seo.svelte';
	import SiteFooter from '$lib/ui/SiteFooter.svelte';
	import SiteHeader from '$lib/ui/SiteHeader.svelte';
	import StoreLinks from '$lib/ui/StoreLinks.svelte';
	import VideoTile from '$lib/ui/VideoTile.svelte';
	import YouTubeFrame from '$lib/ui/YouTubeFrame.svelte';
	import { catalogLink, homeHref } from '$lib/ui/nav';
	import { videoProducts } from './derive';

	let { product, landing, locale }: { product: Product; landing: AppLandingSet; locale: Locale } =
		$props();

	const c = $derived(landing[locale]);
	const prefix = $derived(locale === 'ko' ? '' : '/en');
	const path = $derived(`${prefix}/apps/${product.slug}/`);
	const otherPath = $derived(`${locale === 'ko' ? '/en' : ''}/apps/${product.slug}/`);
	const catalog = $derived(catalogLink(locale, product.category));
	const supportHref = $derived(`${prefix}/support/`);
	const privacyDoc = $derived(product.legal.find((doc) => doc.kind === 'privacy'));
	const otherDocs = $derived(product.legal.filter((doc) => doc.kind !== 'privacy'));

	const installUrls = $derived(
		product.channels
			.map((channel) => channelUrl(channel))
			.filter((url): url is string => url !== null)
	);

	const appSchema = $derived({
		'@context': 'https://schema.org',
		'@type': ['SoftwareApplication', 'MobileApplication'],
		name: product.name[locale],
		description: product.description?.[locale],
		applicationCategory: c.applicationCategory,
		operatingSystem: c.operatingSystem,
		contentRating: c.contentRating,
		url: absoluteUrl(path),
		...(product.media.icon ? { image: absoluteUrl(product.media.icon) } : {}),
		...(installUrls.length > 0 ? { installUrl: installUrls } : {}),
		...(product.releasedOn ? { datePublished: product.releasedOn } : {}),
		publisher: { '@id': ORGANIZATION_ID },
		// 유료 제품의 가격은 스토어에서 바뀌므로 원장에 적지 않는다. 틀린 값을 알리지 않게 비워 둔다.
		...(product.paid ? {} : { offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' } })
	});

	const videoProduct = $derived(videoProducts.find(({ slug }) => slug === product.slug));
	const video = $derived(videoProduct?.video.youtube[locale]);
	let playing = $state(false);
	let player = $state<HTMLDivElement>();
	async function play() {
		playing = true;
		await tick();
		player?.querySelector('iframe')?.focus();
	}

	const videoSchema = $derived(
		video?.details && {
			'@context': 'https://schema.org',
			'@type': 'VideoObject',
			name: video.details.title,
			description: video.details.description,
			thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
			uploadDate: `${video.details.uploadedOn}T00:00:00+09:00`,
			duration: `PT${video.details.seconds}S`,
			embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
			inLanguage: locale,
			publisher: { '@id': ORGANIZATION_ID }
		}
	);

	const faqSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: c.faq.map((item) => ({
			'@type': 'Question',
			name: item.q,
			acceptedAnswer: { '@type': 'Answer', text: item.a }
		}))
	});
</script>

<Seo
	title={c.metaTitle}
	description={c.metaDescription}
	{path}
	{locale}
	alternates={[
		{ hreflang: 'ko-KR', path: `/apps/${product.slug}/` },
		{ hreflang: 'en', path: `/en/apps/${product.slug}/` }
	]}
	xDefaultPath={`${landing.defaultLocale === 'en' ? '/en' : ''}/apps/${product.slug}/`}
	image={ogImage(
		product.media.ogImage?.[locale] ??
			`/og/${product.category}s${locale === 'ko' ? '' : '-en'}-1200x630.png`,
		c.title
	)}
	jsonLd={[
		breadcrumbSchema([
			{ name: site.name, path: homeHref(locale) },
			catalog,
			{ name: product.name[locale], path }
		]),
		appSchema,
		faqSchema,
		...(videoSchema ? [videoSchema] : [])
	]}
/>

<div class="page" class:pixel-art={c.pixelArt}>
	<SiteHeader {locale} otherLocalePath={otherPath} currentPath={catalog.path} />

	<main>
		<section class="hero">
			<a class="back" href={catalog.path}>
				<ArrowLeft size={17} aria-hidden="true" />
				<span
					>{locale === 'ko'
						? `${catalog.name} 목록으로`
						: `Back to ${catalog.name.toLowerCase()}`}</span
				>
			</a>
			<div class="hero-head">
				{#if product.media.icon}
					<img class="app-icon" src={product.media.icon} alt="" width="88" height="88" />
				{/if}
				<div>
					<p class="kicker">{c.kicker}</p>
					<h1>{c.title}</h1>
				</div>
			</div>
			<p class="lead">{c.lead}</p>
			<StoreLinks
				channels={product.channels}
				{locale}
				productSlug={product.slug}
				placement="landing_hero"
				size="large"
			/>
			<ul class="facts">
				{#each c.quickFacts as fact (fact)}
					<li>{fact}</li>
				{/each}
			</ul>
		</section>

		{#if videoProduct && video}
			<section class="section" id="video" aria-labelledby="video-title">
				<h2 id="video-title">{content[locale].videos.single}</h2>
				<div
					bind:this={player}
					class="video"
					class:portrait={videoProduct.video.orientation === 'portrait'}
				>
					{#if playing}
						<YouTubeFrame id={video.id} title={video.details?.title ?? product.name[locale]} />
					{:else}
						<VideoTile
							product={videoProduct}
							{locale}
							label={content[locale].videos.watch}
							onplay={play}
						/>
					{/if}
				</div>
			</section>
		{/if}

		{#each c.sections as section (section.id)}
			<section class="section" id={section.id} aria-labelledby={`${section.id}-title`}>
				<h2 id={`${section.id}-title`}>
					{section.title}
					{#if section.kind === 'changelog'}<span class="version">{section.version}</span>{/if}
				</h2>

				{#if section.kind === 'prose'}
					{#each section.paragraphs as paragraph (paragraph)}
						<p class="prose">{paragraph}</p>
					{/each}
				{:else if section.kind === 'feature-list' || section.kind === 'audience'}
					<ul class="items" class:audience={section.kind === 'audience'}>
						{#each section.items as item (item.title)}
							<li>
								<strong>{item.title}</strong>
								<span>{item.body}</span>
							</li>
						{/each}
					</ul>
				{:else if section.kind === 'policy' || section.kind === 'changelog'}
					<ul class="bullets">
						{#each section.bullets as bullet (bullet)}
							<li>{bullet}</li>
						{/each}
					</ul>
				{/if}

				{#if section.kind !== 'policy' && section.kind !== 'changelog' && section.media}
					<div
						class="shots"
						class:single={section.media.length === 1}
						class:wide={section.media.every(({ width, height }) => width > height)}
					>
						{#each section.media as media (media.src)}
							<img
								src={media.src}
								alt={media.alt}
								width={media.width}
								height={media.height}
								loading="lazy"
								decoding="async"
							/>
						{/each}
					</div>
				{/if}
			</section>
		{/each}

		<section class="install" aria-labelledby="install-title">
			<h2 id="install-title">{c.installCtaTitle}</h2>
			<StoreLinks
				channels={product.channels}
				{locale}
				productSlug={product.slug}
				placement="landing_install"
				size="large"
			/>
		</section>

		<section class="section" id="faq" aria-labelledby="faq-title">
			<h2 id="faq-title">{locale === 'ko' ? '자주 묻는 질문' : 'Frequently asked questions'}</h2>
			<dl class="faq">
				{#each c.faq as item (item.q)}
					<div>
						<dt>{item.q}</dt>
						<dd>{item.a}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<section class="support" aria-labelledby="support-title">
			<h2 id="support-title">{c.support.title}</h2>
			<ul>
				<li>
					<a href={privacyDoc?.path[locale] ?? `${prefix}/privacy/`}>{c.support.privacyLabel}</a>
				</li>
				{#each otherDocs as doc (doc.kind)}
					<li>
						<a href={doc.path[locale] + (doc.legacyAnchor ? `#${doc.legacyAnchor.id}` : '')}
							>{LEGAL_DOC_KIND_LABEL[doc.kind][locale]}</a
						>
					</li>
				{/each}
				{#each product.scopedDocs ?? [] as doc (doc.path[locale])}
					<li><a href={doc.path[locale]}>{doc.label[locale]}</a></li>
				{/each}
				<li><a href={supportHref}>{c.support.supportLabel}</a></li>
				<li>
					<a href={`mailto:${site.email}`} onclick={() => trackContactClick('product_support')}>
						<Mail size={16} aria-hidden="true" />
						<span>{site.email}</span>
					</a>
				</li>
			</ul>
		</section>
	</main>

	<SiteFooter {locale} />
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		min-height: 100svh;
		background: var(--c-surface);
	}

	main {
		flex: 1;
		width: min(880px, calc(100% - 40px));
		margin: 0 auto;
		padding: 24px 0 72px;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		color: var(--c-accent);
		font-size: 0.9rem;
		font-weight: 700;
	}

	.hero-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 18px;
		margin-top: 26px;
	}

	/* 글자를 크게 키워도 제품 이름이 화면 밖으로 잘리지 않게 한다. */
	.hero-head > div {
		flex: 1 1 min-content;
		min-width: 0;
		overflow-wrap: break-word;
	}

	.app-icon {
		width: 88px;
		height: 88px;
		border-radius: 20px;
	}

	.kicker {
		margin: 0;
		color: var(--c-accent);
		font-size: 0.82rem;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		word-break: keep-all;
	}

	h1 {
		margin: 8px 0 0;
		color: #10191e;
		font-size: 2.3rem;
		line-height: 1.16;
		word-break: keep-all;
		text-wrap: balance;
	}

	.lead {
		margin: 20px 0 24px;
		max-width: 64ch;
		color: rgba(19, 32, 39, 0.78);
		font-size: 1.06rem;
		line-height: 1.78;
		word-break: keep-all;
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 22px 0 0;
		padding: 0;
		list-style: none;
	}

	.facts li {
		padding: 5px 12px;
		border-radius: 999px;
		background: var(--c-surface-alt);
		color: var(--c-accent-strong);
		font-size: 0.84rem;
		font-weight: 700;
	}

	.section {
		margin-top: 64px;
	}

	.section h2 {
		margin: 0;
		color: var(--c-text-strong);
		font-size: 1.54rem;
		line-height: 1.3;
		word-break: keep-all;
		text-wrap: balance;
	}

	.version {
		margin-left: 8px;
		color: var(--c-muted);
		font-size: 0.94rem;
		font-weight: 700;
		font-variant-numeric: tabular-nums;
	}

	.prose {
		margin: 16px 0 0;
		max-width: 64ch;
		color: rgba(19, 32, 39, 0.78);
		line-height: 1.8;
		word-break: keep-all;
	}

	.items {
		display: grid;
		gap: 18px;
		margin: 24px 0 0;
		padding: 0;
		list-style: none;
	}

	.items.audience {
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	}

	.items li {
		display: grid;
		gap: 5px;
	}

	.items strong {
		color: var(--c-text-strong);
		font-size: 1rem;
	}

	.items span {
		max-width: 62ch;
		color: rgba(19, 32, 39, 0.72);
		line-height: 1.72;
		word-break: keep-all;
	}

	.bullets {
		margin: 22px 0 0;
		padding-left: 20px;
		max-width: 66ch;
		color: rgba(19, 32, 39, 0.78);
		line-height: 1.8;
	}

	.bullets li {
		margin-bottom: 10px;
		word-break: keep-all;
	}

	.shots {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 270px));
		gap: 16px;
		margin-top: 28px;
	}

	.shots.wide {
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
	}

	/* 가로 화면이 홀수 장이면 마지막 장을 한 줄로 펴서 빈칸을 남기지 않는다. */
	.shots.wide img:last-child:nth-child(odd) {
		grid-column: 1 / -1;
	}

	.shots img {
		width: 100%;
		height: auto;
		border: 1px solid rgba(19, 32, 39, 0.1);
		border-radius: var(--r-sm);
		background: #fff;
	}

	.video {
		max-width: 640px;
		aspect-ratio: 16 / 9;
		margin-top: 24px;
		overflow: hidden;
		border-radius: 18px;
	}

	.video.portrait {
		max-width: 300px;
		aspect-ratio: 9 / 16;
	}

	/* 화면 사진은 줄여서 보여 주므로 뺀다. 픽셀 방식으로 줄이면 글자 획이 빠진다. */
	.pixel-art .app-icon {
		image-rendering: pixelated;
	}

	.install {
		margin-top: 64px;
		padding: 32px;
		border-radius: var(--r-sm);
		background: var(--c-surface-alt);
	}

	.install h2 {
		margin: 0 0 20px;
		color: var(--c-text-strong);
		font-size: 1.4rem;
		word-break: keep-all;
		text-wrap: balance;
	}

	.faq {
		margin: 26px 0 0;
		border-top: 1px solid rgba(19, 32, 39, 0.1);
	}

	.faq div {
		padding: 18px 0;
		border-bottom: 1px solid rgba(19, 32, 39, 0.1);
	}

	.faq dt {
		color: var(--c-text-strong);
		font-weight: 700;
		word-break: keep-all;
	}

	.faq dd {
		margin: 8px 0 0;
		max-width: 66ch;
		color: rgba(19, 32, 39, 0.74);
		line-height: 1.75;
		word-break: keep-all;
	}

	.support {
		margin-top: 56px;
	}

	.support h2 {
		margin: 0;
		color: var(--c-text-strong);
		font-size: 1.2rem;
	}

	.support ul {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 20px;
		margin: 10px 0 0;
		padding: 0;
		list-style: none;
	}

	.support a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 36px;
		color: var(--c-accent);
		font-weight: 700;
	}

	.support a:hover {
		color: var(--c-accent-strong);
	}

	@media (max-width: 720px) {
		main {
			width: calc(100% - 32px);
		}

		h1 {
			font-size: 1.8rem;
		}

		.hero-head {
			gap: 14px;
		}

		.app-icon {
			width: 66px;
			height: 66px;
			border-radius: 16px;
		}

		.install {
			padding: 24px 20px;
		}

		.shots {
			grid-template-columns: 1fr;
			max-width: 300px;
		}

		.shots.wide {
			max-width: none;
		}
	}
</style>
