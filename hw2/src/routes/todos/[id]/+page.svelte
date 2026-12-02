<script>
    import BackButton from "../../BackButton.svelte";

    let {data} = $props();
    let item = $derived(data.item);
    let categories = $derived(data.category_list)
    let buttonText = $state("")

    let selectVal = $state("")
    if (item.category != "") {selectVal = item.category}

    if (item.isComplete){
        buttonText = "Mark as Incomplete"
    }
    else {
        buttonText = "Mark as Complete"
    }


    async function toggleComplete() {
        const result = await fetch(`/todos`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({isComplete: item.isComplete, id: item.id})
        })
        if (result.ok){
            const {new_status} = await result.json();

            if (new_status){
                buttonText = "Mark as Incomplete"
            }
            else {
                buttonText = "Mark as Complete"
            }
        } else {
            console.log("notokay", result)
        }
    }

    async function setCategory() {
        const result = await fetch(`/todos/${item.id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({category: selectVal, id: item.id})
        })
        if (result.ok){
            
        } else {
            console.log("notokay", result)
        }
    }
</script>

<section class="section">
<h1 class="title ">Edit To Do</h1>
</section>



<section class="section">
    <form method="post">
        <div class="field">
            <textarea class="textarea" name="content" value={item.content}></textarea>
        </div>
        <div class="field">
            <button class="button is-primary" type="submit">Save</button>
            <button onclick={toggleComplete} class="button is-primary">{buttonText}</button>
        </div>
    </form>

    <div class="is-pulled-right columns is-vcentered">
        <span >Category: </span>
        <div class="select m-2">
          <select bind:value={selectVal} onchange={setCategory}>
            {#if item.category != ""}
                <option value={item.category}>{item.category}</option>
            {:else}
                <option value="">No category selected</option>
            {/if}
    
            {#if categories.length > 0}
                {#each categories as category}
                    {#if category.name != item.category}               
                        <option value={category.name}>{category.name}</option>
                    {/if}
                {/each}
            {/if}

            {#if item.category != ""}
                <option value="">No category</option>
            {/if}
          </select>
        </div>
    </div>
</section>

<section class="section">
    
</section>

<section class="section">
<BackButton/>
</section>
