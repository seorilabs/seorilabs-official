<script lang="ts">
	import { requestAnalyticsSettings, trackContactClick } from '$lib/analytics';
	import { site, type Locale } from '$lib/content';
	import { legalNav } from '$lib/legalContent';

	let { locale }: { locale: Locale } = $props();
</script>

<footer class="site-footer">
	<div class="identity">
		<strong>{site.name}</strong>
		<span
			>{locale === 'ko'
				? '웹 서비스와 앱, 게임을 만들고 운영합니다.'
				: 'We build and run web services, apps and games.'}</span
		>
		<!-- 아동 그림책 임프린트. 별도 도메인으로 운영한다. -->
		<a class="imprint" href="https://seoritales.com/">
			{locale === 'ko'
				? 'Seori Tales — 전래동화 그림책'
				: 'Seori Tales — Korean folktales for children'}
		</a>
	</div>
	<nav aria-label={locale === 'ko' ? '법적 고지' : 'Legal'}>
		{#each legalNav[locale] as item (item.href)}
			<a href={item.href}>{item.label}</a>
		{/each}
		<button type="button" onclick={requestAnalyticsSettings}>
			{locale === 'ko' ? '개인정보 설정' : 'Privacy settings'}
		</button>
		<a href={`mailto:${site.email}`} onclick={() => trackContactClick('footer')}>{site.email}</a>
	</nav>
</footer>

<style>
	.site-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		width: min(var(--container), calc(100% - 40px));
		margin: 0 auto;
		padding: 28px 0;
		color: var(--c-muted);
		border-top: 1px solid var(--c-frost);
		font-size: 0.9rem;
	}

	.identity {
		display: grid;
		gap: 6px;
		line-height: 1.5;
		word-break: keep-all;
	}

	.identity strong {
		color: var(--c-text-strong);
	}

	.imprint:hover {
		color: var(--c-accent);
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 4px 18px;
		justify-content: flex-end;
	}

	nav a,
	nav button {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
	}

	nav a:hover,
	nav button:hover {
		color: var(--c-accent);
	}

	nav button {
		margin: 0;
		padding: 0;
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		cursor: pointer;
	}

	@media (max-width: 860px) {
		.site-footer {
			display: grid;
			gap: 14px;
			width: calc(100% - 32px);
		}

		.identity {
			display: grid;
			gap: 4px;
		}

		nav {
			justify-content: flex-start;
		}
	}
</style>
