<script lang="ts">
	import { ArrowUpRight } from '@lucide/svelte';
	import {
		trackStoreLinkClick,
		type AnalyticsPlacement,
		type StoreChannel as AnalyticsStoreChannel
	} from '$lib/analytics';
	import type { Locale } from '$lib/content';
	import { josa } from '$lib/i18n/josa';
	import { CHANNEL_LABEL, channelUrl } from '$lib/products/storeLinks';
	import type { StoreChannel } from '$lib/products/types';

	let {
		channels,
		locale,
		productSlug,
		placement,
		size = 'small'
	}: {
		channels: StoreChannel[];
		locale: Locale;
		productSlug: string;
		placement: AnalyticsPlacement;
		size?: 'small' | 'large';
	} = $props();

	// 앱인토스는 공개 웹 URL이 없다. 버튼처럼 보이면 눌렀다가 실망하므로
	// 링크가 아닌 안내 문장으로 분리한다.
	const linkable = $derived(channels.filter((channel) => channelUrl(channel) !== null));
	const appsInTossChannel = $derived(channels.find((channel) => channel.kind === 'apps-in-toss'));

	function analyticsChannel(channel: StoreChannel): AnalyticsStoreChannel | null {
		switch (channel.kind) {
			case 'google-play':
				return 'google_play';
			case 'app-store':
				return 'app_store';
			case 'web':
				return 'web';
			case 'apps-in-toss':
				return null;
		}
	}

	function trackClick(channel: StoreChannel): void {
		const storeChannel = analyticsChannel(channel);
		if (storeChannel) trackStoreLinkClick(productSlug, storeChannel, placement);
	}
</script>

{#if linkable.length > 0}
	<div class="store-links" class:large={size === 'large'}>
		{#each linkable as channel (channel.kind)}
			<a
				class="store-link"
				href={channelUrl(channel)}
				rel="noopener"
				target="_blank"
				onclick={() => trackClick(channel)}
			>
				<span>{CHANNEL_LABEL[channel.kind][locale]}</span>
				<ArrowUpRight size={size === 'large' ? 18 : 15} aria-hidden="true" />
			</a>
		{/each}
	</div>
{/if}

{#if appsInTossChannel}
	<p class="toss-note">
		<span class="chip">{CHANNEL_LABEL['apps-in-toss'][locale]}</span>
		{locale === 'ko'
			? `토스 앱에서 '${appsInTossChannel.searchName}'${josa(appsInTossChannel.searchName, '을', '를')} 검색하면 설치 없이 바로 플레이할 수 있습니다.`
			: `Search for "${appsInTossChannel.searchName}" inside the Toss app to play without installing.`}
	</p>
{/if}

<style>
	.store-links {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.store-link {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		min-height: 36px;
		padding: 0 11px;
		border: 1px solid rgba(19, 32, 39, 0.16);
		border-radius: var(--r-sm);
		background: #fff;
		color: var(--c-text-strong);
		font-size: 0.85rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.store-link:hover {
		border-color: var(--c-accent);
		color: var(--c-accent);
	}

	.large .store-link {
		min-height: 50px;
		padding: 0 22px;
		background: var(--c-ink);
		border-color: var(--c-ink);
		color: #fff;
		font-size: 1rem;
	}

	.large .store-link:hover {
		background: var(--c-accent-strong);
		border-color: var(--c-accent-strong);
		color: #fff;
	}

	.toss-note {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin: 12px 0 0;
		color: rgba(19, 32, 39, 0.68);
		font-size: 0.88rem;
		line-height: 1.6;
		word-break: keep-all;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--c-surface-alt);
		color: var(--c-accent-strong);
		font-size: 0.78rem;
		font-weight: 800;
	}
</style>
