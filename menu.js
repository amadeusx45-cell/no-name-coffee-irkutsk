const groups = {
 "Кофе": [
 ["Американо","S 190 · M 240 · L 340"],["Капучино","S 220 · M 280 · L 360"],["Латте","M 270 · L 350"],["Флэт уайт","270"],["Эспрессо","190"],["Доппио","230"],["Кемекс","290"],["Эспрессо-тоник","M 310 · L 390"],["Бамбл с апельсином","M 340 · L 440"],["Бамбл с вишней","M 320 · L 410"]
 ],
 "Раф": [["Классический","M 350 · L 440"],...["Лаванда","Цитрус","Оливковый","Орех","Банан-карамель","Халва","Сырный","Малина-кокос"].map(n=>[n,"M 370 · L 470"])],
 "Завтраки": [["Овсяная каша","160","200 г"],["Рисовая каша","160","200 г"],["Пшённая каша","160","200 г"],["Скрэмбл","290","240 г · с тостом, вялеными томатами и итальянскими травами"],["Глазунья","270","190 г · с тостом, вялеными томатами и итальянскими травами"],["Домашние сырники","390","250 г · с ягодным соусом"],["Яблочный панкейк","390","190 г"],["Круассан с лососем и яйцом пашот","590","150 г"]],
 "Авторское": [["Домашние сырники","390","250 г · с ягодным соусом Rote Grutze"],["Драники из цукини с лососем","550","200 г · с йогуртово-сметанным соусом"],["Овсяные блинчики","490","180 г · с йогуртово-сметанным соусом"],["Яблочный панкейк","390","190 г"],["Круассан с лососем и яйцом пашот","590","150 г"],["Пюре из батата с нежной курочкой","470","230 г"]],
 "Вафли": [["С креветками и апельсином","530","230 г · под манговым соусом"],["С салатом цезарь и курицей","430","200 г"],["С малосолёной сёмгой и авокадо","550","210 г"],["Со сливочным сыром и жареным яйцом","450","200 г"],["С шоколадно-ореховой пастой и бананом","390","175 г"]],
 "Горячее": [["Паста карбонара","470","250 г · фузилли, сливочно-сырный соус, бекон"],["Паста с курицей и грибами","470","280 г · фузилли, шампиньоны, пармезан"],["Паста с креветками","530","250 г · сливочно-сырный соус, пармезан"],["Рис с морепродуктами","470","215 г · с яйцом и устричным соусом"],["Вок с курицей и овощами","430","250 г · удон, соус терияки"],["Гречневая лапша","430","250 г · с курицей и овощами"]],
 "Салаты и супы": [["Зелёный салат с креветками, огурцом и авокадо","490","150 г · устрично-лаймовая заправка"],["Цезарь с лососем","490","170 г"],["Цезарь с курицей","430","170 г"],["Цезарь с креветками","510","170 г"],["Крем-суп грибной","450","300 г"],["Крем-суп сырный","450","300 г"],["Борщ с курицей","450","250 г"]],
 "Другие напитки": [["Какао","S 220 · M 270 · L 360"],["Горячий шоколад","350 · 430"],["Матча","S 220 · M 290 · L 360"],["Банановая ходзича","390"],["Тропическая матча","350","300 мл"],["Матча-манго","360","300 мл"],["Латте синнабон","360","300 мл"],["Латте дубайский","410","300 мл"],["Шоколад мятный какао","340","300 мл"],["Тоффи латте","370","300 мл"],...["Ванильный","Клубника-банан","Пина колада","Орех-шоколад"].map(n=>["Милкшейк · "+n,"370","300 мл"]),...["Цитрусовый","Ягодный","Мохито","Мандарин-малина"].map(n=>["Лимонад · "+n,"300 мл 270 · 400 мл 340"])],
 "Чай": [...["Ассам","Эрл Грей","Горный чабрец","Сенча","Молочный улун","Травяной","Габа медовая","Пуэр","Гречишный","Лапсанг сушёнг","Масала","Ройбуш","Женьшень улун","Вязаный"].map(n=>[n,"300 мл 100 · 600 мл 200"]),...["Облепиха-имбирь","Яблочный штрудель","Ягодный","Вишня-миндаль","Манго-маракуйя"].map(n=>[n,"300 мл 170 · 600 мл 340","Авторский чай"])],
 "Добавки": [["Альтернативное молоко","80"],["Безлактозное молоко","50"],["Сироп","35"],...["Манго","Кешью","Шоколад","Банан","Клюква сушёная","Ягодный соус","Масло сливочное","На альтернативном молоке"].map(n=>[n+" к каше","75"]),["Слабосолёный лосось","250"],["Бекон","130"],["Охотничья колбаска из говядины","190"],["Нежная курочка","130"],["Креветки","260"],["Шампиньоны жареные","80"],["Овощной салат","90"],["Сыр пармезан","80"],["Дополнительное яйцо","60"],["Томатный соус","50"]]
};
const featured = [
 ["Авторский раф","Вкусы на выбор","от 350 ₽","raf","Раф"],
 ["Домашние сырники","С ягодным соусом","390 ₽","cheesecakes","Авторское"],
 ["Круассан с лососем","С яйцом пашот","590 ₽","croissant","Завтраки"],
 ["Глазунья","С тостом и вялеными томатами","270 ₽","eggs","Завтраки"],
 ["Паста карбонара","С беконом и сливочно-сырным соусом","470 ₽","pasta","Горячее"],
 ["Вафля с лососем","С малосолёной сёмгой и авокадо","550 ₽","waffles","Вафли"]
];

