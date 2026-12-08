import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'
import { error } from '@sveltejs/kit';

export const PATCH: RequestHandler = async ({request, locals}) => {
    const user = locals.user.id;
    const { category, id } = await request.json();

    const result = await db.collection("todos").updateOne({user_id: user}, 
            {$set: 
                {"todos.$[ele].category": category}
            },
            { arrayFilters: [{"ele.id": id}]}) 

    if (result.matchedCount == 0){
        error(500, "Unable to update item")
    }
        
    return Response.json({status: 200});
};