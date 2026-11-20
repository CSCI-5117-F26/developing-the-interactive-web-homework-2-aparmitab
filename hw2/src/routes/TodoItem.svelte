<script lang="ts">
    let {item} = $props();
</script>

<input type="checkbox">
<a href="/todos/{item.id}">{item.content}</a>