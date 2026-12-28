const root=document.documentElement;
const overlay=document.querySelector('.intro-overlay');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let fallback;
function finishIntro(){
 clearTimeout(fallback);
 root.classList.remove('intro-enabled');
 root.classList.add('intro-finished');
}
function playIntro(){
 if(motion.matches)return;
 root.classList.remove('intro-finished');
 root.classList.remove('intro-enabled');
 void overlay.offsetWidth;
 root.classList.add('intro-enabled');
 clearTimeout(fallback);
 fallback=setTimeout(finishIntro,2600);
}
if(root.classList.contains('intro-enabled')) fallback=setTimeout(finishIntro,2600);
else finishIntro();
overlay.addEventListener('animationend',e=>{if(e.target===overlay&&e.animationName==='intro-curtain')finishIntro()});
overlay.querySelector('.intro-skip').addEventListener('click',finishIntro);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('intro-enabled'))finishIntro()});
window.addEventListener('pageshow',e=>{if(e.persisted)playIntro()});
motion.addEventListener('change',e=>{if(e.matches)finishIntro()});
