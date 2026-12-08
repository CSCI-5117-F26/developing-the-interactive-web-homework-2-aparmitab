import { error } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'
import { redirect } from "@sveltejs/kit";

const todos_collection = db.collection("todos");
const category_collection = db.collection("categories")

export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }

    const user = locals.user.id;

    let ret = {} as any

    try {
        let todos = await todos_collection.findOne({ user_id: user });
        if (!todos){
            const result = await todos_collection.insertOne({user_id: user, todos: []})
            todos = await todos_collection.findOne({ user_id: user });
            // return EJSON.serialize(todos)
        }
        ret['todo_list'] = EJSON.serialize(todos)

        let categories = await category_collection.findOne({user_id: user});
        if (!categories) {
            const result = await category_collection.insertOne({user_id: user, categories: []})
            categories = await category_collection.findOne({user_id: user});
        }
        ret['category_list'] = EJSON.serialize(categories)

        return ret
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

        let result = await todos_collection.updateOne({user_id: user}, 
        {$push: 
            {todos: {
                "id": crypto.randomUUID(),
                "content": item,
                "category": "",
                "isComplete": false}
            }}) 

        if (result.matchedCount == 0){
            error(500, "Unable to add item")
        }
    }
}