<script lang="ts">
  let { initial = 4 }: { initial?: number } = $props();
  let clicks = $state(0);
</script>

<button type="button" onclick={() => clicks++}>{initial + clicks}</button>
