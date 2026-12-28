const b=document.querySelector('.menu'),n=document.querySelector('nav');
const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
addEventListener('keydown',e=>e.key==='Escape'&&set(false));
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
const f=document.querySelector('#contact');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
  location.href=`mailto:hello@example.com?subject=${encodeURIComponent('Enquiry from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\n'+d.get('email'))}`};
