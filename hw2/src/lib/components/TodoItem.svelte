<script lang="ts">
    let {items = $bindable(), item} = $props();

    let buttonText = $state("")
    let strikethrough = $state("")

    if (item.isComplete){
        buttonText = "Mark as Incomplete"
        strikethrough = "line-through"
    }
    else {
        buttonText = "Mark as Complete"
        strikethrough = "none"
    }

    let content = $derived(item.content)

    // if (item.content.length > 60){
    //     content = item.content.substring(0, 60) + "..."
    // }

    async function toggleComplete() {
        const result = await fetch(`/todos`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({isComplete: item.isComplete, id: item.id})
        })
        if (result.ok){
            items = items.filter(ele => ele.id !== item.id)
        } else {
            console.log("Update failed", result)
        }
    }

</script>

<div class="m-auto columns is-vcentered">
    <div class="column is-narrow">
        <button onclick={toggleComplete} class="button is-small is-primary">{buttonText}</button>
    </div>

    <div class="column is-clipped content-div">
        <a href="/todo/{item.id}" style:text-decoration = {strikethrough} >{content}</a>
    </div>
</div>

<style>
    a {
        white-space: nowrap;
    }

    .content-div {
        text-overflow: ellipsis;
        color: #e64a41;
    }
</style>