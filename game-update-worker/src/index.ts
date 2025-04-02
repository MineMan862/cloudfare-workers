/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.toml`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import { createClient } from "@supabase/supabase-js";
import * as Sentry from '@sentry/cloudflare';

export interface Env {
	NOTIFY_AFFILIATED_SPORT_CENTRE_GAME_PLAYED_QUEUE: Queue<any>;
	ASSIGN_POINT_TO_USERS_QUEUE: Queue<any>;
	KURT_NOTIFICATIONS: Queue<any>;
	GAME_UPDATE_QUEUE: Queue<any>;
	SUPABASE_URL: string;
}
// Add this interface near the top of the queue function
export interface QueueMessage {
	payload: {
		record: any;
		type: string;
		old_record: any;
	};
	authToken: string;
}

export interface AssignPointToUsersQueueMessage {
    gameId: string;
    authToken: string;
}

export interface KurtNotificationsQueueMessage {
	gameId: string;
	authToken: string;
}

export default Sentry.withSentry(
	env => ({
		dsn: "https://b7590ff3fa600f97f2a4e24d7aa34b73@o4508330759356416.ingest.de.sentry.io/4508330910089296",
	  // Set tracesSampleRate to 1.0 to capture 100% of spans for tracing.
	  tracesSampleRate: 1.0,
	}),{
	async fetch(request, env, ctx): Promise<Response> {
			if (request.method != "POST") {
				return new Response('Method not allowed')
			}
			const auth = request.headers.get("Authorization")?.replace("Bearer ","");
			if (auth === '' || auth === undefined){
				return new Response('Not auth');
			}
			const body = await request.json<any>();
			const supabase = createClient(env.SUPABASE_URL, auth);
			const {data, error} = await supabase.from("game").select("id").eq("id", body.record.id).single()
			if (error){
				console.error(error);
				return new Response(JSON.stringify({error: error}));
			}else{
				const messageToEnqueue: QueueMessage = {payload: body, authToken: auth};
				await env.GAME_UPDATE_QUEUE.send(messageToEnqueue);
				return new Response('Success!');
			}
	},

	async queue(batch, env){
		console.log(`Start managing game updates`)

		// Type assertion for message.body
		for (let message of batch.messages) {
			const body = message.body as QueueMessage;
			console.log(body.payload);
			const newGame = body.payload.record;
			const oldGame = body.payload.old_record;
			const operation = body.payload.type;
			if (operation === 'INSERT'){
				console.log(`Operation "INSERT", sending message to notify all users`)
				//SEND NOTIFICATION TO ALL USERS AROUND THE GAME
				const messsageToEnqueue: KurtNotificationsQueueMessage = {gameId: newGame.id, authToken: body.authToken};
				await env.KURT_NOTIFICATIONS.send(messsageToEnqueue);
			}else if (operation === 'UPDATE'){
				console.log(`Operation "UPDATE", new status = ${newGame.status} AND old status = ${oldGame.status}`)
				if (newGame.status==='PLAYED'&& oldGame.status != 'PLAYED'){
					//SEND NOTIFICATION TO AFFILIATED SPORT CENTER 
					await env.NOTIFY_AFFILIATED_SPORT_CENTRE_GAME_PLAYED_QUEUE.send(message.body);
				}
				if (newGame.status === 'CLOSED'&&oldGame.status==='PLAYED'){
					console.log(`Game updated and the new status is CLOSED`)
					const messageToEnqueue: AssignPointToUsersQueueMessage = {gameId: newGame.id, authToken: body.authToken};
					await env.ASSIGN_POINT_TO_USERS_QUEUE.send(messageToEnqueue);
				}	
			}
			message.ack()
		}
	}


} satisfies ExportedHandler<Env>,
);