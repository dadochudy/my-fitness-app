<script lang="ts">
  let { value } = $props();
</script>

<div class="w-full border-2 border-brand/20 bg-brand/5 rounded-full h-2">
  <div class="bg-brand h-2 rounded-full" style={`width: ${value}%`}></div>
</div>
