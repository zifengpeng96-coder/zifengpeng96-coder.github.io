const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
function closeMenu(){menuButton?.setAttribute('aria-expanded','false');nav?.classList.remove('is-open')}
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('resize',()=>{if(innerWidth>760)closeMenu()});
const dialog=document.querySelector('#image-dialog');
let lastImageButton;
document.querySelectorAll('[data-full]').forEach(button=>button.addEventListener('click',()=>{
 const img=dialog.querySelector('.dialog-image img');lastImageButton=button;
 img.src=button.dataset.full;img.alt=button.dataset.caption;
 document.querySelector('#dialog-caption').textContent=button.dataset.caption;
 dialog.showModal();dialog.querySelector('.dialog-close').focus();
}));
dialog?.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog?.addEventListener('close',()=>lastImageButton?.focus({preventScroll:true}));
