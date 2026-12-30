<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { Search, ArrowUpRight, X } from '@lucide/svelte';
	import { arcadeArt, arcadeGames, arcadeGameUrl, arcadeHome } from '$lib/arcade';
	import { bookSeries, content, webServices, type Locale } from '$lib/content';
	import ProductCard from '$lib/ui/ProductCard.svelte';
	import Rail from '$lib/ui/Rail.svelte';
	import VideoDialog from '$lib/ui/VideoDialog.svelte';
	import VideoTile from '$lib/ui/VideoTile.svelte';
	import { catalogLink } from '$lib/ui/nav';
	import { appsIndexContent } from './appsIndexContent';
	import {
		liveProducts,
		newGames,
		upcomingProducts,
		videoProducts,
		type VideoProduct
	} from './derive';
	import Showcase from './Showcase.svelte';
	import type { ProductCategory } from './types';
	let {
		locale,
		category,
		query = $bindable('')
	}: { locale: Locale; category?: ProductCategory; query?: string } = $props();
	const c = $derived(appsIndexContent[locale]);

	const home = $derived(content[locale]);

	let input: HTMLInputElement;
	let dialog = $state<VideoDialog>();
	const play = (product: VideoProduct, trigger: HTMLAnchorElement) =>
		dialog?.open(product, trigger);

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
	/** 묶음을 찾는 말. 한 글자나 낱말 중간과 맞아 전부 나오는 일이 없게 앞부분만 견준다. */
	const matchesWord = (words: string[]) =>
		term.length > 1 && words.some((word) => normalize(word).startsWith(term));
	const arcadeWords = [
		'웹게임',
		'web games',
		'아케이드',
		'arcade',
		'Seori Arcade',
		'무료 게임',
		'무료 웹게임',
		'free games',
		'free web games'
	];
	const priceWords = {
		app: { free: ['무료 앱', 'free apps'], paid: ['유료 앱', 'paid apps'] },
		game: { free: ['무료 게임', 'free games'], paid: ['유료 게임', 'paid games'] }
	};
	const webGames = $derived(
		category
			? []
			: matchesWord(arcadeWords)
				? arcadeGames
				: arcadeGames.filter(({ name, description }) =>
						[...Object.values(name), ...Object.values(description)].some((text) =>
							normalize(text).includes(term)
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
						(matchesWord(priceWords[kind][p.paid ? 'paid' : 'free']) ||
							[
								...(p.searchAliases ?? []),
								p.name.ko,
								p.name.en,
								p.tagline.ko,
								p.tagline.en,
								p.description?.[locale] ?? ''
							].some((v) => normalize(v).includes(term)))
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
		groups.reduce(
			(n, g) => n + g.items.length,
			services.length + webGames.length + Number(showBooks)
		)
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
	{#if category === 'game'}
		<a class="arcade-link" href={arcadeHome(locale)}>
			{home.arcade.fromGames}
			<ArrowUpRight size={17} aria-hidden="true" />
		</a>
	{/if}
	{#if !category}
		<Showcase {locale} hidden={!!term} onplay={play} />
		<section id="web" hidden={!services.length}>
			<h2>{content[locale].webTitle}<small>{services.length}</small></h2>
			<div class="grid sites" class:compact={services.length <= 2}>
				{#each services as service (service.href)}
					{@const copy = service.copy[locale]}
					<a class={['service', service.art]} href={service.href}>
						<strong>{copy.name}</strong>
						<p>{copy.description}</p>
						<span
							>{copy.action}
							<ArrowUpRight size={17} aria-hidden="true" />
							{#if locale === 'en' && service.koreanOnly}<small class="language">Korean only</small
								>{/if}
						</span>
						{#if service.art === 'saju'}
							<img
								src="/services/zodiac-dragon.webp"
								alt=""
								width="256"
								height="256"
								loading="lazy"
							/>
						{:else}
							<svg viewBox="0 0 206 146" aria-hidden="true">
								{#if service.art === 'wizard'}
									<g fill="currentColor">
										<path opacity=".14" d="M22 40h112v106H22z" />
										<path opacity=".3" d="M40 66h58v9H40zM40 88h76v9H40zM40 110h44v9H40z" />
										<path d="m62 137 84-84 13 13-84 84z" />
										<path fill="#fff" d="m134 65 12-12 13 13-12 12z" />
										<path
											d="m176 14 5 15 15 5-15 5-5 15-5-15-15-5 15-5zM128 12l3 9 9 3-9 3-3 9-3-9-9-3 9-3zM188 80l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"
										/>
									</g>
								{:else if service.art === 'arcade'}
									<g fill="currentColor">
										<path opacity=".16" d="M40 12h126v134H40z" />
										<path opacity=".3" d="M52 26h102v62H52z" />
										<path fill="#fff" d="M66 70h14V56h14V42h14v14h14v14h14v10H66z" />
										<circle cx="142" cy="112" r="9" />
										<circle cx="120" cy="124" r="9" opacity=".55" />
										<path d="M66 106h10v-10h11v10h10v11H87v10H76v-10H66z" />
									</g>
								{:else if service.art === 'storefront'}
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
											<path
												fill="currentColor"
												opacity={(i + 1) / 10}
												d="M0 0l22 -9 16 9v140h-38Z"
											/>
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
											<path
												stroke-width="5"
												fill="none"
												d="M0 128 59 85 90 99 173 17m-29 0h29v29"
											/>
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
						{/if}
					</a>
				{/each}
			</div>
		</section>
		<section id="videos" hidden={!!term}>
			<Rail title={home.videos.title} {locale}>
				{#each videoProducts as product (product.slug)}
					<li class={['clip', product.video.orientation]}>
						<VideoTile
							{product}
							{locale}
							label={home.videos.watch}
							name={product.name[locale].split(':')[0]}
							onplay={play}
						/>
					</li>
				{/each}
			</Rail>
		</section>
		<section id="arcade" hidden={!webGames.length}>
			<Rail
				title={home.arcade.title}
				{locale}
				link={{ href: arcadeHome(locale), label: home.arcade.all }}
			>
				{#each webGames as game (game.id)}
					<li>
						<a class="web-game" href={arcadeGameUrl(locale, game.id)}>
							<img src={arcadeArt(game.id)} alt="" width="250" height="132" loading="lazy" />
							<strong>{game.name[locale]}</strong>
							<span>{game.description[locale]}</span>
						</a>
					</li>
				{/each}
			</Rail>
		</section>
		<section id="new" hidden={!!term}>
			<div class="heading">
				<h2>{home.newGames.title}</h2>
				<a href={catalogLink(locale, 'game').path}>{home.newGames.all} →</a>
			</div>
			<div class="grid">
				{#each newGames as product (product.slug)}
					<ProductCard {locale} {product} placement="home_card" showFree />
				{/each}
			</div>
		</section>
		<VideoDialog bind:this={dialog} {locale} />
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
	/* WebKit 기본색은 흰 바탕에서 읽기 어렵다. */
	input::placeholder {
		color: var(--c-muted);
		opacity: 1;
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
	.saju {
		background: #f4e6c4;
	}
	.saju span {
		color: #7a4d0b;
	}
	.wizard {
		background: #dff1e8;
	}
	.service.wizard > svg,
	.wizard span {
		color: #0a6a53;
	}
	.arcade {
		background: #e9e4f7;
	}
	.service.arcade > svg,
	.arcade span {
		color: #5a3f97;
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
	.service > svg,
	.service > img {
		position: absolute;
		right: 0;
		bottom: 0;
		width: 32%;
		max-height: 85%;
		color: var(--c-accent);
	}
	.service > img {
		right: 10px;
		bottom: 8px;
		width: 28%;
		height: auto;
	}
	.arcade-link {
		display: inline-block;
		margin-top: 12px;
		padding: 10px 0;
		color: var(--c-accent-strong);
		font-weight: 650;
	}
	/* 두 줄이 되어도 화살표가 마지막 글자 옆에 붙는다. */
	.arcade-link :global(svg) {
		vertical-align: -3px;
	}
	.arcade-link:hover,
	.web-game:hover strong {
		text-decoration: underline;
	}
	/* 세로와 가로 영상이 같은 높이로 이어진다. */
	.clip {
		--h: 280px;
		height: var(--h);
		aspect-ratio: 16 / 9;
	}
	.clip.portrait {
		aspect-ratio: 9 / 16;
	}
	.web-game {
		display: block;
		width: 250px;
	}
	.web-game img {
		display: block;
		width: 100%;
		height: 132px;
		margin-bottom: 9px;
		border-radius: 16px;
		object-fit: cover;
	}
	.web-game strong,
	.web-game span {
		display: block;
	}
	.web-game span {
		margin-top: 2px;
		color: var(--c-muted);
		font-size: 0.89rem;
		line-height: 1.45;
	}
	@media (max-width: 980px) {
		.grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.service > svg {
			width: 31%;
		}
		/* 두 줄로 놓을 때 마지막 한 장이 홀로 남지 않게 한다. */
		#new .grid > :global(:nth-child(9)) {
			display: none;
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
		.grid {
			grid-template-columns: 1fr;
			gap: 10px;
		}
		.sites,
		.sites.compact {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		#new .grid > :global(:nth-child(n + 5)) {
			display: none;
		}
		/* 세로 칸은 이름이 끊기지 않는 폭을 지키고, 가로 칸은 다음 영상이 조금 보이게 줄인다. */
		.clip {
			--h: 190px;
		}
		.clip.landscape {
			width: min(84vw, 338px);
			aspect-ratio: auto;
		}
		/* 폭이 모자라면 제목이 있는 왼쪽을 남긴다. */
		.clip.landscape :global(img) {
			object-position: left;
		}
		/* 좁은 세로 칸은 이름이 먼저다. 영상이라는 안내는 이름 위에 있다. */
		.clip.portrait :global(.caption svg) {
			display: none;
		}
		.web-game {
			width: 200px;
		}
		.web-game img {
			height: 106px;
		}
		.catalog {
			padding: 18px 0 32px;
		}
		section {
			margin-top: 20px;
		}
		.service {
			padding: 14px;
			min-height: 0;
			border-radius: 16px;
		}
		.service strong {
			font-size: 1.05rem;
			line-height: 1.3;
		}
		.service p {
			width: auto;
			margin: 5px 0 6px;
			font-size: 0.82rem;
			line-height: 1.45;
		}
		/* 그림이 설명을 가리지 않게 그림 높이만큼 자리를 둔다. */
		.service span {
			max-width: 64%;
			min-height: 50px;
			align-items: flex-end;
			align-content: flex-end;
			font-size: 0.84rem;
		}
		.service span > :global(svg) {
			display: none;
		}
		.service .language {
			font-size: 0.76rem;
		}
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
		.service > svg {
			width: min(38%, 72px);
		}
		.service > img {
			right: 6px;
			bottom: 6px;
			width: min(34%, 56px);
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
