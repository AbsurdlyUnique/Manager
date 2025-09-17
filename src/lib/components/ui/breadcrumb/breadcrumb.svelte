<script lang="ts">
	import type { WithElementRef } from '$lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<nav
	{...restProps}
	aria-label="breadcrumb"
	bind:this={ref}
	class={className}
	data-slot="breadcrumb"
>
	{@render children?.()}
</nav>
