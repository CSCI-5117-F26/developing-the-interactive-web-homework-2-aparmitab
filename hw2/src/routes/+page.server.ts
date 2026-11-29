import { redirect } from "@sveltejs/kit";

export async function load({params, locals}) {

    if (locals.session){
        redirect(307, '/todos');
    }
}