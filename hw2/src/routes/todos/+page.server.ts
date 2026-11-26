import { error } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'
import { redirect } from "@sveltejs/kit";

const todos_collection = db.collection("todos");

export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }

    const user = locals.user.id;
    // const user = 1;

    try {
        const todos = await todos_collection.findOne({ user_id: user });
        if (todos){
            console.log("ONE")
            return EJSON.serialize(todos)
        }
        else {
            console.log("TWO")
            const result = await todos_collection.insertOne({user_id: user, todos: []})
            const todos = await todos_collection.findOne({ user_id: user });
            return EJSON.serialize(todos)
            
        }
    }
    catch {
        console.log("db error")
        error(404, "Not Found")
    }
}

export const actions = {
    default: async ({cookies, request, locals}) => {
        const user = locals.user.id;
        const data = await request.formData();
        console.log(data.get("content"))
        const item = data.get("content")

        await todos_collection.updateOne({user_id: user}, 
        {$push: 
            {todos: {
                "id": crypto.randomUUID(),
                "content": item,
                "isComplete": false}
            }}) 
    }
}