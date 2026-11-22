<script lang="ts">
    import { authClient } from "../lib/auth.client";

    let email = $state("");
    let password = $state("");
    let remember_me = $state(false);
</script>

<h1 class="title is-1 has-text-centered m-5" >MyTodos</h1>

<div class="columns is-centered">
    <div class="column is-three-quarters">
        <p>Email</p>

        <div class="m-1">
            <input class="input" bind:value={email} placeholder="email">
        </div>

        <p>Password</p>
        <div class="m-1">
            <input class="input" type="password" bind:value={password} placeholder="password">
        </div>

        <div class="m-1">
            <input id="rememberme" type="checkbox" bind:checked={remember_me}>
            <label for="rememberme">Remember me</label>
        </div>
        

        <button class="button m-2" onclick={async () => {
            await authClient.signIn.email({email, password, callbackURL: "/todos"})
        }}>Login</button>

        <p><a href="/register">Don't have an account? Create one here</a></p>
    </div>
</div>
