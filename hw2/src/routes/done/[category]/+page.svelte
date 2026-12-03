<script lang="ts">
    import TodoItem from "#lib/components/TodoItem.svelte";
    import BackButton from "#lib/components/BackButton.svelte";

    let {data} = $props();
    let items = $derived(data.todo_item.items)
    let category = $derived(data.category)

</script>

<h1 class="title">Completed Items: {category}</h1>

<section class="section">
    {#if items.length <= 0 }
        <p>No completed to do items yet!</p>
    {:else}
        <ul>
            {#each items as item}
                <li>
                    <TodoItem bind:items={items} item={item}></TodoItem>
                </li>
            {/each}
        </ul>
    {/if}
</section>

<section class="section">
    <BackButton category={category}></BackButton>
</section>