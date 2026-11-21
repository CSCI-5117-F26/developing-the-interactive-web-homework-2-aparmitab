<script lang="ts">
    import TodoItem from "../TodoItem.svelte";
    import BackButton from "../BackButton.svelte";

    let {data} = $props();
    let items = $derived(data.todos)

</script>

<h1 class="title">Completed Items</h1>

<ul>
    {#each items as item}
        {#if !item.isComplete}
            <li>
                <TodoItem item={item}></TodoItem>
            </li>
        {/if}
    {/each}
</ul>

<BackButton></BackButton>