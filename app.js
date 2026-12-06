const LANGS={
en:{name:"English",dir:"ltr",navHome:"Home",navDownloads:"Downloads",navAbout:"About",login:"Login",register:"Create account",heroEy:"PAWBIS CLIENT • LAUNCHER",heroTitle:"Your Minecraft. Your Pawbis.",heroText:"Download Pawbis Launcher and Pawbis Client from one simple, secure home. Create a free account, sign in, and get the latest releases.",downloadNow:"Get Pawbis",account:"My account",freeAccount:"Free account",directReleases:"Direct releases",products:"Products",releases:"Releases",languages:"Languages",downloadsEy:"OFFICIAL RELEASES",downloadsTitle:"Download Pawbis",downloadsText:"Sign in to unlock the official download buttons.",loginToDownload:"Create an account to download",loginToDownloadText:"Registration is free. After signing in, your download buttons will appear instantly.",windows:"Windows",latest:"Latest",beta:"Beta",launcherText:"The official Pawbis Launcher for Windows. Install and launch Minecraft with the Pawbis experience.",client1214Text:"Pawbis Client build for Minecraft 1.21.4.",client189Text:"Pawbis Client build for Minecraft 1.8.9.",downloadLauncher:"Download Launcher",downloadClient:"Download Client",aboutEy:"ABOUT PAWBIS",about:"One home for Pawbis",aboutText:"Pawbis brings the launcher and client releases together in one clean download hub. Your account is used to unlock the downloads.",admin:"Admin",dashboard:"Dashboard",ownerOnly:"Only the Owner can change site-wide information.",adminReady:"Owner panel",adminReadyText:"Authentication and the download area are connected to the Pawbis Cloudflare backend.",signOut:"Sign out",footer:"Creative · Secure · Limitless",loginTitle:"Welcome back",registerTitle:"Create your Pawbis account",email:"Email",password:"Password",username:"Username",submitLogin:"Sign in",submitRegister:"Register",switchRegister:"Need an account? Create one",switchLogin:"Already have an account? Sign in",accountCreated:"Account created. Sign in to continue.",error:"Something went wrong",invalidDownload:"This download is not available.",downloadError:"Could not start the download."},
fa:{name:"فارسی",dir:"rtl",navHome:"خانه",navDownloads:"دانلودها",navAbout:"درباره ما",login:"ورود",register:"ساخت حساب",heroEy:"PAWBIS CLIENT • LAUNCHER",heroTitle:"ماینکرفت تو، Pawbis تو.",heroText:"لانچر Pawbis و Pawbis Client را از یک خانه ساده و امن دانلود کن. یک حساب رایگان بساز، وارد شو و آخرین نسخه‌ها را دریافت کن.",downloadNow:"دانلود Pawbis",account:"حساب من",freeAccount:"حساب رایگان",directReleases:"نسخه‌های رسمی",products:"محصول",releases:"نسخه",languages:"زبان",downloadsEy:"نسخه‌های رسمی",downloadsTitle:"دانلود Pawbis",downloadsText:"برای باز شدن دکمه‌های دانلود وارد حساب شو.",loginToDownload:"برای دانلود حساب بساز",loginToDownloadText:"ثبت‌نام رایگان است. بعد از ورود، دکمه‌های دانلود بلافاصله نمایش داده می‌شوند.",windows:"ویندوز",latest:"آخرین نسخه",beta:"بتا",launcherText:"لانچر رسمی Pawbis برای ویندوز؛ برای نصب و اجرای Minecraft با تجربه Pawbis.",client1214Text:"نسخه Pawbis Client برای Minecraft 1.21.4.",client189Text:"نسخه Pawbis Client برای Minecraft 1.8.9.",downloadLauncher:"دانلود لانچر",downloadClient:"دانلود کلاینت",aboutEy:"درباره Pawbis",about:"یک خانه برای Pawbis",aboutText:"Pawbis لانچر و نسخه‌های کلاینت را در یک مرکز دانلود ساده کنار هم قرار می‌دهد. حساب کاربری برای باز شدن دانلودها استفاده می‌شود.",admin:"مدیریت",dashboard:"داشبورد",ownerOnly:"فقط Owner می‌تواند اطلاعات کلی سایت را تغییر دهد.",adminReady:"پنل Owner",adminReadyText:"احراز هویت و بخش دانلود به بک‌اند Cloudflare Pawbis متصل هستند.",signOut:"خروج",footer:"خلاق · امن · بی‌حدومرز",loginTitle:"خوش برگشتی",registerTitle:"حساب Pawbis بساز",email:"ایمیل",password:"رمز عبور",username:"نام کاربری",submitLogin:"ورود",submitRegister:"ثبت‌نام",switchRegister:"حساب نداری؟ بساز",switchLogin:"حساب داری؟ وارد شو",accountCreated:"حساب ساخته شد. برای ادامه وارد شو.",error:"یک خطا رخ داد",invalidDownload:"این دانلود در دسترس نیست.",downloadError:"شروع دانلود ممکن نبود."}
};
for(const k of ["de","fr","tr","ru"])LANGS[k]=Object.assign({},LANGS.en,{name:{de:"Deutsch",fr:"Français",tr:"Türkçe",ru:"Русский"}[k]});
let lang=localStorage.getItem("pawbis_lang")||"fa",authMode="login",currentUser=null;
const $=s=>document.querySelector(s),t=k=>(LANGS[lang]?.[k]||LANGS.en[k]||k);
async function api(path,options={}){const r=await fetch(path,{credentials:"include",headers:{"Content-Type":"application/json",...(options.headers||{})},...options});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||t("error"));return data}
function render(){
 document.documentElement.lang=lang;
 document.body.classList.toggle("rtl",LANGS[lang]?.dir==="rtl");
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=t(e.dataset.i18n));
 document.querySelectorAll("[data-i18n-placeholder]").forEach(e=>e.placeholder=t(e.dataset.i18nPlaceholder));
 $("#lang").value=lang;
 $("#openAuth").classList.toggle("hidden",!!currentUser);
 $("#openRegister").classList.toggle("hidden",!!currentUser);
 $("#accountBtn").classList.toggle("hidden",!currentUser);
 $("#accountBtn").textContent=currentUser?currentUser.username:t("account");
 $("#adminBtn").classList.toggle("hidden",currentUser?.role!=="owner");
 $("#downloadGrid").classList.toggle("hidden",!currentUser);
 $("#guestDownload").classList.toggle("hidden",!!currentUser);
 if(currentUser) $("#heroAccount").textContent=currentUser.username;
 else $("#heroAccount").textContent=t("account");
 $("#authTitle").textContent=t(authMode==="login"?"loginTitle":"registerTitle");
 $("#authSubmit").textContent=t(authMode==="login"?"submitLogin":"submitRegister");
 $("#email").classList.toggle("hidden",authMode==="login");
 $("#email").required=authMode!=="login";
 $("#password").autocomplete=authMode==="login"?"current-password":"new-password";
 $("#switchAuth").textContent=t(authMode==="login"?"switchRegister":"switchLogin");
}
async function refreshUser(){try{const data=await api("/api/me");currentUser=data.authenticated?data.user:null}catch{currentUser=null}render()}
function openAuth(mode){authMode=mode;$("#auth").classList.remove("hidden");render();setTimeout(()=>$("#username").focus(),50)}
function closeAuth(){$("#auth").classList.add("hidden");$("#authNotice").classList.add("hidden");$("#authNotice").textContent=""}
function showNotice(message){$("#authNotice").textContent=message;$("#authNotice").classList.remove("hidden")}
document.addEventListener("DOMContentLoaded",async()=>{
 const c=$("#snow"),x=c.getContext("2d");let w,h,flakes=[];
 function rs(){w=c.width=innerWidth;h=c.height=innerHeight}rs();addEventListener("resize",rs);
 for(let i=0;i<75;i++)flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.2+.6,v:Math.random()*.48+.16,d:(Math.random()-.5)*.22});
 (function snow(){x.clearRect(0,0,w,h);for(const f of flakes){x.globalAlpha=.12+f.r/10;x.fillStyle="#fff";x.beginPath();x.arc(f.x,f.y,f.r,0,Math.PI*2);x.fill();f.y+=f.v;f.x+=f.d;if(f.y>h+5){f.y=-5;f.x=Math.random()*w}}requestAnimationFrame(snow)})();
 $("#lang").onchange=e=>{lang=e.target.value;localStorage.setItem("pawbis_lang",lang);render()};
 $("#openAuth").onclick=()=>openAuth("login");
 $("#openRegister").onclick=()=>openAuth("register");
 $("#downloadLogin").onclick=()=>openAuth("login");
 $("#downloadRegister").onclick=()=>openAuth("register");
 $("#heroAccount").onclick=()=>currentUser?$("#downloads").scrollIntoView():openAuth("login");
 $("#accountBtn").onclick=()=>$("#downloads").scrollIntoView();
 $("#closeModal").onclick=closeAuth;
 $("#switchAuth").onclick=()=>openAuth(authMode==="login"?"register":"login");
 $("#auth").addEventListener("click",e=>{if(e.target.id==="auth")closeAuth()});
 $("#authForm").onsubmit=async e=>{
   e.preventDefault();
   const body={username:$("#username").value.trim(),password:$("#password").value};
   if(authMode==="register")body.email=$("#email").value.trim();
   try{
     await api(authMode==="login"?"/api/login":"/api/register",{method:"POST",body:JSON.stringify(body)});
     if(authMode==="register"){showNotice(t("accountCreated"));authMode="login";render();return}
     await refreshUser();closeAuth();$("#downloads").scrollIntoView({behavior:"smooth"});
   }catch(err){showNotice(err.message)}
 };
 document.querySelectorAll(".downloadbtn").forEach(button=>button.onclick=async()=>{
   if(!currentUser){openAuth("login");return}
   button.disabled=true;
   try{window.location.href="/api/download?product="+encodeURIComponent(button.dataset.product)}
   catch{alert(t("downloadError"))}
   setTimeout(()=>button.disabled=false,2500);
 });
 $("#adminBtn").onclick=()=>$("#admin").classList.toggle("hidden");
 $("#signOutAdmin").onclick=async()=>{await api("/api/logout",{method:"POST"});currentUser=null;$("#admin").classList.add("hidden");render()};
 document.querySelectorAll("[data-scroll]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior:"smooth"}));
 await refreshUser();
});