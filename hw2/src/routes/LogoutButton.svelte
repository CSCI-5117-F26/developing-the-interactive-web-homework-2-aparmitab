<!-- <script lang="ts">
    import { authClient } from '#lib/auth.client.ts'
	import { goto } from "$app/navigation";
	import { resolve } from '$app/paths';
    const session = authClient.useSession();
</script>

{#if $session.data}
<nav class="column is-offset-11">
	<button class="button" onclick={async () =>{
		await authClient.signOut({
		fetchOptions: {
			onSuccess: () => {
                console.log("successssssss")
				goto(resolve("/"));; // redirect to login page
			},
		},
		});
	}}>Logout</button>
</nav>
{/if} -->