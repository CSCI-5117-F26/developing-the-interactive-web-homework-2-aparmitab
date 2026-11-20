import { error } from '@sveltejs/kit';
// import { MONGO_MONGODB_URI } from '$app/env/private';
// import { BSON, MongoClient } from 'mongodb';
// import { attachDatabasePool } from '@vercel/functions';
// const EJSON = BSON.EJSON;
import {db, EJSON} from '#lib/mongo.server.ts'

// const client = new MongoClient(MONGO_MONGODB_URI);
// attachDatabasePool(client);

export async function load({params}) {
    // const database = client.db('hw2');

    //TODO: check who is logged in
    const user = 1;

    const todos_collection = db.collection("todos");

    const todos = await todos_collection.findOne({ user_id: user });
    if (!todos) {
        error(404, "Not Found")
    }
    
    let item = todos.todos[0]

    todos.todos.forEach(todo => {
        if (todo.id == params.id) {
            item = todo;
        }
    });

    return EJSON.serialize(item)
}

export const actions = {
    default: async ({cookies, request}) => {
        const data = await request.formData();
        console.log(data.get("content"))
    }
}