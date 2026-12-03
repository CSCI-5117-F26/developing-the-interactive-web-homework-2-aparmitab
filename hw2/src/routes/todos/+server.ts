import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

// export const PATCH: RequestHandler = async ({request, params, locals}) => {
//     const user = locals.user.id;
//     const { item } = await request.json();
//     const result = await db.collection("todos").updateOne({user_id: user}, 
//         {$push: 
//             {todos: {
//                 "id": crypto.randomUUID(),
//                 "content": item,
//                 "isComplete": false}
//             }}) 
//     // const result = {}
//     return new Response(EJSON.serialize(result));
// };

export const PATCH: RequestHandler = async ({request, params, locals}) => {
    const user = locals.user.id;
    const { isComplete, id, category } = await request.json();

    if(id){
        const result = await db.collection("todos").updateOne({user_id: user}, 
                {$set: 
                    {"todos.$[ele].isComplete": !isComplete}
                },
                { arrayFilters: [{"ele.id": id}]}) 

        console.log("RESPONSE", result)

        let new_status = !isComplete
            
        return Response.json({new_status},{status: 200});
    }
    if (category && category !== "") {
        const categories = await db.collection("categories").findOne({user_id: user})
        
        const match = categories.categories.filter((item) => item.name === category)

        if (match.length > 0){
            return Response.json({id: -1, exists: true}, {status: 200})
        }
        

        let id = crypto.randomUUID()
        const result = await db.collection("categories").updateOne({user_id: user},
            {$push: {categories: {id: id, name: category}}}
        )
        console.log("CATET", result)

        return Response.json({id, exists: false},{status: 200});
    }
};

export const DELETE: RequestHandler = async ({request, params, locals}) => {
    const user = locals.user.id;
    const { id, name} = await request.json();

    if(id){
        // remove category
        const result = await db.collection("categories").updateOne({user_id: user}, 
                {$pull: 
                    {categories: {id: id}}
                }) 

        // update todo items with this category
        const result_update = await db.collection("todos").updateMany({user_id: user},
            {$set: 
                    {"todos.$[ele].category": ""}
            },
            { arrayFilters: [{"ele.category": name}]}
        )
            
        return Response.json({status: 200});
    }
};