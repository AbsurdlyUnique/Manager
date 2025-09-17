<script lang="ts">
	import { AspectRatio as AspectRatioPrimitive } from 'bits-ui';

	let { ref = $bindable(null), ...restProps }: AspectRatioPrimitive.RootProps = $props();
</script>

<AspectRatioPrimitive.Root {...restProps} bind:ref data-slot="aspect-ratio" />
