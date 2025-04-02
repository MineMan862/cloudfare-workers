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
import { createClient } from '@supabase/supabase-js';
import SendEmailUseCase from './usecases/send_email_usecase';
import moment from 'moment';
import * as Sentry from '@sentry/cloudflare';

moment.locale('it');

export interface Env {
	NOTIFY_QUEUE: Queue<any>;
	SUPABASE_URL: string;
	SUPABASE_KEY: string;
}


export default Sentry.withSentry(
	env => ({
		dsn: "https://63f67548c14699a1733df8e2ffb53c69@o4508330759356416.ingest.de.sentry.io/4508330789437520",
	  	// Set tracesSampleRate to 1.0 to capture 100% of spans for tracing.
	  	tracesSampleRate: 1.0,
	}),{
	
	async queue(batch, env){

			console.log(`Start managing game updates`)

			for (let message of batch.messages){
				
				const messageBody = message.body as any;
				console.log(messageBody);

				const gameId = messageBody.payload.record.id;
				const newGame = messageBody.payload.record;
				const oldGame = messageBody.payload.old_record;

				const sendEmailUseCase = new SendEmailUseCase();

				if ( !(newGame.status==='PLAYED' && oldGame.status != 'PLAYED') ){
					console.log("We don't need to notify anyone")
					continue;
				}

				const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_KEY);
				const {data:game, error:gameError} = await supabase.from("game").select("*, sport_centre(*), organizer(*), people_per_discipline(*)").eq("id",gameId).single()
				if (gameError){
					console.error("Error fetching game: ", gameId)
					console.error(gameError)
					continue;
				}
				const {data:agreement, error:agreementError} = await supabase.schema("sport_centres").from("sport_centres_agreements").select("*").eq("sport_centre",game.sport_centre.id).lte("effective_date", game.starts_at).eq("is_valid", true).single()
				if (agreementError){
					console.error("Error fetching agreement: ", gameId)
					console.error(agreementError)
					continue;
				}
				if (!agreement.is_valid){
					console.error("Current agreement is not valid at this time. I'll skip sending email")
					continue;
				}

				var dueAmount;
				if (agreement.fee_type === 'FEE_PER_PLAYER'){
					dueAmount = game.joined_people * agreement.fee;
				}else if (agreement.fee_type === 'PERCENTAGE'){
					dueAmount = game.game_amount * agreement.fee;
				}else{
					dueAmount = agreement.fee;
				}

				//Add timezone to Date
				const time = await supabase.rpc('get_timezone', { tz_name: game.sport_centre.timezone_name });
				const parts = time.data.split(":");
				const sportCentreMinutesDiff = parseInt(parts[0]) * 60 + parseInt(parts[1]);
				const startsAtUTC = new Date(game.starts_at);
				const serverTimezoneOffset = new Date().getTimezoneOffset();
		
				const utcTimestamp = startsAtUTC.getTime() - ((serverTimezoneOffset - sportCentreMinutesDiff) * 60 * 1000);
				const utcDate = new Date(utcTimestamp);
		
				moment.locale('it');
				const gameStartsAt = moment(utcDate).format('lll')

				await sendEmailUseCase.call({game:game, toEmail: agreement.email_address, dueAmount:`${dueAmount.toFixed(2)} €`, startsAt:gameStartsAt});
				message.ack()
			}
	}

} satisfies ExportedHandler<Env>,
)
