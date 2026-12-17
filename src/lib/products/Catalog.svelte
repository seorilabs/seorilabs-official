<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { Search, ArrowUpRight, X } from '@lucide/svelte';
	import { bookSeries, content, webServices, type Locale } from '$lib/content';
	import ProductCard from '$lib/ui/ProductCard.svelte';
	import { catalogLink } from '$lib/ui/nav';
	import { appsIndexContent } from './appsIndexContent';
	import { liveProducts, upcomingProducts } from './derive';
	import type { ProductCategory } from './types';
	let {
		locale,
		category,
		query = $bindable('')
	}: { locale: Locale; category?: ProductCategory; query?: string } = $props();
	const c = $derived(appsIndexContent[locale]);

	let input: HTMLInputElement;

	const normalize = (value: string) => value.toLowerCase().replace(/[\s,:]+/g, '');
	const term = $derived(normalize(query));
	afterNavigate(({ from }) => {
		if (from) query = '';
	});
	function reset() {
		query = '';
		input.focus();
	}
	const services = $derived(
		category
			? []
			: webServices.filter(
					({ href, copy }) =>
						normalize(href).includes(term) ||
						Object.values(copy).some(({ name, description, action }) =>
							[name, description, action].some((text) => normalize(text).includes(term))
						)
				)
	);
	const categories: ProductCategory[] = ['app', 'game'];
	const groups = $derived(
		categories
			.filter((k) => !category || category === k)
			.map((kind) => {
				const items = liveProducts.filter(
					(p) =>
						p.category === kind &&
						[
							...(p.searchAliases ?? []),
							p.name.ko,
							p.name.en,
							p.tagline.ko,
							p.tagline.en,
							p.description?.[locale] ?? ''
						].some((v) => normalize(v).includes(term))
				);
				return {
					kind,
					items,
					link: catalogLink(locale, kind),
					limit: category || term ? items.length : kind === 'app' ? 3 : 6
				};
			})
	);
	const books = $derived(bookSeries.copy[locale]);
	const showBooks = $derived(
		!category &&
			[
				bookSeries.href,
				...Object.values(bookSeries.copy).flatMap((copy) => Object.values(copy))
			].some((text) => normalize(text).includes(term))
	);
	const count = $derived(
		groups.reduce((n, g) => n + g.items.length, services.length + Number(showBooks))
	);
	const upcoming = $derived(upcomingProducts.filter((p) => p.category === category));
</script>

