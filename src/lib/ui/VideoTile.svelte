<script lang="ts">
	import type { Locale } from '$lib/content';
	import type { VideoProduct } from '$lib/products/derive';
	import Tile from './Tile.svelte';

	let {
		product,
		locale,
		label,
		name = product.name[locale],
		eager = false,
		motion,
		onplay
	}: {
		product: VideoProduct;
		locale: Locale;
		label: string;
		name?: string;
		eager?: boolean;
		/** 짧은 영상을 움직일지. 값을 주지 않으면 정지 그림만 쓴다. */
		motion?: boolean;
		onplay: (product: VideoProduct, trigger: HTMLAnchorElement) => void;
	} = $props();

	const id = $derived(product.video.youtube[locale].id);
	const file = $derived(`/products/${product.slug}/video/${locale}`);

	// 자바스크립트가 없거나 새 탭으로 열면 유튜브로 간다.
	function open(event: MouseEvent & { currentTarget: HTMLAnchorElement }) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		onplay(product, event.currentTarget);
	}

	/** 화면에 보일 때만 받아서 재생한다. 재생이 막히면 아래의 정지 그림이 그대로 보인다. */
	function clip(node: HTMLVideoElement, moving: boolean) {
		let visible = false;
		const sync = () => {
			if (visible && moving) node.play().catch(() => {});
			else node.pause();
		};
		node.muted = true;
		const observer = new IntersectionObserver(
			(entries) => {
				visible = entries[entries.length - 1].isIntersecting;
				sync();
			},
			{ threshold: 0.2 }
		);
		observer.observe(node);
		return {
			update(next: boolean) {
				moving = next;
				sync();
			},
			destroy() {
				observer.disconnect();
				node.pause();
			}
		};
	}
</script>

<Tile
	href={`https://www.youtube.com/watch?v=${id}`}
	rel="noopener"
	data-youtube={id}
	image={`${file}.webp`}
	{eager}
	{label}
	{name}
	play
	onclick={open}
>
	{#snippet overlay()}
		{#if motion !== undefined}
			{#key file}
				<video
					src={`${file}.mp4`}
					muted
					loop
					playsinline
					preload="none"
					disablepictureinpicture
					aria-hidden="true"
					tabindex="-1"
					use:clip={motion}
				></video>
			{/key}
		{/if}
	{/snippet}
</Tile>
