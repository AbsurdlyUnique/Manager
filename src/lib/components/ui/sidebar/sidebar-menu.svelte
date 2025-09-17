<script lang="ts">
	import { cn, type WithElementRef } from '$lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLUListElement>, HTMLUListElement> = $props();
</script>

<ul
	{...restProps}
	bind:this={ref}
	class={cn("flex w-full min-w-0 flex-col gap-1", className)}
	data-sidebar="menu"
	data-slot="sidebar-menu"
>
	{@render children?.()}
</ul>
