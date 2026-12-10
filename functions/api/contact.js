const MAX_NAME=120,MAX_EMAIL=254,MAX_MESSAGE=5000,MAX_BODY_BYTES=16000;
const EMAIL_RE=/^[^\\s@<>]+@[^\\s@<>]+\\.[^\\s@<>]+$/;
const CONFIRMATION_BCC="rjelvan@operavaglobal.com";
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
const clean=(value,max)=>typeof value==="string"?value.trim().slice(0,max):"";
const escapeHtml=value=>value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const htmlLines=value=>escapeHtml(value).replace(/\\r?\\n/g,"<br>");
function inquiryEmail(name,email,message){
 const safeName=escapeHtml(name),safeEmail=escapeHtml(email),safeMessage=htmlLines(message);
 return {
  text:"New V4 portfolio inquiry\\n\\nName: "+name+"\\nEmail: "+email+"\\n\\n"+message,
  html:'<!doctype html><html lang="en"><meta charset="utf-8"><body style="margin:0;background:#080808;color:#eee;font-family:Arial,sans-serif;padding:36px"><main style="max-width:640px;margin:auto;background:#111;padding:32px;border:1px solid #444"><p style="font-size:11px;letter-spacing:.18em;color:#aaa">PORTFOLIO V4 / NEW INQUIRY</p><h1 style="font-size:30px">'+safeName+'</h1><p style="color:#aaa">Email: '+safeEmail+'</p><div style="white-space:normal;line-height:1.7;border-left:3px solid #fff;padding:16px;background:#191919">'+safeMessage+'</div></main></body></html>'
 };
}
function confirmationEmail(name,message){
 const safeName=escapeHtml(name),safeMessage=htmlLines(message);
 return {
  text:"Hi "+name+",\\n\\nThanks for reaching out through my V4 portfolio. I received your message and will review it as soon as I can.\\n\\nYour message:\\n"+message+"\\n\\nBest,\\nJelvan Ricolcol\\nrjelvan.bdm@operavaglobal.com\\nhttps://jelvan-portfolio-introduction.pages.dev/",
  html:'<!doctype html><html lang="en"><meta charset="utf-8"><body style="margin:0;padding:32px;background:#080808;color:#eee;font-family:Arial,sans-serif"><main style="max-width:640px;margin:auto;background:#111;border:1px solid #444"><div style="height:5px;background:#fff"></div><div style="padding:34px"><p style="font-size:11px;letter-spacing:.18em;color:#aaa">JELVAN RICOLCOL / PORTFOLIO V4</p><h1 style="font-size:34px;letter-spacing:-1px">Message received.</h1><p style="line-height:1.7;color:#ccc">Hi '+safeName+', thanks for reaching out. I’ve received your note and will review it as soon as I can.</p><div style="margin-top:24px;padding:18px;background:#1b1b1b;border-left:3px solid #fff;line-height:1.7">'+safeMessage+'</div><p style="margin-top:28px;color:#aaa">Jelvan Ricolcol<br>rjelvan.bdm@operavaglobal.com</p><a href="https://jelvan-portfolio-introduction.pages.dev/" style="color:#fff">Back to portfolio ↗</a></div></main></body></html>'
 };
}
export async function onRequestPost({request,env}){
 const url=new URL(request.url);
 const origin=request.headers.get("origin");
 if(origin&&origin!==url.origin)return json({ok:false,error:"Forbidden"},403);
 const length=Number(request.headers.get("content-length")||0);
 if(length>MAX_BODY_BYTES)return json({ok:false,error:"Request too large"},413);
 let payload;
 try{const raw=await request.text();if(new TextEncoder().encode(raw).byteLength>MAX_BODY_BYTES)return json({ok:false,error:"Request too large"},413);payload=JSON.parse(raw);}catch{return json({ok:false,error:"Invalid request body"},400);}
 if(clean(payload.company,200))return json({ok:true});
 const name=clean(payload.name,MAX_NAME),email=clean(payload.email,MAX_EMAIL).toLowerCase(),message=clean(payload.message,MAX_MESSAGE);
 if(!name||!message||!EMAIL_RE.test(email))return json({ok:false,error:"Please enter your name, a valid email address, and a message."},422);
 if(!env.MAILER||!env.CONTACT_TO)return json({ok:false,error:"The contact form is not configured yet. Please email rjelvan.bdm@operavaglobal.com directly."},503);
 const inquiry=inquiryEmail(name,email,message),confirmation=confirmationEmail(name,message);
 try{
  const response=await env.MAILER.fetch(new Request("https://portfolio-mail.internal/internal/portfolio-mail",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:[
   {to:env.CONTACT_TO,subject:"Portfolio inquiry — "+name,text:inquiry.text,html:inquiry.html,replyTo:email},
   {to:email,bcc:CONFIRMATION_BCC,subject:"Thanks for reaching out — Jelvan Ricolcol",text:confirmation.text,html:confirmation.html,replyTo:env.CONTACT_TO}
  ]})}));
  if(!response.ok){console.error("V4 portfolio mailer failed",response.status);return json({ok:false,error:"Your message could not be delivered. Please try again or email me directly."},502);}
  return json({ok:true});
 }catch(error){console.error("V4 contact delivery failed",error instanceof Error?error.message.slice(0,180):"Unknown error");return json({ok:false,error:"Your message could not be delivered. Please try again or email me directly."},502);}
}
