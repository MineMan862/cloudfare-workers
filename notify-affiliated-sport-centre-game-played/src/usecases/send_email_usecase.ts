import moment from "moment";

var postmark = require("postmark");
const serverToken = "07d8c83a-6de2-48b0-b5ae-e6339a22a199";

export default class SendEmailUseCase{
    async call({game, toEmail, dueAmount, startsAt}:{game:any, toEmail:string, dueAmount:string, startsAt:string}):Promise<any>{

        var client = new postmark.ServerClient(serverToken);
        var result = await client.sendEmail({
            "From": "partners@play-kurt.com",
            "To": toEmail,
            "Bcc": "hello@play-kurt.com",
            "Subject": `Partita giocata del ${startsAt}`,
            "TextBody": `Di seguito trovi i dettagli della partita appena giocata presso il tuo centro sportivo tramite Kurt`,
            "HtmlBody": this.emailBody({id: game.id, link:`https://app.play-kurt.com/game/${game.id}`, organizer: `${game.organizer.name} ${game.organizer.surname}`, amount: dueAmount, duration: `${game.duration} minuti`,people_per_game: game.people_per_discipline.display_name, starts_at: startsAt}),
            "MessageStream": "outbound"
        });
        console.log(result)
    };

    emailBody({id, link, organizer, people_per_game,amount, starts_at, duration}: {id:string, link:string, organizer:string,people_per_game:string,amount:string,starts_at:string, duration:string}):string{
        return `<!DOCTYPE html>
    <html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
    
    <head>
     <meta charset="UTF-8" />
     <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
     <!--[if !mso]><!-- -->
     <meta http-equiv="X-UA-Compatible" content="IE=edge" />
     <!--<![endif]-->
     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
     <meta name="format-detection" content="telephone=no" />
     <meta name="format-detection" content="date=no" />
     <meta name="format-detection" content="address=no" />
     <meta name="format-detection" content="email=no" />
     <meta name="x-apple-disable-message-reformatting" />
     <title>Invio fattura_copy</title>
     <!-- Made with Postcards Email Builder by Designmodo -->
     <style>
     html,
             body {
                 margin: 0 !important;
                 padding: 0 !important;
                 min-height: 100% !important;
                 width: 100% !important;
                 -webkit-font-smoothing: antialiased;
             }
     
             * {
                 -ms-text-size-adjust: 100%;
             }
     
             #outlook a {
                 padding: 0;
             }
     
             .ReadMsgBody,
             .ExternalClass {
                 width: 100%;
             }
     
             .ExternalClass,
             .ExternalClass p,
             .ExternalClass td,
             .ExternalClass div,
             .ExternalClass span,
             .ExternalClass font {
                 line-height: 100%;
             }
     
             table,
             td,
             th {
                 mso-table-lspace: 0 !important;
                 mso-table-rspace: 0 !important;
                 border-collapse: collapse;
             }
     
             u + .body table, u + .body td, u + .body th {
                 will-change: transform;
             }
     
             body, td, th, p, div, li, a, span {
                 -webkit-text-size-adjust: 100%;
                 -ms-text-size-adjust: 100%;
                 mso-line-height-rule: exactly;
             }
     
             img {
                 border: 0;
                 outline: 0;
                 line-height: 100%;
                 text-decoration: none;
                 -ms-interpolation-mode: bicubic;
             }
     
             a[x-apple-data-detectors] {
                 color: inherit !important;
                 text-decoration: none !important;
             }
     
             .pc-gmail-fix {
                 display: none;
                 display: none !important;
             }
     
             .body .pc-project-body {
                 background-color: transparent !important;
             }
     
             @media (min-width: 621px) {
                 .pc-lg-hide {
                     display: none;
                 } 
     
                 .pc-lg-bg-img-hide {
                     background-image: none !important;
                 }
             }
     </style>
     <style>
     @media (max-width: 620px) {
     .pc-project-body {min-width: 0px !important;}
     .pc-project-container {width: 100% !important;}
     .pc-sm-hide {display: none !important;}
     .pc-sm-bg-img-hide {background-image: none !important;}
     .pc-w620-padding-5-0-15-0 {padding: 5px 0px 15px 0px !important;}
     .pc-w620-padding-25-35-0-35 {padding: 25px 35px 0px 35px !important;}
     .pc-w620-fontSize-16 {font-size: 16px !important;}
     .pc-w620-lineHeight-163pc {line-height: 163% !important;}
     .pc-w620-lineHeight-125pc {line-height: 125% !important;}
     .pc-w620-padding-10-35-10-35 {padding: 10px 35px 10px 35px !important;}
     
     .pc-w620-gridCollapsed-1 > tbody,.pc-w620-gridCollapsed-1 > tbody > tr,.pc-w620-gridCollapsed-1 > tr {display: inline-block !important;}
     .pc-w620-gridCollapsed-1.pc-width-fill > tbody,.pc-w620-gridCollapsed-1.pc-width-fill > tbody > tr,.pc-w620-gridCollapsed-1.pc-width-fill > tr {width: 100% !important;}
     .pc-w620-gridCollapsed-1.pc-w620-width-fill > tbody,.pc-w620-gridCollapsed-1.pc-w620-width-fill > tbody > tr,.pc-w620-gridCollapsed-1.pc-w620-width-fill > tr {width: 100% !important;}
     .pc-w620-gridCollapsed-1 > tbody > tr > td,.pc-w620-gridCollapsed-1 > tr > td {display: block !important;width: auto !important;padding-left: 0 !important;padding-right: 0 !important;margin-left: 0 !important;}
     .pc-w620-gridCollapsed-1.pc-width-fill > tbody > tr > td,.pc-w620-gridCollapsed-1.pc-width-fill > tr > td {width: 100% !important;}
     .pc-w620-gridCollapsed-1.pc-w620-width-fill > tbody > tr > td,.pc-w620-gridCollapsed-1.pc-w620-width-fill > tr > td {width: 100% !important;}
     .pc-w620-gridCollapsed-1 > tbody > .pc-grid-tr-first > .pc-grid-td-first,pc-w620-gridCollapsed-1 > .pc-grid-tr-first > .pc-grid-td-first {padding-top: 0 !important;}
     .pc-w620-gridCollapsed-1 > tbody > .pc-grid-tr-last > .pc-grid-td-last,pc-w620-gridCollapsed-1 > .pc-grid-tr-last > .pc-grid-td-last {padding-bottom: 0 !important;}
     
     .pc-w620-gridCollapsed-0 > tbody > .pc-grid-tr-first > td,.pc-w620-gridCollapsed-0 > .pc-grid-tr-first > td {padding-top: 0 !important;}
     .pc-w620-gridCollapsed-0 > tbody > .pc-grid-tr-last > td,.pc-w620-gridCollapsed-0 > .pc-grid-tr-last > td {padding-bottom: 0 !important;}
     .pc-w620-gridCollapsed-0 > tbody > tr > .pc-grid-td-first,.pc-w620-gridCollapsed-0 > tr > .pc-grid-td-first {padding-left: 0 !important;}
     .pc-w620-gridCollapsed-0 > tbody > tr > .pc-grid-td-last,.pc-w620-gridCollapsed-0 > tr > .pc-grid-td-last {padding-right: 0 !important;}
     
     .pc-w620-tableCollapsed-1 > tbody,.pc-w620-tableCollapsed-1 > tbody > tr,.pc-w620-tableCollapsed-1 > tr {display: block !important;}
     .pc-w620-tableCollapsed-1.pc-width-fill > tbody,.pc-w620-tableCollapsed-1.pc-width-fill > tbody > tr,.pc-w620-tableCollapsed-1.pc-width-fill > tr {width: 100% !important;}
     .pc-w620-tableCollapsed-1.pc-w620-width-fill > tbody,.pc-w620-tableCollapsed-1.pc-w620-width-fill > tbody > tr,.pc-w620-tableCollapsed-1.pc-w620-width-fill > tr {width: 100% !important;}
     .pc-w620-tableCollapsed-1 > tbody > tr > td,.pc-w620-tableCollapsed-1 > tr > td {display: block !important;width: auto !important;}
     .pc-w620-tableCollapsed-1.pc-width-fill > tbody > tr > td,.pc-w620-tableCollapsed-1.pc-width-fill > tr > td {width: 100% !important;box-sizing: border-box !important;}
     .pc-w620-tableCollapsed-1.pc-w620-width-fill > tbody > tr > td,.pc-w620-tableCollapsed-1.pc-w620-width-fill > tr > td {width: 100% !important;box-sizing: border-box !important;}
     }
     @media (max-width: 520px) {
     .pc-w520-padding-5-0-15-0 {padding: 5px 0px 15px 0px !important;}
     .pc-w520-padding-25-30-0-30 {padding: 25px 30px 0px 30px !important;}
     .pc-w520-padding-10-30-10-30 {padding: 10px 30px 10px 30px !important;}
     }
     </style>
     <!--[if mso]>
        <style type="text/css">
            .pc-font-alt {
                font-family: Arial, Helvetica, sans-serif !important;
            }
        </style>
        <![endif]-->
     <!--[if gte mso 9]>
        <xml>
            <o:OfficeDocumentSettings>
                <o:AllowPNG/>
                <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
        </xml>
        <![endif]-->
    </head>
    
    <body class="body pc-font-alt" style="width: 100% !important; min-height: 100% !important; margin: 0 !important; padding: 0 !important; line-height: 1.5; color: #2D3A41; mso-line-height-rule: exactly; -webkit-font-smoothing: antialiased; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; font-variant-ligatures: normal; text-rendering: optimizeLegibility; -moz-osx-font-smoothing: grayscale; background-color: #f4f4f4;" bgcolor="#f4f4f4">
     <table class="pc-project-body" style="table-layout: fixed; min-width: 600px; background-color: #f4f4f4;" bgcolor="#f4f4f4" width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
      <tr>
       <td align="center" valign="top">
        <table class="pc-project-container" align="center" width="600" style="width: 600px; max-width: 600px;" border="0" cellpadding="0" cellspacing="0" role="presentation">
         <tr>
          <td style="padding: 20px 0px 20px 0px;" align="left" valign="top">
           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="width: 100%;">
            <tr>
             <td valign="top">
              <!-- BEGIN MODULE: Image -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
               <tr>
                <td style="padding: 0px 0px 0px 0px;">
                 <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
                  <tr>
                   <td valign="top" class="pc-w520-padding-5-0-15-0 pc-w620-padding-5-0-15-0" style="padding: 5px 0px 15px 0px; border-radius: 0px; background-color: #ffffff;" bgcolor="#ffffff">
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                     <tr>
                      <td valign="top">
                       <img src="https://wwymrwsmiolhgghilujl.supabase.co/storage/v1/object/public/emails/header.png" width="600" height="auto" alt="" style="display: block; outline: 0; line-height: 100%; -ms-interpolation-mode: bicubic; width: 100%; height: auto; border: 0;" />
                      </td>
                     </tr>
                    </table>
                   </td>
                  </tr>
                 </table>
                </td>
               </tr>
              </table>
              <!-- END MODULE: Image -->
             </td>
            </tr>
            <tr>
             <td valign="top">
              <!-- BEGIN MODULE: Title -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
               <tr>
                <td style="padding: 0px 0px 0px 0px;">
                 <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
                  <tr>
                   <td valign="top" class="pc-w520-padding-25-30-0-30 pc-w620-padding-25-35-0-35" style="padding: 25px 40px 0px 40px; border-radius: 0px; background-color: #ffffff;" bgcolor="#ffffff">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                     <tr>
                      <td valign="top" align="left">
                       <div class="pc-font-alt" style="line-height: 23px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 20px; font-weight: bold; font-variant-ligatures: normal; color: #434343; text-align: left; text-align-last: left;">
                        <div><span>Partita giocata!</span>
                        </div>
                       </div>
                      </td>
                     </tr>
                    </table>
                   </td>
                  </tr>
                 </table>
                </td>
               </tr>
              </table>
              <!-- END MODULE: Title -->
             </td>
            </tr>
            <tr>
             <td valign="top">
              <!-- BEGIN MODULE: Text -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
               <tr>
                <td style="padding: 0px 0px 0px 0px;">
                 <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
                  <tr>
                   <td valign="top" class="pc-w520-padding-10-30-10-30 pc-w620-padding-10-35-10-35" style="padding: 10px 40px 10px 40px; border-radius: 0px; background-color: #ffffff;" bgcolor="#ffffff">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                     <tr>
                      <td valign="top" align="left">
                       <div class="pc-font-alt" style="line-height: 21px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                        <div><span>Ciao,<br/></span>
                        </div>
                        <div><span>Speriamo di trovarti bene. Di seguito trovi i dettagli della partita che si è appena giocata nel tuo centro sportivo! Qualora qualcosa non ti tornasse, non esitare a rispondere a questa email! Mi raccomando, hai 48 ore di tempo per segnalare qualche errore. </span>
                        </div>
                        <div><span>Se invece fosse tutto ok, non dovrai fare nulla! Questa partita verrà aggiunta al conteggio per la fattura di fine mese!</span>
                        </div>
                       </div>
                      </td>
                     </tr>
                    </table>
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                     <tr>
                      <td style=" ">
                       <table class="pc-w620-tableCollapsed-0" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; width: 100%;">
                        <tbody>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                               <tr>
                                <td valign="top" align="left">
                                 <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                                  <div><span>Id</span>
                                  </div>
                                 </div>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                               <div><span style="font-weight: 400;font-style: normal;">${id}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                               <tr>
                                <td valign="top" align="left">
                                 <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                                  <div><span>Link</span>
                                  </div>
                                 </div>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                               <div><span style="font-weight: 400;font-style: normal;">${link}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                               <tr>
                                <td align="left" valign="top">
                                 <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" align="left" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                                  <tr>
                                   <td valign="top" align="left">
                                    <div class="pc-font-alt" style="line-height: 21px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                                     <div><span style="font-weight: 700;font-style: normal;">Organizzatore</span>
                                     </div>
                                    </div>
                                   </td>
                                  </tr>
                                 </table>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-125pc" style="line-height: 122%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                               <div><span style="color: rgb(51, 51, 51);">${organizer}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                               <tr>
                                <td align="left" valign="top">
                                 <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" align="left" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                                  <tr>
                                   <td valign="top" align="left">
                                    <div class="pc-font-alt" style="line-height: 21px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                                     <div><span style="font-weight: 700;font-style: normal;">Tipologia</span>
                                     </div>
                                    </div>
                                   </td>
                                  </tr>
                                 </table>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-125pc" style="line-height: 122%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                               <div><span style="color: rgb(51, 51, 51);">${people_per_game}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                               <tr>
                                <td valign="top" align="left">
                                 <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                                  <div><span>Importo (IVA esclusa)</span>
                                  </div>
                                 </div>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                               <div><span style="font-weight: 400;font-style: normal;">${amount}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                               <tr>
                                <td valign="top" align="left">
                                 <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                                  <div><span>Data inizio</span>
                                  </div>
                                 </div>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                               <div><span style="font-weight: 400;font-style: normal;">${starts_at}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                         <tr>
                          <td width="138" valign="top" style="border-bottom: 1px solid #E5E5E5;">
                           <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                            <tr>
                             <td style="padding: 20px 10px 20px 0px;" align="left">
                              <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                               <tr>
                                <td valign="top" align="left">
                                 <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                                  <div><span>Durata</span>
                                  </div>
                                 </div>
                                </td>
                               </tr>
                              </table>
                             </td>
                            </tr>
                           </table>
                          </td>
                          <td align="left" valign="top" style="padding: 20px 0px 20px 0px; border-bottom: 1px solid #E5E5E5;">
                           <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                            <tr>
                             <td valign="top" align="left">
                              <div class="pc-font-alt pc-w620-fontSize-16 pc-w620-lineHeight-163pc" style="line-height: 156%; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: normal; font-variant-ligatures: normal; color: #151515; text-align: left; text-align-last: left;">
                               <div><span style="font-weight: 400;font-style: normal;">${duration}</span>
                               </div>
                              </div>
                             </td>
                            </tr>
                           </table>
                          </td>
                         </tr>
                        </tbody>
                       </table>
                      </td>
                     </tr>
                    </table>
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                     <tr>
                      <td align="left" valign="top">
                       <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" align="left" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                        <tr>
                         <td valign="top" align="left">
                          <div class="pc-font-alt" style="line-height: 21px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 15px; font-weight: normal; font-variant-ligatures: normal; color: #333333; text-align: left; text-align-last: left;">
                           <div><span>﻿</span>
                           </div>
                           <div><span>&#xFEFF;</span>
                           </div>
                           <div><span>Grazie,<br/>Il Team di Kurt ⚽️</span>
                           </div>
                          </div>
                         </td>
                        </tr>
                       </table>
                      </td>
                     </tr>
                    </table>
                   </td>
                  </tr>
                 </table>
                </td>
               </tr>
              </table>
              <!-- END MODULE: Text -->
             </td>
            </tr>
            <tr>
             <td valign="top">
              <!-- BEGIN MODULE: Text -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
               <tr>
                <td style="padding: 0px 0px 0px 0px;">
                 <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation">
                  <tr>
                   <td valign="top" class="pc-w520-padding-10-30-10-30 pc-w620-padding-10-35-10-35" style="padding: 10px 40px 10px 40px; border-radius: 0px; background-color: #f7f7f5;" bgcolor="#f7f7f5">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                     <tr>
                      <td valign="top" align="center">
                       <div class="pc-font-alt" style="line-height: 14px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 10px; font-weight: normal; font-variant-ligatures: normal; color: #c0c0c0; text-align: center; text-align-last: center;">
                        <div><span style="color: rgb(192, 192, 192);">Kurt Italia Srl<br/>Via Vittorio Locchi 5, 31100 Treviso, ITALY<br/>P.I. 05510700262 - REA TV - 450054</span>
                        </div>
                       </div>
                      </td>
                     </tr>
                    </table>
                    <table width="100%" border="0" cellpadding="0" cellspacing="0" role="presentation">
                     <tr>
                      <td align="center" valign="top" style="padding: 20px 0px 0px 0px;">
                       <table border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" align="center" style="border-collapse: separate; border-spacing: 0; margin-right: auto; margin-left: auto;">
                        <tr>
                         <td valign="top" align="center">
                          <div class="pc-font-alt" style="line-height: 14px; letter-spacing: -0.2px; font-family: Arial, Helvetica, sans-serif; font-size: 10px; font-weight: normal; font-variant-ligatures: normal; color: #c0c0c0; text-align: center; text-align-last: center;">
                           <div><span style="color: rgb(192, 192, 192);">Per segnalare un problema contattaci a </span><a href="mailto:hello@play-kurt.com" target="_blank" style="text-decoration: none; color: #c0c0c0;"><span style="text-decoration: underline;color: rgb(56, 133, 255);">hello@play-kurt.com</span></a><span>﻿</span>
                           </div>
                          </div>
                         </td>
                        </tr>
                       </table>
                      </td>
                     </tr>
                    </table>
                   </td>
                  </tr>
                 </table>
                </td>
               </tr>
              </table>
              <!-- END MODULE: Text -->
             </td>
            </tr>
           </table>
          </td>
         </tr>
        </table>
       </td>
      </tr>
     </table>
     <!-- Fix for Gmail on iOS -->
     <div class="pc-gmail-fix" style="white-space: nowrap; font: 15px courier; line-height: 0;">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
     </div>
    </body>
    
    </html>
    `
    }
}