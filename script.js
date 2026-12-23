const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const menu=$('#mobileMenu'),scrim=$('#scrim'),menuOpen=$('#menuOpen');
function setMenu(open){menu.classList.toggle('open',open);scrim.classList.toggle('show',open);menu.setAttribute('aria-hidden',String(!open));menuOpen.setAttribute('aria-expanded',String(open));document.body.classList.toggle('no-scroll',open)}
menuOpen.addEventListener('click',()=>setMenu(true));$('#menuClose').addEventListener('click',()=>setMenu(false));scrim.addEventListener('click',()=>setMenu(false));
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
const modal=$('#interestModal');
function openInterest(){modal.classList.add('show');modal.setAttribute('aria-hidden','false');document.body.classList.add('no-scroll');setTimeout(()=>$('#contactInput').focus(),120)}
function closeInterest(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true');document.body.classList.remove('no-scroll')}
$$('[data-open-interest]').forEach(b=>b.addEventListener('click',openInterest));$('#modalClose').addEventListener('click',closeInterest);
modal.addEventListener('click',e=>{if(e.target===modal)closeInterest()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeInterest()}});
$$('.faq-question').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');const open=!item.classList.contains('open');item.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));btn.querySelector('span').textContent=open?'−':'+'}));
let selectedFlavour='';
const toast=$('#toast');let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
$$('.select-flavour').forEach(btn=>btn.addEventListener('click',()=>{selectedFlavour=btn.dataset.flavour;$('#selectionName').textContent=selectedFlavour;$$('.flavour-card').forEach(c=>c.classList.remove('chosen'));btn.closest('.flavour-card').classList.add('chosen');showToast('Выбран вкус: '+selectedFlavour)}));
$('#interestForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#contactInput').value.trim();if(value.length<4)return;$('#formMessage').textContent='Спасибо за интерес к CHILLER. Это демонстрационная форма: контакт не сохранён и не отправлен.';$('#contactInput').value='';showToast('Спасибо за интерес к CHILLER');});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));
