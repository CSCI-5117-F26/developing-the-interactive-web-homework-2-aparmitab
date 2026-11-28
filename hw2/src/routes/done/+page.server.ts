import { error } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';

import {db, EJSON} from '#lib/mongo.server.ts'


export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }

    //TODO: check who is logged in
    const user = locals.user.id;

    const todos_collection = db.collection("todos");

    try {
            const todos = await todos_collection.findOne({ user_id: user });
            if (todos){
                console.log("ONE")
                console.log(todos)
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
    default: async ({cookies, request}) => {
        const data = await request.formData();
        console.log(data.get("content"))
    }
}