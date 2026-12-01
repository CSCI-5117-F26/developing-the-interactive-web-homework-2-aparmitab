import { error } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'

const todos_collection = db.collection("todos");

export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }
    
    const user = locals.user.id;

    const todos = await todos_collection.findOne({ user_id: user });
    console.log("EHAT", todos)
    if (!todos) {
        error(404, "Not Found")
    }
    
    // let item = todos.todos[0]

    // todos.todos.forEach(todo => {
    //     if (todo.id == params.id) {
    //         item = todo;
    //     }
    // });

    const item = todos.todos.filter((item) => item.id === params.id)

    if (item.length <= 0){
        error(404, "Not Found")
    }

    return EJSON.serialize(item[0])
}

export const actions = {
    default: async ({cookies, request, locals, params}) => {

        const user = locals.user.id;
        const data = await request.formData();
        console.log(data.get("content"))
        const item = data.get("content")

        await todos_collection.updateOne({user_id: user}, 
            {$set: 
                {"todos.$[ele].content": item}
            },
            { arrayFilters: [{"ele.id": params.id}]}) 
    }
}