<div class="catalog">
	{#if category}
		<h1>{c[category].title}</h1>
		<p>{c[category].description}</p>
	{:else}<h1 class="sr">{content[locale].metaTitle}</h1>{/if}
	<div class="search" role="search">
		<Search size={22} aria-hidden="true" />
		<input
			bind:this={input}
			type="search"
			placeholder={c.search}
			aria-label={c.search}
			bind:value={query}
		/>
		{#if query}<button onclick={reset} aria-label={c.reset}><X size={20} /></button>{/if}
	</div>
	<div class="sr" role="status">{term ? c.results + ' ' + count : ''}</div>
	{#if !count}<div class="empty">{c.empty}<button onclick={reset}>{c.reset}</button></div>{/if}
	{#if !category}
		<section id="web" hidden={!services.length}>
			<h2>{content[locale].webTitle}<small>{services.length}</small></h2>
			<div class="grid sites" class:compact={services.length <= 2}>
				{#each services as service (service.href)}
					{@const copy = service.copy[locale]}
					<a
						class="service"
						class:storefront={service.art === 'storefront'}
						class:company={service.art === 'company'}
						href={service.href}
					>
						<strong>{copy.name}</strong>
						<p>{copy.description}</p>
						<span
							>{copy.action}
							<ArrowUpRight size={17} aria-hidden="true" />
							{#if locale === 'en'}<small class="language">Korean only</small>{/if}
						</span>
						<svg viewBox="0 0 206 146" aria-hidden="true">
							{#if service.art === 'storefront'}
								<path fill="currentColor" opacity=".15" d="M6 105 42 78h139l25 19v49H6Z" />
								<path fill="#fffcf1" d="M33 47h149v99H33Z" />
								<path
									fill="currentColor"
									opacity=".22"
									d="M34 70h148v10H34zM43 88h72v44H43zM129 88h40v58h-40z"
								/>
								<g stroke="currentColor" fill="none" stroke-width="4">
									<path d="M33 65v81m149-81v81M43 88h72v44H43zM79 88v44M129 146V88h40v58" />
									<path stroke-linecap="round" d="M137 115v8" />
								</g>
								<path d="M50 123 76 97m9 23 21-21" stroke="white" stroke-width="5" />
								<g transform="translate(17 0)">
									{#each [0, 1, 2, 3, 4, 5, 6] as i}
										<path
											fill={i % 2 ? '#fff9eb' : 'currentColor'}
											d={'M' +
												i * 26 +
												' 55 L' +
												(17 + i * 21) +
												' 20h21L' +
												(i * 26 + 26) +
												' 55v5a13 13 0 0 1-26 0Z'}
										/>
									{/each}
									<path fill="currentColor" opacity=".16" d="M0 55h182v5H0z" />
								</g>
							{:else}
								{#each service.art === 'chart' ? [58, 21, 49, 38, 76] : [85, 55, 71, 14, 44] as y, i}
									<g transform={'translate(' + (6 + 40 * i) + ' ' + y + ')'}>
										<path fill="currentColor" opacity={(i + 1) / 10} d="M0 0l22 -9 16 9v140h-38Z" />
										<path fill="currentColor" opacity=".25" d="M0 0l22 -9v140h-22Z" />
										<path
											stroke="white"
											stroke-width="5"
											stroke-dasharray="5 8"
											d="M7 8v140M15 6v140M30 6v140"
										/>
									</g>
								{/each}
								<g stroke="currentColor">
									{#if service.art === 'chart'}
										<path stroke-width="5" fill="none" d="M0 128 59 85 90 99 173 17m-29 0h29v29" />
									{:else}
										<circle
											cx="86"
											cy="64"
											r="39"
											fill="white"
											fill-opacity=".6"
											stroke-width="8"
										/><path stroke-width="12" d="m112 92 43 43" />
									{/if}
								</g>
							{/if}</svg
						>
					</a>
				{/each}
			</div>
		</section>
	{/if}
	{#each groups as group (group.kind)}
		{#if group.items.length}
			<section id={group.kind + 's'}>
				<div class="heading">
					<h2>
						{category ? (locale === 'ko' ? '전체' : 'All') : group.link.name}<small
							>{group.items.length}</small
						>
					</h2>
					{#if !category}<a href={group.link.path} aria-label={group.link.name + ' ' + c.more}
							>{c.more} →</a
						>{/if}
				</div>
				<div class="grid">
					{#each group.items.slice(0, group.limit) as product (product.slug)}
						<ProductCard {locale} {product} placement={category ? 'apps_card' : 'home_card'} />
					{/each}
				</div>
			</section>
		{/if}
	{/each}
	{#if !category}
		<section id="books" hidden={!showBooks}>
			<h2>{books.title}</h2>
			<a class="series" href={bookSeries.href}>
				<div class="text">
					<strong>{books.name}</strong>
					<p>{books.description}</p>
					<span
						>{books.action}
						<ArrowUpRight size={17} aria-hidden="true" />
						{#if books.note}<small class="language">{books.note}</small>{/if}
					</span>
				</div>
				<div class="covers">
					{#each bookSeries.covers as cover (cover)}
						<img src={cover} alt="" width="360" height="576" loading="lazy" />
					{/each}
				</div>
			</a>
		</section>
	{/if}
	{#if !term && upcoming.length}
		<section>
			<h2>{c.upcoming}</h2>
			<div class="grid">
				{#each upcoming as product (product.slug)}<ProductCard
						{locale}
						{product}
						placement="apps_card"
					/>{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	.catalog {
		width: min(var(--container), 91%);
		margin: 0 auto;
		padding: 32px 0 52px;
		word-break: keep-all;
		overflow-wrap: anywhere;
	}
	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	h1 {
		margin: 0;
	}
	p {
		color: var(--c-muted);
		line-height: 1.5;
	}
	.search,
	.heading,
	button,
	.service span,
	.series span {
		display: flex;
		align-items: center;
		color: var(--c-accent-strong);
	}
	.search {
		gap: 12px;
		padding: 0 18px;
		background: white;
		border: 1px solid #c9d9dc;
		border-radius: 17px;
	}
	.search:focus-within {
		outline: 2px solid var(--c-accent);
	}
	input {
		min-width: 0;
		flex: 1;
		border: none;
		background: none;
		padding: 18px 0;
		outline: none;
		color: inherit;
	}
	input::-webkit-search-cancel-button {
		display: none;
	}
	button {
		background: none;
		border: 0;
		cursor: pointer;
		min-height: 44px;
		justify-content: center;
		min-width: 44px;
	}
	.empty {
		padding: 56px 0;
		text-align: center;
	}
	.empty button {
		margin: auto;
		text-decoration: underline;
	}
	section {
		margin-top: 30px;
		scroll-margin-top: 24px;
	}
	.heading {
		justify-content: space-between;
		margin-bottom: 14px;
	}
	.heading a {
		font-weight: 650;
		font-size: 0.93rem;
		padding: 10px 0;
	}
	.heading a:hover,
	.service:hover span,
	.series:hover span {
		text-decoration: underline;
	}
	h2 {
		margin: 0;
		color: var(--c-ink);
		font-size: 1.46rem;
	}
	small {
		font-size: 0.95rem;
		color: var(--c-muted);
		font-weight: 500;
		margin-left: 10px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
		align-items: start;
	}
	.sites.compact {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	.sites {
		margin-top: 18px;
		align-items: stretch;
	}
	.service {
		display: flex;
		flex-direction: column;
		position: relative;
		overflow: hidden;
		padding: 26px;
		min-height: 192px;
		background: #dcefee;
		border-radius: 20px;
	}
	.storefront {
		background: #faebd6;
	}
	.service.storefront > svg,
	.storefront span {
		color: #995023;
	}
	.company {
		background: #e6edf7;
	}
	.service.company > svg {
		color: #365c88;
	}
	.service strong,
	.series strong {
		font-size: 1.55rem;
		letter-spacing: -0.04em;
	}
	.service p {
		width: 65%;
		margin: 9px 0 18px;
		color: #374e59;
	}
	.service span,
	.series span {
		gap: 5px;
		font-weight: 650;
		font-size: 0.9rem;
		margin-top: auto;
		flex-wrap: wrap;
	}
	.service span {
		max-width: 65%;
	}
	.series {
		display: flex;
		justify-content: space-between;
		gap: 32px;
		min-height: 232px;
		margin-top: 18px;
		padding: 30px 40px 0 26px;
		overflow: hidden;
		background: #ece7f3;
		border-radius: 20px;
	}
	.series .text {
		display: flex;
		flex-direction: column;
		max-width: 440px;
		padding-bottom: 30px;
	}
	.series p {
		margin: 9px 0 18px;
		color: #463f57;
	}
	.series span {
		color: #6a4390;
	}
	.covers {
		display: flex;
		flex: none;
		align-items: flex-start;
		align-self: flex-end;
		gap: 14px;
		/* 표지보다 낮게 잡아 카드 바닥에서 아래쪽이 잘리게 한다. */
		height: 202px;
	}
	.covers img {
		width: 132px;
		height: auto;
		border-radius: 8px;
		box-shadow: 0 8px 20px rgba(45, 30, 70, 0.22);
	}
	.covers img:nth-child(even) {
		margin-top: 26px;
	}
	.language {
		flex-basis: 100%;
		margin: 0;
		font-size: 0.82rem;
		color: var(--c-muted);
	}
	.service > svg {
		position: absolute;
		right: 0;
		bottom: 0;
		width: 32%;
		max-height: 85%;
		color: var(--c-accent);
	}
	@media (max-width: 980px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.service > svg {
			width: 31%;
		}
		.service p {
			width: 68%;
		}
		.covers {
			height: 180px;
		}
		.covers img {
			width: 120px;
		}
		.covers img:nth-child(4) {
			display: none;
		}
	}
	@media (max-width: 720px) {
		.grid,
		.sites.compact {
			grid-template-columns: 1fr;
			gap: 10px;
		}
		.catalog {
			padding: 18px 0 32px;
		}
		section {
			margin-top: 20px;
		}
		.service {
			padding: 18px;
			min-height: 156px;
		}
		.service strong,
		.series strong,
		h2 {
			font-size: 1.25rem;
		}
		.series {
			flex-direction: column;
			gap: 18px;
			min-height: 0;
			margin-top: 12px;
			padding: 18px 18px 0;
		}
		.series .text {
			padding: 0;
		}
		.series p {
			font-size: 0.9rem;
			margin: 7px 0 14px;
		}
		.covers {
			align-self: stretch;
			gap: 10px;
			height: 112px;
		}
		.covers img {
			width: calc((100% - 20px) / 3);
		}
		.covers img:nth-child(even) {
			margin-top: 14px;
		}
		.service p {
			font-size: 0.9rem;
			margin: 7px 0 14px;
			width: 69%;
		}
		.service > svg {
			max-height: 85%;
			width: 33%;
		}
		.heading {
			margin-bottom: 8px;
		}
		.sites {
			margin-top: 12px;
		}
		.search {
			padding: 0 12px;
		}
		input {
			padding: 14px 0;
		}
	}
</style>
