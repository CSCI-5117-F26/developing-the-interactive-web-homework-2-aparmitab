<script lang="ts">
	import { goto } from "$app/navigation";
    import { authClient } from "../../lib/auth.client";
    import { resolve } from "$app/paths";

    const session = authClient.useSession();

    let name = $state("");
    let email = $state("");
    let password = $state("");
    let remember_me = $state(false);

    if ($session.data) {
        goto(resolve("/todos"))
    }
</script>


<div class="columns is-centered">
    <div class="column is-three-quarters">
        <h1 class="title has-text-centered m-3">Sign Up</h1>

        <div class="m-1">
            <p>Name</p>
            <input class="input" bind:value={name} placeholder="name">
        </div>

        <div class="m-1">
            <p>Email</p>
            <input class="input" bind:value={email} placeholder="email">
        </div>

        <div class="m-1">
            <p>Password</p>
            <input class="input" type="password" bind:value={password} placeholder="password">
        </div>

        <div class="m-1">
            <input type="checkbox" bind:checked={remember_me}>
            <span>Remember Me</span>
        </div>


        <button class="button m-1" onclick={async () => {
            await authClient.signUp.email({name, email, password, rememberMe: remember_me, callbackURL: "/todos"})
        }}>Sign up</button>
        
    </div>
</div>