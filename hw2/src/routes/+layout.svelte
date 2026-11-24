<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { authClient } from '#lib/auth.client.ts'
	import { goto } from "$app/navigation";
	import { resolve } from '$app/paths';
    const session = authClient.useSession();

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link
		rel="stylesheet"
		href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css"
		>
</svelte:head>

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
{/if}

<div class="container">
	{@render children()}
</div>
