<script>
    let {category = ""} = $props();
</script>

{#if category == ""}
    <a href="/todos" class="button is-success">Back to To Dos</a>
{:else}
    <a href="/todos/category/{category}" class="button is-success">Back to To Dos</a>
{/if}
