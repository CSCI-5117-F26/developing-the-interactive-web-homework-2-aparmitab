<script lang="ts">
    let {items = $bindable(), item} = $props();

    let buttonText = $state("")

    if (item.isComplete){
        buttonText = "Mark as Incomplete"
    }
    else {
        buttonText = "Mark as Complete"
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

<button onclick={toggleComplete} class="button is-small">{buttonText}</button>
<a href="/todos/{item.id}">{item.content}</a>