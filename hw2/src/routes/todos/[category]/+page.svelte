
<!-- TODO: make todo item a component, also check complete should be a component-->

<script lang="ts">
	import BackButton from "#lib/components/BackButton.svelte";
    import TodoItem from "#lib/components/TodoItem.svelte";

    let {data} = $props();
    let items = $derived(data.todo_item.items)
    let category = $derived(data.category)
</script>

<div class="columns m-5 is-multiline">
    <div class="column"><h1 class="title">To Do: {category}</h1></div>
    <div class="column is-narrow"><a href="/done/{category}" class="button is-link">See completed items</a></div>
    <div class="column is-full">
        {#if items.length <= 0 }
            <p>No to do items yet!</p>
        {:else}
            <ul class="m-2">
                {#each items as item}
                    <li>
                        <TodoItem bind:items={items} item={item}></TodoItem>
                    </li>
                {/each}
            </ul>
        {/if}

        <form method="post">
            <div class="field is-grouped">
                <input class="input" name="content" type="text" placeholder="Enter a todo here" required>
                <button class="button is-link" type="submit">Create</button>
            </div>
        </form>
    </div>
    <div class="column">
        <BackButton></BackButton>
    </div>
</div>
