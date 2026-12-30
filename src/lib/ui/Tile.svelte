<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		image,
		eager = false,
		label,
		name,
		overlay,
		play = false,
		art = false,
		...link
	}: HTMLAnchorAttributes & {
		image: string;
		eager?: boolean;
		label: string;
		name: string;
		/** 그림 위에 겹치는 움직이는 영상. */
		overlay?: Snippet;
		play?: boolean;
		/** 배경이 투명한 그림. 칸을 채우지 않고 가운데에 둔다. */
		art?: boolean;
	} = $props();
</script>

<a {...link} class="tile" class:art>
	<img src={image} alt="" loading={eager ? 'eager' : 'lazy'} />
	{@render overlay?.()}
	<span class="caption">
		<span><small>{label}</small> <strong>{name}</strong></span>
		{#if play}
			<svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
				<circle cx="17" cy="17" r="17" fill="#fff" />
				<path d="M13.5 10.500v13l10-6.500z" fill="#0b1b22" />
			</svg>
		{/if}
	</span>
</a>

<style>
	.tile {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
		overflow: hidden;
		border-radius: 18px;
		background: #10252d;
		color: #fff;
	}
	.tile:focus-visible {
		outline: 3px solid var(--c-accent);
		outline-offset: 3px;
	}
	img,
	.tile > :global(video) {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.caption {
		position: absolute;
		inset: auto 0 0;
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 8px;
		padding: 48px 14px 13px;
		background: linear-gradient(transparent, rgba(8, 20, 26, 0.8) 46%, rgba(8, 20, 26, 0.94));
	}
	.caption > span {
		min-width: 0;
	}
	small,
	strong {
		display: block;
	}
	small {
		font-size: 0.8rem;
		font-weight: 600;
	}
	strong {
		font-size: 1rem;
		line-height: 1.3;
	}
	svg {
		flex: none;
	}
	.tile:hover strong {
		text-decoration: underline;
	}
	.art {
		background: #f4e6c4;
		color: #3a2c12;
	}
	.art img {
		inset: 8% 0 auto;
		width: auto;
		height: 60%;
		margin: 0 auto;
		object-fit: contain;
	}
	.art .caption {
		padding-top: 0;
		background: none;
	}
	@media (max-width: 720px) {
		.tile {
			border-radius: 15px;
		}
		.caption {
			padding: 40px 10px 10px;
		}
		.art img {
			top: 6%;
			height: 54%;
		}
		strong {
			font-size: 0.92rem;
		}
		svg {
			width: 28px;
			height: 28px;
		}
	}
</style>
