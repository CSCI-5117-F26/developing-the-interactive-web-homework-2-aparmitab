
<!-- TODO: make todo item a component, also check complete should be a component-->

<script lang="ts">
    import TodoItem from "../TodoItem.svelte";

    let {data} = $props();
    let items = $derived(data.todo_list.todos)
    let categories = $derived(data.category_list.categories)
    let new_category = $state();
    let showMessage = $state(false)

    let active = $state("")

    function openModal(){
        active = "is-active"
    }

    function closeModal(){
        active = ""
    }

    async function addCategory(){

        const result = await fetch(`/todos`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({category: new_category})
        })
        if (result.ok){
            const {id, exists} = await result.json();
            if (exists) {
                showMessage = true
            }
            else {
                showMessage = false
                categories = [...categories, {id: id, name: new_category}]
                new_category = ""
                active = ""
            }
        } else {
            console.log("notokay", result)
        }
    }

    // let new_todo = $state("");

    // async function add_todo() {
    //     const result = await fetch(`/todos`, {
    //         method: "PATCH",
    //         headers: {"Content-Type": "application/json"},
    //         body: JSON.stringify({item: new_todo})
    //     })
    //     if (result.ok){

    //     } else {
    //         console.log(result)
    //     }
    // }
</script>
<div class="columns">
    <div class="column is-two-thirds">
        <div class="columns m-5 is-multiline">
            <div class="column"><h1 class="title">To Do</h1></div>
            <div class="column is-narrow"><a href="/done" class="button is-link">See completed items</a></div>
            <div class="column is-full">
                {#if items.length <= 0 }
                    <p>No to do items yet!</p>
                {:else}
                    <ul class="m-2">
                        {#each items as item}
                            {#if !item.isComplete}
                                <li>
                                    <TodoItem bind:items={items} item={item}></TodoItem>
                                </li>
                            {/if}
                        {/each}
                    </ul>
                {/if}
        
                <form method="post">
                    <div class="field is-grouped">
                        <input class="input" name="content" type="text" placeholder="Enter a todo here" required>
                        <button class="button is-link" type="submit">Create</button>
                    </div>
                </form>
                <!-- <div class="field is-grouped">
                    <input class="input" bind:value={new_todo} name="content" type="text" placeholder="Enter a todo here" required>
                    <button class="button" onclick={add_todo}>Create</button>
                </div> -->
            </div>
        </div>
    </div>

    <div class="column m-5">
        <h1 class="title">Categories</h1>

        {#if categories.length <= 0}
            <p>No categories created</p>
        {:else}
            <ul>
            {#each categories as category}
                <li class="columns"><a class="column is-narrow" href="/todos/category/{category.name}">{category.name}</a> 
                    <button class="column is-narrow button is-ghost has-text-success" onclick={async () => {
                        const result = await fetch(`/todos`, {
                            method: "DELETE",
                            headers: {"Content-Type": "application/json"},
                            body: JSON.stringify({id: category.id, name: category.name})
                        })
                        if (result.ok){
                            categories = categories.filter(ele => ele.id !== category.id)
                        } else {
                            console.log("notokay", result)
                        }
                    }}>Delete</button></li>
            {/each}
            </ul>
        {/if}
        
        <button class="button is-link mt-3" onclick={openModal}>Create category</button>

        <div class="modal {active}">
        <div class="modal-background"></div>
        <div class="modal-card">
            <header class="modal-card-head">
                <p class="modal-card-title">Create Todo Category</p>
            <button class="delete" onclick={closeModal} aria-label="close"></button>
            </header>
            <section class="modal-card-body">
                <input class="input" type="text" placeholder="Enter the category name" bind:value={new_category}>
                {#if showMessage}
                    <p class="has-text-danger">This category already exists!</p>
                {/if}
            </section>
            <footer class="modal-card-foot">
                <div class="buttons">
                    <button class="button is-success" onclick={addCategory}>Create</button>
                </div>
            </footer>
        </div>
        </div>
    </div>
</div>
