<script>
    let datetime = $state(new Date());

    const format = new Intl.DateTimeFormat("en-US", {
        timeStyle: "short",
        hour12: true,
    });

    const time = $derived(format.format(datetime));

    // Update every second
    setInterval(() => {
        datetime = new Date();
    }, 1000);
</script>

<div
    class="absolute inset-0 -z-10 bg-[url(/background.png)] bg-cover bg-no-repeat"
></div>
<div
    class="absolute inset-0 -z-10 flex items-center justify-center bg-[url(/background.png)] bg-cover mask-cover mask-[url(/background-mask.svg)]"
>
    <h1 class="text-white text-[200px] font-bold font-clock">
        {time}
    </h1>
</div>
