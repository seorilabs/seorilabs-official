<script lang="ts">
	import type { AnalyticsPlacement } from '$lib/analytics';
	import type { Locale } from '$lib/content';
	import { LEGAL_DOC_KIND_LABEL } from '$lib/legal/docs';
	import type { Product } from '$lib/products/types';
	import StoreLinks from '$lib/ui/StoreLinks.svelte';

	let {
		product,
		locale,
		placement,
		showFree = false
	}: {
		product: Product;
		locale: Locale;
		placement: AnalyticsPlacement;
		/** 무료 게임에도 표시를 붙인다. 유료 표시는 항상 붙는다. */
		showFree?: boolean;
	} = $props();

	// 출시 전에는 공개된 소개 페이지만 연결하고 마켓 버튼은 숨긴다.
	const isLive = $derived(product.status === 'live');
	const landingHref = $derived(
		product.hasLanding ? `${locale === 'ko' ? '' : '/en'}/apps/${product.slug}/` : null
	);
	const name = $derived(product.name[locale]);
	const price = $derived(
		product.paid
			? { ko: '유료', en: 'Paid' }[locale]
			: showFree
				? { ko: '무료', en: 'Free' }[locale]
				: null
	);
</script>

<article data-product={isLive ? product.slug : undefined}>
	{#snippet heading()}
		{#if product.media.icon}
			<img src={product.media.icon} alt="" width="64" height="64" loading="lazy" />
		{/if}
		<span>
			<strong>{name}</strong>
			<span class="tagline">
				{#if price}<span class="price">{price}</span>{/if}
				{product.tagline[locale]}
			</span>
		</span>
	{/snippet}
	{#if isLive}
		<details>
			<summary>{@render heading()}<span class="expand" aria-hidden="true"></span></summary>
			<div class="actions">
				{#if landingHref}<a href={landingHref}>{locale === 'ko' ? '자세히 보기' : 'Learn more'} →</a
					>{/if}
				<StoreLinks channels={product.channels} {locale} productSlug={product.slug} {placement} />
				<div class="docs">
					{#if !product.legal.some((doc) => doc.kind === 'privacy')}<a
							href={locale === 'ko' ? '/privacy/' : '/en/privacy/'}
							>{LEGAL_DOC_KIND_LABEL.privacy[locale]}</a
						>{/if}
					{#each product.legal as doc}
						<a
							href={doc.legacyAnchor
								? doc.legacyAnchor.path + '#' + doc.legacyAnchor.id
								: doc.path[locale]}>{LEGAL_DOC_KIND_LABEL[doc.kind][locale]}</a
						>
					{/each}
				</div>
			</div>
		</details>
	{:else if landingHref}<a class="preview" href={landingHref}>{@render heading()}</a>{:else}<div
			class="preview"
		>
			{@render heading()}
		</div>{/if}
</article>

<style>
	article {
		border-radius: 16px;
		border: 1px solid #d9e3e4;
		background: white;
		min-width: 0;
	}
	article:has(summary:hover),
	article:has(details[open]) {
		border-color: var(--c-accent);
	}
	summary,
	.preview {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 16px;
		min-height: 110px;
	}
	summary {
		cursor: pointer;
		list-style: none;
		border-radius: 16px;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	img {
		border-radius: 15px;
		flex: none;
	}
	summary > span,
	.preview > span {
		min-width: 0;
	}
	strong {
		display: block;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.tagline {
		display: -webkit-box;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		font-size: 0.89rem;
		color: var(--c-muted);
		line-height: 1.5;
		margin-top: 5px;
	}
	.price {
		margin-right: 3px;
		padding: 1px 7px;
		border-radius: 6px;
		background: #e3f0f1;
		color: var(--c-accent-strong);
		font-size: 0.78rem;
		font-weight: 700;
	}
	details[open] strong,
	.preview strong {
		white-space: normal;
	}
	details[open] .tagline,
	.preview .tagline {
		display: block;
	}
	.expand {
		flex: none;
		margin-left: auto;
		width: 9px;
		height: 9px;
		border: solid var(--c-accent);
		border-width: 0 2px 2px 0;
		transform: rotate(45deg);
	}
	details[open] .expand {
		transform: rotate(225deg);
	}
	.actions {
		padding: 0 16px 12px;
		display: grid;
		gap: 8px;
	}
	.docs {
		display: flex;
		flex-wrap: wrap;
		gap: 0 12px;
		font-size: 0.86rem;
	}
	a {
		display: inline-flex;
		align-items: center;
		min-height: 36px;
		color: var(--c-accent-strong);
		font-weight: 600;
	}
	a:hover {
		text-decoration: underline;
	}
	@media (max-width: 480px) {
		summary,
		.preview {
			padding: 12px;
			min-height: 98px;
			gap: 12px;
		}
		img {
			width: 54px;
			height: 54px;
		}
	}
</style>
