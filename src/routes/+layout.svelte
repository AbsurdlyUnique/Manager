<script lang="ts">
	import '../app.css';
	import favicon from '@/assets/favicon.svg';
	import { ModeWatcher } from 'mode-watcher';

	let { children } = $props();
</script>

<svelte:head>
	<link href={favicon} rel="icon" />
</svelte:head>

<ModeWatcher />
{@render children?.()}
