<script lang="ts">
	import { X } from '@lucide/svelte';
	import { content, type Locale } from '$lib/content';
	import type { VideoProduct } from '$lib/products/derive';
	import StoreLinks from './StoreLinks.svelte';
	import YouTubeFrame from './YouTubeFrame.svelte';

	let { locale }: { locale: Locale } = $props();
	const c = $derived(content[locale].videos);

	let dialog: HTMLDialogElement;
	let product = $state<VideoProduct | null>(null);
	let opener: HTMLAnchorElement | null = null;

	export function open(next: VideoProduct, trigger: HTMLAnchorElement) {
		product = next;
		opener = trigger;
		dialog.showModal();
	}

	// 재생 화면을 지워 소리를 멈추고, 누른 자리로 초점을 돌려준다.
	function closed() {
		product = null;
		opener?.focus();
	}
</script>

<!-- 바깥 어두운 곳을 누르면 닫는다. 키보드는 Esc와 닫기 단추를 쓴다. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	bind:this={dialog}
	class:portrait={product?.video.orientation === 'portrait'}
	aria-labelledby="video-dialog-title"
	onclose={closed}
	onclick={(event) => event.target === dialog && dialog.close()}
>
	{#if product}
		<div class="content">
			<div class="bar">
				<h2 id="video-dialog-title">{product.name[locale]}</h2>
				<button type="button" onclick={() => dialog.close()} aria-label={c.close}>
					<X size={22} aria-hidden="true" />
				</button>
			</div>
			<div class="frame">
				<YouTubeFrame
					id={product.video.youtube[locale].id}
					title={`${product.name[locale]} ${c.title}`}
				/>
			</div>
			<p>{product.tagline[locale]}</p>
			<div class="links">
				<StoreLinks
					channels={product.channels}
					{locale}
					productSlug={product.slug}
					placement="home_card"
				/>
				{#if product.hasLanding}
					<a href={`${locale === 'ko' ? '' : '/en'}/apps/${product.slug}/`}>{c.more} →</a>
				{/if}
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: min(94vw, 860px, calc(66svh * 16 / 9));
		max-width: none;
		max-height: 96svh;
		padding: 0;
		overflow: auto;
		overscroll-behavior: contain;
		border: 0;
		border-radius: 20px;
		background: #fff;
		color: var(--c-text);
		word-break: keep-all;
	}
	/* WebKit은 열린 창 자체에 초점을 둔다. 테두리는 안쪽 단추와 링크에만 보인다. */
	dialog:focus {
		outline: none;
	}
	.portrait {
		width: min(94vw, max(300px, calc(66svh * 9 / 16 + 36px)));
	}
	/* 뒤 화면이 함께 움직이지 않게 한다. 스크롤바 자리는 남겨 배치가 밀리지 않는다. */
	:global(html:has(dialog[open])) {
		overflow: hidden;
		scrollbar-gutter: stable;
	}
	dialog::backdrop {
		background: rgba(8, 20, 26, 0.72);
	}
	.content {
		padding: 10px 18px 18px;
	}
	/* 낮은 화면에서 안쪽을 밀어도 닫기 단추가 남는다. */
	.bar {
		position: sticky;
		z-index: 1;
		top: 0;
		background: #fff;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 8px;
	}
	h2 {
		margin: 0;
		font-size: 1.1rem;
		line-height: 1.35;
	}
	button {
		display: grid;
		flex: none;
		place-items: center;
		width: 44px;
		height: 44px;
		margin-right: -10px;
		border: 0;
		border-radius: 50%;
		background: none;
		color: var(--c-accent-strong);
		cursor: pointer;
	}
	button:focus-visible,
	a:focus-visible {
		outline: 3px solid var(--c-accent);
		outline-offset: -2px;
	}
	.frame {
		overflow: hidden;
		aspect-ratio: 16 / 9;
		border-radius: 12px;
		background: #10191e;
	}
	.portrait .frame {
		max-height: 66svh;
		aspect-ratio: 9 / 16;
		margin: 0 auto;
	}
	p {
		margin: 12px 0;
		color: var(--c-muted);
		font-size: 0.94rem;
		line-height: 1.5;
	}
	.links {
		display: grid;
		gap: 6px;
	}
	a {
		justify-self: start;
		padding: 10px 0;
		color: var(--c-accent-strong);
		font-weight: 650;
	}
	a:hover {
		text-decoration: underline;
	}
</style>
