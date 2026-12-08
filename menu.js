(function(){
 const button=document.querySelector('.menu-toggle'), menu=document.querySelector('#site-menu');
 function close(){menu.hidden=true;button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Abrir menú')}
 button.addEventListener('click',()=>{if(menu.hidden){menu.hidden=false;button.setAttribute('aria-expanded','true');button.setAttribute('aria-label','Cerrar menú')}else close()});
 menu.addEventListener('click',e=>{if(e.target.closest('button,a'))close()});
 document.addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!button.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){close();button.focus()}});
})();
