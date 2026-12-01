import { error } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'
import { redirect } from "@sveltejs/kit";

const todos_collection = db.collection("todos");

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
            ret['todo_item'] =  EJSON.serialize({items: todos.todos.filter((item) => item.category === params.category && item.isComplete === false)})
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
    default: async ({params, request, locals}) => {
        const user = locals.user.id;
        const data = await request.formData();
        console.log(data.get("content"))
        const item = data.get("content")

        await todos_collection.updateOne({user_id: user}, 
        {$push: 
            {todos: {
                "id": crypto.randomUUID(),
                "content": item,
                "category": params.category,
                "isComplete": false}
            }}) 
    }
}