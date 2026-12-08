export const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const dateLabel=v=>v?String(v).slice(0,10).split('-').reverse().join('/'):'—';
export function plusDays(v,n){const d=new Date(`${v}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
export const overlaps=(a,b,c,d)=>a<=d&&b>=c;
export const occupies=(a,date)=>a.activo&&a.fecha_inicio<=date&&a.fecha_fin>=date;
export function status(a,date=today()){if(!a.activo||a.estado==='CANCELADA')return 'Cancelada';if(a.fecha_fin<date)return 'Finalizada';if(a.fecha_inicio>date)return 'Programada';return 'Vigente';}
export function insideRect(x,y,r){return x>=Math.min(r.x1,r.x2)&&x<=Math.max(r.x1,r.x2)&&y>=Math.min(r.y1,r.y2)&&y<=Math.max(r.y1,r.y2);}
export function periodError(start,end,now=today()){if(!start||!end)return 'Completa las dos fechas.';if(!validDate(start)||!validDate(end))return 'Ingresa fechas válidas en formato dd/mm/aaaa.';if(start<now)return 'La fecha de inicio no puede ser anterior a hoy.';if(end<start)return 'La fecha de fin debe ser igual o posterior al inicio.';return '';}
export const validColor=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#007788';
export function calendarCells(month){const [y,m]=month.split('-').map(Number);const first=new Date(Date.UTC(y,m-1,1));const offset=(first.getUTCDay()+6)%7;const count=new Date(Date.UTC(y,m,0)).getUTCDate();return [...Array(offset).fill(null),...Array.from({length:count},(_,i)=>`${month}-${String(i+1).padStart(2,'0')}`)];}

export function textColor(hex){const c=validColor(hex).slice(1);const [r,g,b]=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#1f2937':'#ffffff';}
export function validDate(v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T12:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;}

// Orden del detalle: sitios, oficinas privadas, salas de reuniones.
export function compareSpaceCodes(a,b){
 const rank=code=>/^\d+$/.test(code)?0:code.startsWith('OF-')?1:code.startsWith('SR-')?2:3;
 return rank(a)-rank(b)||a.localeCompare(b,'es',{numeric:true,sensitivity:'base'});
}
export const employeeLabel=e=>e?`${e.vendor} - ${e.apellidos_nombres}`:'Empleado no encontrado';
export const normalize=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function searchEmployees(rows,query){const q=normalize(query);return rows.filter(e=>e.activo&&normalize(employeeLabel(e)).includes(q)).sort((a,b)=>a.apellidos_nombres.localeCompare(b.apellidos_nombres,'es'));}
export function reservationConflict(rows,spaces,space,employee,start,end,exclude=null){return rows.find(r=>r.id!==exclude&&r.activo&&overlaps(start,end,r.fecha_inicio,r.fecha_fin)&&(r.espacio_id===space.id||(r.empleado_id===employee&&(r.tipo_espacio||spaces.find(s=>s.id===r.espacio_id)?.tipo)===space.tipo)));}
export function spaceState(s,day,reservations,blocks){if(blocks.some(b=>b.activo&&b.espacio_id===s.id))return 'blocked';return reservations.some(r=>r.espacio_id===s.id&&occupies(r,day))?'assigned':'free';}
export const matchesState=(state,filter)=>!filter||state===filter;
export const shortCode=code=>/^COM-\d+-\d+$/.test(code)?code.split('-').at(-1):code;
export function parseDate(value){const v=value.trim();if(/^\d{2}\/\d{2}\/\d{4}$/.test(v)){const [d,m,y]=v.split('/');return `${y}-${m}-${d}`;}return /^\d{4}-\d{2}-\d{2}$/.test(v)?v:'';}
export function safeImage(v){return typeof v==='string'&&(/^(assets\/)[a-zA-Z0-9_./-]+$/.test(v)||/^https:\/\//i.test(v))?v:'';}
