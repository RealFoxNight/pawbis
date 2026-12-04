const SETUP_TOKEN="QwCJnuSUBjhl55RMyWZScYmXrEE_TIFVFsIHXJEIob0";
const HASH="20d00cefa1e961aeff23c2be5692d2903f3b01f403e0038d98325df0240334e5";
const SALT="E86ZLiHY996I3WsBA7LYlg==";
export async function onRequestGet({request,env}) {
  const url=new URL(request.url);
  if(url.pathname!=="/api/setup-owner" || url.searchParams.get("token")!==SETUP_TOKEN) return new Response("Not found",{status:404});
  const exists=await env.PAWBIS_DB.prepare("SELECT id FROM users WHERE username=?").bind("admin").first();
  if(exists) return Response.json({ok:true,message:"Owner already exists"});
  await env.PAWBIS_DB.prepare("INSERT INTO users (username,email,password_hash,password_salt,role,locale) VALUES (?,?,?,?,?,?)").bind("admin","admin@pawbis.local",HASH,SALT,"owner","fa").run();
  return Response.json({ok:true,message:"Pawbis Owner account created. Remove this setup function after first use."});
}