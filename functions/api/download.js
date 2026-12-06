const RELEASES={
  launcher:"https://github.com/RealFoxNight/PawbisLauncher/releases/download/v0.19.7/Pawbis.exe",
  "client-1.21.4":"https://github.com/RealFoxNight/Pawbis_client/releases/download/v0.1.7-beta/pawbis-client-1.21.4-0.1.7-beta.jar",
  "client-1.8.9":"https://github.com/RealFoxNight/Pawbis_client/releases/download/v0.1.7-beta/pawbis-client-1.8.9-0.1.7-beta.jar"
};

export async function onRequestGet({request,env}){
  const product=new URL(request.url).searchParams.get("product")||"";
  const target=RELEASES[product];
  if(!target)return Response.json({error:"Download not found"},{status:404,headers:{"Cache-Control":"no-store"}});
  const raw=request.headers.get("Cookie")||"";
  const token=raw.match(/(?:^|; )pawbis_session=([^;]+)/)?.[1];
  if(!token)return Response.json({error:"Please sign in before downloading"},{status:401,headers:{"Cache-Control":"no-store"}});
  const user=await env.PAWBIS_DB.prepare("SELECT u.id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires_at>datetime('now')").bind(token).first();
  if(!user)return Response.json({error:"Your session has expired. Please sign in again."},{status:401,headers:{"Cache-Control":"no-store"}});
  return Response.redirect(target,302);
}