'use strict'
const $=s=>document.querySelector(s)
const film=$('.screen video'),clip=$('.mask video'), choices=[...document.querySelectorAll('.choices button')]
const cover=$('.cover'), seek=$('.transport input')
film.controls=false
cover.hidden=false
async function screen(at){
 clip.pause()
 cover.hidden=true
 film.controls=true
 if(at)film.currentTime=at
 try{await film.play()}catch(e){
   if(e.name!=='AbortError')$('#notice').textContent='Press play in the player or use Download film.'
 }
}
$('#watch').onclick=()=>screen(0)
$('#revisit').onclick=()=>{ $('#film').scrollIntoView();screen(34) }
film.onended=()=>{film.controls=false;cover.hidden=false}
film.onplay=()=>{clip.pause(); $('#notice').textContent=''}
choices.forEach((b,i)=>b.onclick=()=>{
 choices.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
 clip.classList.toggle('b',i===1)
 clip.setAttribute('aria-label',b.textContent)
})
function update(){
 $('output').textContent=clip.currentTime.toFixed(1)+' / 12s'
 seek.value=clip.currentTime
 $('#toggle').textContent=clip.ended?'Replay':clip.paused?'Play':'Pause'
}
function playStudy(){
 film.pause()
 clip.play().catch(e=>{if(e.name!=='AbortError')$('#problem').textContent='Unable to play the study.'})
}
$('#toggle').onclick=$('.mask').onclick=()=>clip.paused?playStudy():clip.pause()
$('#again').onclick=()=>{clip.currentTime=0;playStudy()}
clip.onplay=clip.onpause=clip.ontimeupdate=clip.onended=update
seek.oninput=()=>{clip.currentTime=+seek.value;update()}
const dialog=$('dialog')
document.querySelectorAll('figure button').forEach(btn=>btn.onclick=()=>{
 film.pause();clip.pause()
 const image=btn.querySelector('img')
 $('dialog img').src=image.src
 $('dialog img').alt=image.alt
 dialog.showModal()
})
dialog.onclick=()=>dialog.close()
