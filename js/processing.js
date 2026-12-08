let pending=0,dialog=null,previousBusy=null;
export function beginProcessing(){
 let finished=false;
 if(pending++===0){
  previousBusy=document.body.getAttribute('aria-busy');
  document.body.setAttribute('aria-busy','true');
  dialog=document.createElement('dialog');dialog.className='processing-modal';
  dialog.setAttribute('aria-label','Procesando');
  dialog.innerHTML='<div role="status" aria-live="polite"><span class="processing-spinner" aria-hidden="true"></span><strong>Procesando...</strong><p>Espera un momento, por favor.</p></div>';
  dialog.addEventListener('cancel',event=>event.preventDefault());
  document.body.append(dialog);dialog.showModal();
 }
 return ()=>{if(finished)return;finished=true;if(--pending===0){dialog.close();dialog.remove();dialog=null;if(previousBusy===null)document.body.removeAttribute('aria-busy');else document.body.setAttribute('aria-busy',previousBusy);}};
}
export async function withProcessing(operation){const finish=beginProcessing();try{return await operation();}finally{finish();}}
