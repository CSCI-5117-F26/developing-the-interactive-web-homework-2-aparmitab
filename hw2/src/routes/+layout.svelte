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
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link href="https://fonts.googleapis.com/css2?family=Winky+Sans:ital,wght@0,300..900;1,300..900&display=swap" rel="stylesheet">
	<link
		rel="stylesheet"
		href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css"
		>
</svelte:head>

<style>
	@import '../lib/style.css';
</style>

{#if $session.data}
<nav class="columns is-vcentered has-text-info main-font p-2">
	<span class="title is-2 m-4">MyTodos</span>

	<span class="column">
		<span class="columns is-vcentered is-pulled-right mr-1">
			<span class="column">{$session.data.user.name}</span>
			<button class="button is-success column" onclick={async () =>{
				await authClient.signOut({
				fetchOptions: {
					onSuccess: () => {
						goto(resolve("/"));; // redirect to login page
					},
				},
				});
			}}>Logout</button>
		</span>
	</span>
</nav>
{/if}

<div class="container has-text-info main-font">
	{@render children()}
</div>
