<script lang="ts">
    import {router,push} from "svelte-spa-router";
    let {path,label,icon}=$props();
</script>

<button  onclick={()=>push(path)} class={`flex flex-1 flex-col items-center justify-center h-full ${router.location === '/' ? 'tab-selected' : ''}`} tabindex="0" >
    
    <ion-icon class="text-2xl" name={icon}></ion-icon>
    <ion-label class="text-xs">{label}</ion-label>
    
  </button>