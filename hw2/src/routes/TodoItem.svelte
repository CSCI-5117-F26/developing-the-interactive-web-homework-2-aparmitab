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

    if (item.content.length > 120){
        content = item.content.substring(0, 120) + "..."
    }

    async function toggleComplete() {
        console.log("toggle")
        const result = await fetch(`/todos`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({isComplete: item.isComplete, id: item.id})
        })
        if (result.ok){
            // console.log("QWEW", items)
            // console.log("ERR", items.filter(ele => ele.id !== item.id))
            items = items.filter(ele => ele.id !== item.id)
        } else {
            console.log("notokay", result)
        }
    }

</script>

<div class="m-auto columns is-vcentered">
    <div class="column is-narrow">
        <button onclick={toggleComplete} class="button is-small is-primary">{buttonText}</button>
    </div>

    <div class="column">
        <a href="/todos/{item.id}" style:text-decoration = {strikethrough} >{content}</a>
    </div>
</div>

