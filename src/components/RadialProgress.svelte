<script lang="ts">
    let {
        value,
        class: outerClass="",
        innerClass ="",
        children= undefined,
        color ="#00FF00",
        thickness="0.3rem",
        transparent=false,
        size =120,
    } = $props();
</script>

<style>
   .radial-progress {
        display: inline-block;
        border-radius: 50%;
        /* background: conic-gradient(var(--progress-color, #93c5fd) calc(var(--value) * 1%), var(--mask-color, #e5e7eb) 0); */
        background: conic-gradient(color-mix(in srgb,var(--progress-color),#0000 75%) calc(var(--value) * 1%), var(--mask-color, #e5e7eb) 0);
        mask: radial-gradient(farthest-side, transparent calc(100% - var(--thickness)), white calc(100% - var(--thickness) + 1px));
    }

    .transparent-bg{
        background: conic-gradient(color-mix(in srgb,var(--progress-color),#0000 50%) calc(var(--value) * 1%), var(--mask-color, rgba(0,0,0,0)) 0);
    }
</style>
<div class={`flex select-none text-slate-500 items-center justify-center ${outerClass}`}>
    <div class={`radial-progress  ${transparent? "transparent-bg" : ""} ${innerClass}`}
        style={`--value: ${value}; --progress-color: ${color}; --thickness: ${thickness}; width:${size}px; height: ${size}px`}>
    </div>
    {@render children?.()}
</div>