const filters=document.querySelector('#filters'), content=document.querySelector('#menu-content');
const categories=["Популярное",...Object.keys(groups)];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function formatPrice(p){return p.split(" · ").map(s=>s+" ₽").join(" · ")}
function render(category){
 filters.querySelectorAll('button').forEach(b=>{const active=b.textContent===category;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 if(category==="Популярное"){
  content.innerHTML='<div class="cards">'+featured.map(([name,desc,price,img])=>'<article class="card"><div class="card-img"><img src="assets/'+img+'.jpg" alt="'+name+'" loading="lazy" width="320" height="200"></div><div class="card-body"><div><h3>'+name+'</h3><p>'+desc+'</p></div><span class="price">'+price+'</span></div></article>').join('')+'</div>';
 }else{
  content.innerHTML='<section class="menu-group"><h3>'+category+'</h3><div class="item-grid">'+groups[category].map(([name,price,desc])=>'<div class="item"><span>'+name+(desc?'<small>'+desc+'</small>':'')+'</span><b>'+formatPrice(price)+'</b></div>').join('')+'</div></section>';
 }
 if(!reduced.matches && content.animate) content.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
}
categories.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c;b.addEventListener('click',()=>render(c));filters.appendChild(b)});
render("Популярное");

const slides=[...document.querySelectorAll('.slide-image')];
const dots=[...document.querySelectorAll('.slide-progress button')];
const titles=slides.map(slide=>slide.dataset.title);
const showcase=document.querySelector('.showcase');
let active=0, timer=0, hovered=false, focused=false;
function selectSlide(index){
 active=(index+slides.length)%slides.length;
 slides.forEach((s,i)=>{s.classList.toggle('current',i===active);s.setAttribute('aria-hidden',String(i!==active))});
 dots.forEach((d,i)=>{d.classList.toggle('selected',i===active);d.setAttribute('aria-pressed',String(i===active))});
 document.querySelector('#slide-title').textContent=titles[active];
 document.querySelector('#slide-count').textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
}
function schedule(){
 clearInterval(timer);
 if(!reduced.matches&&!document.hidden&&!hovered&&!focused) timer=setInterval(()=>selectSlide(active+1),8500);
}
document.querySelector('#prev-slide').addEventListener('click',()=>{selectSlide(active-1);schedule()});
document.querySelector('#next-slide').addEventListener('click',()=>{selectSlide(active+1);schedule()});
dots.forEach((d,i)=>d.addEventListener('click',()=>{selectSlide(i);schedule()}));
showcase.addEventListener('mouseenter',()=>{hovered=true;schedule()});
showcase.addEventListener('mouseleave',()=>{hovered=false;schedule()});
showcase.addEventListener('focusin',()=>{focused=true;schedule()});
showcase.addEventListener('focusout',e=>{if(!showcase.contains(e.relatedTarget)){focused=false;schedule()}});
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',schedule);
selectSlide(0);schedule();

const toggle=document.querySelector('.mobile-toggle'),nav=document.querySelector('#navigation');
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть навигацию')}
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Закрыть навигацию':'Открыть навигацию')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
if('IntersectionObserver' in window&&!reduced.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}
 }),{threshold:.08,rootMargin:'0px 0px -24px 0px'});
 const sections=document.querySelectorAll('.story-copy,.section-heading,.reasons h2,.reason-grid article,.address,.contact');
 sections.forEach((el,index)=>{
  if(el.getBoundingClientRect().top<window.innerHeight*.94)return;
  el.classList.add('scroll-enter');
  el.style.setProperty('--enter-direction',index%2===0?'-36px':'36px');
  observer.observe(el);
 });
 reduced.addEventListener('change',e=>{
  if(e.matches){observer.disconnect();document.querySelectorAll('.scroll-enter').forEach(el=>el.classList.remove('scroll-enter'))}
 });
}
const header=document.querySelector('.site-header');
let scrollPending=false;
function updateHeader(){header.classList.toggle('scrolled',window.scrollY>40);scrollPending=false}
window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(updateHeader)}},{passive:true});
updateHeader();

