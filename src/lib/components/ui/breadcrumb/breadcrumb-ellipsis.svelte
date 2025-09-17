<script lang="ts">
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef, type WithoutChildren } from '$lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildren<WithElementRef<HTMLAttributes<HTMLSpanElement>>> = $props();
</script>

<span
	{...restProps}
	aria-hidden="true"
	bind:this={ref}
	class={cn("flex size-9 items-center justify-center", className)}
	data-slot="breadcrumb-ellipsis"
	role="presentation"
>
	<EllipsisIcon class="size-4" />
	<span class="sr-only">More</span>
</span>
