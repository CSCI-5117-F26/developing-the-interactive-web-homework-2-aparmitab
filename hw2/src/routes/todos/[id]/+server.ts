import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {db, EJSON} from '#lib/mongo.server.ts'

export const PATCH: RequestHandler = async ({request, locals}) => {
    const user = locals.user.id;
    const { category, id } = await request.json();

    const result = await db.collection("todos").updateOne({user_id: user}, 
            {$set: 
                {"todos.$[ele].category": category}
            },
            { arrayFilters: [{"ele.id": id}]}) 

    console.log("RESPONSE", result)
        
    return Response.json({status: 200});
};