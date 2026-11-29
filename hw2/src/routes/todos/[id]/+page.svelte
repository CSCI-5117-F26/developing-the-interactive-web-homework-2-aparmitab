<script>
    import BackButton from "../../BackButton.svelte";

    let {data} = $props();
    let item = $derived(data);
    // console.log(item)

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
</script>

<section class="section">
<h1 class="title ">Edit To Do</h1>
</section>

<!-- Check complete component -->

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
</section>

<section class="section">
<BackButton/>
</section>
