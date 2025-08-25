
const qs = (s,root=document)=>root.querySelector(s);
const qsa = (s,root=document)=>[...root.querySelectorAll(s)];

const mobileMenu = qs('#mobileMenu');
qs('#burger')?.addEventListener('click', ()=> mobileMenu.classList.add('open'));
qs('#closeMenu')?.addEventListener('click', ()=> mobileMenu.classList.remove('open'));
mobileMenu?.addEventListener('click', (e)=>{ if(e.target === mobileMenu) mobileMenu.classList.remove('open') });

// smooth scroll for internal links
qsa('a[href^="#"]').forEach(a=>a.addEventListener('click', e=>{
  const id = a.getAttribute('href');
  if(id.length > 1){
    const el = qs(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); mobileMenu?.classList.remove('open'); }
  }
}));

// simple form handler
qsa('form.needs-js').forEach(form=>{
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    alert('Заявка отправлена! (демо)\n' + JSON.stringify(data, null, 2));
    form.reset();
  });
});
