import { error } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';

import {db, EJSON} from '#lib/mongo.server.ts'


export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }

    const user = locals.user.id;

    let ret = {} as any

    try {
        const todos = await db.collection("todos").findOne({ user_id: user});
        if (todos){
            console.log("terereer", todos.todos.filter((item) => item.category === params.category))
            ret['todo_item'] =  EJSON.serialize({items: todos.todos.filter((item) => item.category === params.category && item.isComplete === true)})
            ret['category'] = params.category
            return ret
        }
        else {
            console.log(todos)
            error(404, "Not Found")    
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