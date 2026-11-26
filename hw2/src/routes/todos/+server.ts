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