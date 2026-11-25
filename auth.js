// Firebase email/password sign-in over the REST API, shared by admin.html and support.html.
// No Firebase SDK and no import lines: config.js must be a plain script that sets window.MINOX_CFG.
(()=>{
const CFG=window.MINOX_CFG||{};
const DB=String(CFG.db||'').replace(/\/$/,'');
const KEY=String(CFG.apiKey||'');
const STORE='mx-auth';
let mem=null;   // used only when the browser blocks storage

const read=()=>{try{return JSON.parse(localStorage.getItem(STORE))}catch(e){return mem}};
const write=s=>{mem=s;try{s?localStorage.setItem(STORE,JSON.stringify(s)):localStorage.removeItem(STORE)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const configured=()=>!!(window.MINOX_CFG&&/^https:\/\//.test(DB)&&KEY);
function problem(){
  if(!window.MINOX_CFG)return 'config.js did not load, or it does not set window.MINOX_CFG. It must be a plain script (no import lines, no Firebase SDK snippet), for example: window.MINOX_CFG={db:"https://…",apiKey:"…"}';
  if(!KEY)return 'apiKey is empty in config.js. Paste your Firebase Web API key.';
  return 'db is empty or wrong in config.js. Paste your Realtime Database URL, starting with https://';
}

function friendly(m){
  m=String(m||'');
  if(/INVALID_LOGIN_CREDENTIALS|EMAIL_NOT_FOUND|INVALID_PASSWORD/.test(m))return 'Wrong email or password.';
  if(/USER_DISABLED/.test(m))return 'This account is disabled in Firebase.';
  if(/TOO_MANY_ATTEMPTS/.test(m))return 'Too many attempts. Wait a few minutes and try again.';
  if(/OPERATION_NOT_ALLOWED|PASSWORD_LOGIN_DISABLED/.test(m))return 'Email/password sign-in is not enabled in Firebase Authentication.';
  if(/INVALID_EMAIL|MISSING_EMAIL/.test(m))return 'Enter a valid email address.';
  if(/MISSING_PASSWORD/.test(m))return 'Enter your password.';
  if(/API key not valid|API_KEY_INVALID|REFERRER_BLOCKED|referer|SERVICE_BLOCKED|blocked/i.test(m))return 'The Firebase API key is wrong or restricted. Check apiKey in config.js and the key restrictions in Google Cloud.';
  return 'Sign-in failed: '+m;
}

async function post(url,body,form){
  const r=await fetch(url,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json'},body:form?new URLSearchParams(body).toString():JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));
  return {ok:r.ok,status:r.status,j};
}

async function token(){
  const s=read(); if(!s)return '';
  if(s.exp-Date.now()>60000)return s.idToken;
  try{
    const res=await post('https://securetoken.googleapis.com/v1/token?key='+encodeURIComponent(KEY),{grant_type:'refresh_token',refresh_token:s.refreshToken},true);
    if(!res.ok){write(null);return ''}                                   // refresh token rejected: signed out
    write({email:s.email,idToken:res.j.id_token,refreshToken:res.j.refresh_token||s.refreshToken,exp:Date.now()+(+res.j.expires_in||3600)*1000});
    return res.j.id_token;
  }catch(e){return s.idToken}                                            // offline: keep the session
}

// Admin authorization is decided by the database rules, not by this page:
// only the owner's account is allowed to read the whole "orders" list.
async function isAdmin(){
  const t=await token(); if(!t)return false;
  let r;
  try{r=await fetch(DB+'/orders.json?shallow=true&auth='+encodeURIComponent(t))}
  catch(e){throw new Error('Could not reach the database. Check db in config.js and your connection.')}
  if(r.ok)return true;
  if(r.status===401||r.status===403)return false;
  throw new Error('The database answered '+r.status+'. Check that db in config.js is your Realtime Database URL.');
}

async function signIn(email,password){
  if(!configured())throw new Error(problem());
  let res;
  try{res=await post('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(KEY),{email,password,returnSecureToken:true})}
  catch(e){throw new Error('Could not reach Firebase. Check your internet connection.')}
  if(!res.ok){const er=res.j.error||{};throw new Error(friendly((er.message||'')+' '+(er.details||[]).map(d=>d.reason).join(' ')))}
  write({email:res.j.email,idToken:res.j.idToken,refreshToken:res.j.refreshToken,exp:Date.now()+(+res.j.expiresIn||3600)*1000});
  let ok=false;
  try{ok=await isAdmin()}catch(e){write(null);throw e}
  if(!ok){write(null);throw new Error('This account is not allowed to manage the store. The database rules only accept the owner email.')}
}

const signOut=()=>write(null);

async function restore(){
  if(!configured()||!read())return false;
  try{const ok=await isAdmin();if(!ok)write(null);return ok}catch(e){return false}
}

// Database call with the signed-in token. Retries once with a fresh token if the first one was refused.
async function call(path,q,init){
  const go=async()=>fetch(`${DB}/${path}.json?auth=${encodeURIComponent(await token())}${q||''}`,init);
  let r=await go();
  if(r.status===401){const s=read();if(s){s.exp=0;write(s);r=await go()}}
  return r;
}

// Draws the sign-in form into a container and calls onReady() once an admin is signed in.
function gate(opts){
  const box=document.querySelector(opts.el);
  if(!configured()){box.innerHTML='<div class="box"><b>Setup needed</b><div class="err">'+esc(problem())+'</div></div>';return}
  box.innerHTML='<p class="err" id="mxChk">Checking your session…</p>'+
    '<form class="box" id="mxForm" hidden><label>Email<input class="input" id="mxEm" type="email" autocomplete="username" required></label>'+
    '<label>Password<input class="input" id="mxPw" type="password" autocomplete="current-password" required></label>'+
    '<button class="btn solid" type="submit" id="mxGo">Sign in</button><div class="err" id="mxErr" role="alert"></div></form>';
  const f=box.querySelector('#mxForm'), chk=box.querySelector('#mxChk'), go=box.querySelector('#mxGo'), err=box.querySelector('#mxErr');
  const done=()=>{box.hidden=true;opts.onReady&&opts.onReady()};
  restore().then(ok=>{if(ok)return done();chk.hidden=true;f.hidden=false});
  f.addEventListener('submit',async e=>{
    e.preventDefault(); err.textContent=''; go.disabled=true; go.textContent='Signing in…';
    try{await signIn(box.querySelector('#mxEm').value.trim(),box.querySelector('#mxPw').value);box.querySelector('#mxPw').value='';done()}
    catch(x){err.textContent=x.message;go.disabled=false;go.textContent='Sign in'}
  });
}

window.MinoxAuth={configured,problem,signIn,signOut,restore,token,call,gate,email:()=>(read()||{}).email||''};
})();
