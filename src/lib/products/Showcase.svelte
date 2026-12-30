<script lang="ts">
	import { Pause, Play, Shuffle } from '@lucide/svelte';
	import { onMount } from 'svelte';
	import { arcadeArt, arcadeGames, arcadeGameUrl } from '$lib/arcade';
	import { content, type Locale } from '$lib/content';
	import Tile from '$lib/ui/Tile.svelte';
	import VideoTile from '$lib/ui/VideoTile.svelte';
	import { videoProducts, type VideoProduct } from './derive';

	let {
		locale,
		hidden,
		onplay
	}: {
		locale: Locale;
		hidden: boolean;
		onplay: (product: VideoProduct, trigger: HTMLAnchorElement) => void;
	} = $props();
	const c = $derived(content[locale].showcase);

	const portrait = videoProducts.filter((p) => p.video.orientation === 'portrait');
	const landscape = videoProducts.filter((p) => p.video.orientation === 'landscape');
	const zodiac = [
		'tiger',
		'rat',
		'ox',
		'rabbit',
		'dragon',
		'snake',
		'horse',
		'goat',
		'monkey',
		'rooster',
		'dog',
		'pig'
	];

	function sample<T>(pool: T[], count: number, shown: T[] = []): T[] {
		const rest = pool.filter((item) => !shown.includes(item));
		for (let i = rest.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[rest[i], rest[j]] = [rest[j], rest[i]];
		}
		return rest.slice(0, count);
	}

	// 정적 HTML에는 이 조합이 들어간다. 종류별 칸 수가 같아서 섞어도 배치가 밀리지 않는다.
	let tall = $state.raw(portrait.slice(0, 2));
	let wide = $state.raw(landscape.slice(0, 1));
	let games = $state.raw(arcadeGames.slice(0, 3));
	let animal = $state.raw(zodiac.slice(0, 1));

	/** 움직임 설정을 읽기 전에는 정지 그림만 둔다. */
	let moving = $state<boolean>();

	function mix() {
		const again = moving !== undefined;
		tall = sample(portrait, 2, again ? tall : []);
		wide = sample(landscape, 1, again ? wide : []);
		games = sample(arcadeGames, 3, again ? games : []);
		animal = sample(zodiac, 1, again ? animal : []);
	}

	onMount(() => {
		mix();
		const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
		moving =
			!matchMedia('(prefers-reduced-motion: reduce)').matches && connection?.saveData !== true;
	});

	const shortName = (product: VideoProduct) => product.name[locale].split(':')[0];
</script>

{#snippet video(product: VideoProduct, eager: boolean)}
	<VideoTile
		{product}
		{locale}
		{eager}
		{onplay}
		label={c.video}
		name={shortName(product)}
		motion={moving}
	/>
{/snippet}
{#snippet webGame(game: (typeof arcadeGames)[number], eager: boolean)}
	<Tile
		href={arcadeGameUrl(locale, game.id)}
		image={arcadeArt(game.id)}
		{eager}
		label={c.webGame}
		name={game.name[locale]}
	/>
{/snippet}

<section id="showcase" {hidden} aria-labelledby="showcase-title">
	<div class="heading">
		<h2 id="showcase-title">{c.title}</h2>
		<div class="tools" class:ready={moving !== undefined}>
			<button type="button" onclick={mix}><Shuffle size={16} aria-hidden="true" />{c.mix}</button>
			<button type="button" onclick={() => (moving = !moving)}>
				{#if moving}<Pause size={16} aria-hidden="true" />{c.stop}
				{:else}<Play size={16} aria-hidden="true" />{c.start}{/if}
			</button>
		</div>
	</div>
	<!-- .extra는 폰과 태블릿에서 숨긴다. -->
	<div class="mosaic">
		<div class="t1" data-kind="video">{@render video(tall[0], true)}</div>
		<div class="w" data-kind="video">{@render video(wide[0], true)}</div>
		<div class="t2 extra" data-kind="video">{@render video(tall[1], false)}</div>
		<div class="s" data-kind="saju">
			<Tile
				href="https://ungeul.com/"
				image={`/services/zodiac-${animal[0]}.webp`}
				eager
				art
				label={c.saju.name}
				name={c.saju.action}
			/>
		</div>
		<div class="a1" data-kind="web-game">{@render webGame(games[0], true)}</div>
		<div class="a2 extra" data-kind="web-game">{@render webGame(games[1], false)}</div>
		<div class="a3 extra" data-kind="web-game">{@render webGame(games[2], false)}</div>
	</div>
</section>

<style>
	section {
		margin-top: 24px;
	}
	.heading {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 6px 12px;
		margin-bottom: 12px;
	}
	h2 {
		margin: 0;
		color: var(--c-ink);
		font-size: 1.46rem;
	}
	/* 자바스크립트가 없으면 쓸 수 없는 단추다. 자리는 미리 잡아 둔다. */
	.tools {
		display: flex;
		gap: 8px;
		visibility: hidden;
	}
	.tools.ready {
		visibility: visible;
	}
	button {
		display: inline-flex;
		align-items: center;
		gap: 7px;
		min-height: 44px;
		padding: 0 15px;
		border: 1px solid #c9d9dc;
		border-radius: 999px;
		background: #fff;
		color: var(--c-accent-strong);
		font-size: 0.9rem;
		font-weight: 650;
		cursor: pointer;
	}
	button:hover {
		border-color: var(--c-accent);
	}
	button:focus-visible {
		outline: 3px solid var(--c-accent);
		outline-offset: 2px;
	}
	/* 세로 영상 칸의 9:16 비율이 두 줄의 높이를 정한다. */
	.mosaic {
		display: grid;
		grid-template:
			'tall-1 wide wide tall-2 game-1' 1fr 'tall-1 saju game-2 tall-2 game-3' 1fr /
			1.3fr 1fr 1fr 1.3fr 1fr;
		gap: 14px;
	}
	.mosaic > div {
		min-width: 0;
		min-height: 0;
	}
	.t1 {
		grid-area: tall-1;
		aspect-ratio: 9 / 16;
	}
	.t2 {
		grid-area: tall-2;
	}
	.w {
		grid-area: wide;
	}
	.s {
		grid-area: saju;
	}
	.a1 {
		grid-area: game-1;
	}
	.a2 {
		grid-area: game-2;
	}
	.a3 {
		grid-area: game-3;
	}
	@media (max-width: 980px) {
		.extra {
			display: none;
		}
		.mosaic {
			grid-template: 'tall-1 wide wide' 1fr 'tall-1 saju game-1' 1fr / 1.2fr 1fr 1fr;
		}
	}
	@media (max-width: 720px) {
		section {
			margin-top: 14px;
		}
		h2 {
			font-size: 1.25rem;
		}
		button {
			padding: 0 12px;
			font-size: 0.84rem;
		}
		.mosaic {
			grid-template: 'wide wide' auto 'tall-1 saju' 1fr 'tall-1 game-1' 1fr / 1fr 1fr;
			gap: 10px;
		}
		.w {
			aspect-ratio: 16 / 9;
		}
	}
</style>
