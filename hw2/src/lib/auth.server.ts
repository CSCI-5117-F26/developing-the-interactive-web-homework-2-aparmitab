import { betterAuth } from "better-auth";
import {db, mongo_client } from "./mongo.server"
import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_URL } from '$app/env/public';

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  }
});