import {createClient} from '../assets/supabase.js';
import {CONFIG} from './config.js';
import {withProcessing} from './processing.js';
export const auth=createClient(CONFIG.url,CONFIG.publishableKey,{db:{schema:CONFIG.schema},auth:{storage:sessionStorage,storageKey:'oficinas-olguin-auth',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
export const db=auth.schema(CONFIG.schema);
export const rpc=(name,args)=>withProcessing(async()=>{const {data,error}=await db.rpc(name,args);if(error)throw error;return data;});
export const all=(table,query=q=>q)=>withProcessing(async()=>{const rows=[];for(let start=0;;start+=1000){const {data,error}=await query(db.from(table).select('*')).range(start,start+999);if(error)throw error;rows.push(...data);if(data.length<1000)return rows;}});
export const load=()=>withProcessing(async()=>{const [floors,spaces,employees,reservations,blocks,users]=await Promise.all([all('pisos',q=>q.order('nombre')),all('espacios',q=>q.order('codigo').order('id')),all('empleados',q=>q.order('apellidos_nombres').order('id')),all('reservas',q=>q.order('creado_en',{ascending:false}).order('id')),all('bloqueos',q=>q.order('creado_en',{ascending:false}).order('id')),all('usuarios_modulo',q=>q.order('usuario_id'))]);return {floors,spaces,employees,reservations,blocks,users};});
