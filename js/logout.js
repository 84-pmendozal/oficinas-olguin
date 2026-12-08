let pending=null;
export function confirmLogout(){
 if(pending)return pending;
 pending=new Promise(resolve=>{
  const dialog=document.createElement('dialog');dialog.className='logout-confirm';
  dialog.setAttribute('aria-labelledby','logout-title');dialog.setAttribute('aria-describedby','logout-message');
  dialog.innerHTML='<h2 id="logout-title">Cerrar sesión</h2><p id="logout-message">¿Estás seguro que deseas cerrar sesión?</p><div><button type="button" data-cancel autofocus>Cancelar</button><button type="button" class="primary" data-confirm>Sí, cerrar sesión</button></div>';
  let done=false;
  function finish(confirmed){if(done)return;done=true;dialog.close();dialog.remove();pending=null;resolve(confirmed);}
  dialog.querySelector('[data-cancel]').addEventListener('click',()=>finish(false));
  dialog.querySelector('[data-confirm]').addEventListener('click',()=>finish(true));
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish(false);});
  document.body.append(dialog);dialog.showModal();
 });
 return pending;
}
