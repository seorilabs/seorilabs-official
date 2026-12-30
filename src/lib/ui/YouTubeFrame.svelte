<script lang="ts">
	let { id, title }: { id: string; title: string } = $props();
</script>

<!-- 방문자가 영상을 고른 뒤에만 그린다. 그 전에는 유튜브에 아무것도 요청하지 않는다. -->
<iframe
	src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
	{title}
	allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
	referrerpolicy="strict-origin-when-cross-origin"
></iframe>

<style>
	iframe {
		display: block;
		width: 100%;
		height: 100%;
		border: 0;
		background: #10191e;
	}
</style>
