<script lang="ts">
    let {value, icon, label}=$props();
</script>


<div class="flex">
    <div class="mr-2 flex justify-center items-center">
        <ion-icon name={icon} class="w-8 h-8"></ion-icon>
    </div>
    <div class="flex flex-col">
        <ion-label>{label}</ion-label>
        <span class="font-bold text-lg leading-normal">{value}</span>
    </div>
</div>