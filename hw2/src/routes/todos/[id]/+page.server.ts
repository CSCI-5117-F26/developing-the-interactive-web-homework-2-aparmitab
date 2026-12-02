import { error } from '@sveltejs/kit';
import { redirect } from '@sveltejs/kit';
import {db, EJSON} from '#lib/mongo.server.ts'

const todos_collection = db.collection("todos");
const category_collection = db.collection("categories")

export async function load({params, locals}) {

    if (!locals.session){
        redirect(307, '/');
    }
    
    const user = locals.user.id;

    let ret = {} as any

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

    ret['item'] = EJSON.serialize(item[0])

    let categories = await category_collection.findOne({user_id: user});
    if (!categories) {
        const result = await category_collection.insertOne({user_id: user, categories: []})
        categories = await category_collection.findOne({user_id: user});
    }

    if(!categories){
        error(404, "Not Found")
    }
    
    ret['category_list'] = EJSON.serialize(categories.categories)
    
            

    return ret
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