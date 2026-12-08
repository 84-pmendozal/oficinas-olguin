const KEY='oficinas-olguin-last-activity';
export const IDLE_MS=10*60*1000;
export function idleState(last,now){const elapsed=now-last;return !Number.isFinite(last)||last<=0||elapsed>=IDLE_MS?'expired':elapsed>=8*60*1000?'warning':'active';}
export function markSessionActivity(){sessionStorage.setItem(KEY,String(Date.now()));}
export function watchSession(auth){
 let closing=false,notice=null;
 const last=()=>Number(sessionStorage.getItem(KEY));
 const removeNotice=()=>{notice?.remove();notice=null;};
 function expire(){if(closing)return;closing=true;removeNotice();auth.auth.stopAutoRefresh();sessionStorage.removeItem('oficinas-olguin-auth');sessionStorage.removeItem(KEY);void auth.auth.signOut({scope:'local'}).catch(()=>{});location.replace('index.html?expired=1');}
 function check(){const state=idleState(last(),Date.now());if(state==='expired'){expire();return false;}if(state==='warning'&&!notice){notice=document.createElement('section');notice.className='session-warning';notice.setAttribute('role','alert');notice.innerHTML='<strong>Tu sesión está por vencer</strong><p>Se cerrará al completar 10 minutos de inactividad. Guarda tus cambios o continúa la sesión.</p><button type="button">Continuar sesión</button>';notice.querySelector('button').addEventListener('click',()=>{if(check()){markSessionActivity();removeNotice();}});document.body.append(notice);}return true;}
 function activity(event){if(!event.isTrusted||!check())return;markSessionActivity();removeNotice();}
 // Una sesión anterior a esta versión inicia su periodo al actualizar la aplicación.
 if(!sessionStorage.getItem(KEY))markSessionActivity();
 if(!check())return false;
 for(const name of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(name,activity,{capture:true,passive:true});
 document.addEventListener('visibilitychange',check);window.addEventListener('focus',check);window.addEventListener('pageshow',check);setInterval(check,1000);return true;
}
