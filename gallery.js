const galleryTiles=[...document.querySelectorAll('.gallery-tile')];
const galleryDialog=document.querySelector('.gallery-dialog');
const galleryImage=document.querySelector('#gallery-large');
const galleryCaption=document.querySelector('#gallery-caption');
let galleryIndex=0;
function showGalleryPhoto(index){
 galleryIndex=(index+galleryTiles.length)%galleryTiles.length;
 const tile=galleryTiles[galleryIndex];
 galleryImage.src=tile.querySelector('img').src;
 galleryImage.alt=tile.dataset.title;
 galleryCaption.textContent=tile.dataset.title;
 document.querySelector('#gallery-count').textContent=String(galleryIndex+1).padStart(2,'0')+' / '+String(galleryTiles.length).padStart(2,'0');
}
galleryTiles.forEach((tile,index)=>tile.addEventListener('click',()=>{showGalleryPhoto(index);galleryDialog.showModal()}));
document.querySelector('.gallery-close').addEventListener('click',()=>galleryDialog.close());
document.querySelector('.gallery-prev').addEventListener('click',()=>showGalleryPhoto(galleryIndex-1));
document.querySelector('.gallery-next').addEventListener('click',()=>showGalleryPhoto(galleryIndex+1));
galleryDialog.addEventListener('click',e=>{if(e.target===galleryDialog)galleryDialog.close()});
galleryDialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showGalleryPhoto(galleryIndex+(e.key==='ArrowRight'?1:-1))}
});
