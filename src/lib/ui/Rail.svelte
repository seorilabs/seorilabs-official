<script lang="ts">
	import { ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { onMount, type Snippet } from 'svelte';
	import { content, type Locale } from '$lib/content';

	let {
		title,
		locale,
		link,
		children
	}: {
		title: string;
		locale: Locale;
		link?: { href: string; label: string };
		/** li를 나열한다. */
		children: Snippet;
	} = $props();
	const c = $derived(content[locale].rail);

	let list: HTMLUListElement;
	/** 옆으로 밀 것이 없거나 자바스크립트가 없으면 화살표를 감춘다. 칸이 줄어들 때도 다시 잰다. */
	let fits = $state(true);
	onMount(() => {
		const measure = () => (fits = list.scrollWidth <= list.clientWidth);
		const resized = new ResizeObserver(measure);
		const changed = new MutationObserver(measure);
		resized.observe(list);
		changed.observe(list, { childList: true });
		return () => {
			resized.disconnect();
			changed.disconnect();
		};
	});

	/** 키보드로 옮겨 온 칸이 일부만 보이면 밀어 준다. 줄이 붙는 자리와 같은 시작점에 맞춘다. */
	function reveal({ target }: FocusEvent) {
		if (!(target instanceof HTMLElement) || !target.matches(':focus-visible')) return;
		const item = target.getBoundingClientRect();
		const view = list.getBoundingClientRect();
		if (item.left < view.left || item.right > view.right)
			target.closest('li')?.scrollIntoView({ block: 'nearest', inline: 'start' });
	}
	const move = (direction: number) =>
		list.scrollBy({
			left: direction * list.clientWidth * 0.8,
			behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
		});
</script>

<div class="heading">
	<h2>{title}</h2>
	{#if link}<a href={link.href}>{link.label} →</a>{/if}
	<div class="arrows" class:fits>
		<button type="button" onclick={() => move(-1)} aria-label={`${title} ${c.previous}`}>
			<ChevronLeft size={20} aria-hidden="true" />
		</button>
		<button type="button" onclick={() => move(1)} aria-label={`${title} ${c.next}`}>
			<ChevronRight size={20} aria-hidden="true" />
		</button>
	</div>
</div>
<ul bind:this={list} onfocusin={reveal}>{@render children()}</ul>

<style>
	.heading {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 4px 16px;
		margin-bottom: 10px;
	}
	h2 {
		margin: 0 auto 0 0;
		color: var(--c-ink);
		font-size: 1.46rem;
	}
	a {
		padding: 10px 0;
		color: var(--c-accent-strong);
		font-size: 0.93rem;
		font-weight: 650;
	}
	a:hover {
		text-decoration: underline;
	}
	.arrows {
		display: flex;
		gap: 6px;
	}
	.fits {
		visibility: hidden;
	}
	button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border: 1px solid #c9d9dc;
		border-radius: 50%;
		background: #fff;
		color: var(--c-accent-strong);
		cursor: pointer;
	}
	button:hover {
		border-color: var(--c-accent);
	}
	button:focus-visible,
	a:focus-visible {
		outline: 3px solid var(--c-accent);
		outline-offset: 2px;
	}
	ul {
		display: flex;
		gap: 14px;
		/* 초점 테두리가 잘리지 않을 만큼 안쪽을 비운다. */
		margin: 0 -6px;
		padding: 6px 6px 12px;
		overflow-x: auto;
		scroll-padding: 6px;
		scroll-snap-type: x proximity;
		scrollbar-width: thin;
		list-style: none;
	}
	ul > :global(li) {
		flex: none;
		scroll-snap-align: start;
	}
	/* 손가락으로 미는 화면과 좁은 화면에는 화살표를 두지 않는다. */
	@media (hover: none), (max-width: 720px) {
		.arrows {
			display: none;
		}
	}
	@media (max-width: 720px) {
		h2 {
			font-size: 1.25rem;
		}
		.heading {
			margin-bottom: 4px;
		}
		ul {
			gap: 10px;
		}
	}
</style>
