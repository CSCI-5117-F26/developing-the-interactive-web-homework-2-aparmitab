import { error } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'



export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }
    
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