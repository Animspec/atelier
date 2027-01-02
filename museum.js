'use strict'
const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const works = [
  {title:'Light Years Apart', emphasis:'Apart', src:'light-years-apart', image:'crossing', seconds:48,
    alt:'A point of light suspended between two profiles made of blue and amber stars.',
    description:'A star field gathers into two faces. A light crosses between them as the cello rises. The faces unwind into a ring and scatter back into the night.',
    notes:'Each of the 119,625 stars in this study has a place in the HYG catalogue. The stars of the northern sky form one profile, those of the southern sky the other. Both faces share a single mesh. The light that passes between them belongs to neither sky.'},
  {title:'The Moon Keeps Time', emphasis:'Time',src:'the-moon-keeps-time', image:'tide', seconds:24,
    alt:'A luminous disc over ridges of dark blue water drawn in fine gold lines.',
    description:'An engraved sea rises and falls beneath a changing disc. Its measured tide spans one day in San Francisco Bay. Soft instrumental music accompanies the moving print.',
    notes:'On June 5, 2023, a gauge at San Francisco recorded the water level every six minutes. In this print each second takes us through an hour of that day. The disc is an imagined clock. The water follows the measurements.'},
  {title:'The Smallest Storm', emphasis:'Storm', src:'the-smallest-storm', image:'folding', seconds:32,
    sculpture:'storm/index.html',
    alt:'Jade and ember strands form a luminous ring around a tangle of fine red threads.',
    description:'Two glowing rings approach and fold into one another. A low sustained note gives way to bell tones as the view turns and moves inside the strands.',
    notes:'Jade and ember tell you where each particle began. At 18.5 seconds the view down the axis turns two rings into one. Open the sculpture and turn that moment sideways. How much of the collision can you still see?'},
  {title:'The Second Waking',emphasis:'Waking',src:'the-second-waking',image:'departure',seconds:60,
    room:'second-waking/index.html',
    alt:'A paper crane traces a golden arc beside a huge eye in a sky of stars.',
    description:'An eclipse recedes into an iris. A crane drifts through one morning, takes flight in the next and disappears into the light. An ambient instrumental score rises from silence.',
    notes:'The artist imagined the passage from dreaming to waking. In one study the crane takes the sunrise for granted. In the other, it startles. Both gestures found a place in the finished film.'}
]
const plates = [
  [0,'profiles','Recognition','Two nearly formed profiles look across a black interval.'],
  [0,'crossing','The crossing',works[0].alt],
  [0,'iris','Afterimage','Loops of blue and amber starlight turn around a dark centre.'],
  [1,'high','Midnight',works[1].alt],
  [1,'low','Low water','A pale morning sky opens above the lowest tide.'],
  [1,'evening','Afternoon','A red disc hangs over the bay at four in the afternoon.'],
  [2,'approach','Approach','Two rippling rings of blue-green and red light drift toward one another.'],
  [2,'folding','Folding',works[2].alt],
  [2,'filaments','Filaments','A close view of delicate red threads between arcs of blue and green particles.'],
  [3,'umbra','Umbra','Sunlight traces the rim of a dark disc over violet waves.'],
  [3,'adrift','Adrift','A folded paper crane floats on water in the first morning light.'],
  [3,'departure','Departure',works[3].alt]
]
const icon = (name,cls='') => '<svg aria-hidden="true" class="'+cls+'"><use href="#'+name+'"/></svg>'
let featured=0
function feature(step){
  featured=(featured+step+works.length)%works.length
  const w=works[featured]
  $('.back').src='media/'+w.image+'.jpg'
  $('.back').alt=w.alt
  $('.hero').classList.toggle('sea',featured===1)
  $('.hero').classList.toggle('storm',!!w.sculpture)
  $('.explore').hidden=!w.sculpture
  $('h1').innerHTML=w.title.replace(w.emphasis,'<i>'+w.emphasis+'</i>')
  $('.runtime').textContent=w.seconds===60?'01:00':'00:'+w.seconds
  $('#count').textContent='0'+(featured+1)
}
$('#prev').onclick=()=>feature(-1)
$('#next').onclick=()=>feature(1)
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('.menu').getAttribute('aria-expanded')==='false')
$('nav').onclick=()=>$('.menu').setAttribute('aria-expanded','false')
const modal=$('dialog'), display=$('#display'), under=$('#under')
let plateIndex=null, filtered=plates
function viewer(kind,title){
  pauseStudies()
  for(const v of all('#display video')) v.pause()
  plateIndex=null
  $('#viewer-title').textContent=title
  $('#kind').textContent=kind
  display.replaceChildren()
  under.replaceChildren()
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  $('#dismiss').focus({preventScroll:true})
}
$('#dismiss').onclick=()=>modal.close()
modal.onclose=()=>{display.replaceChildren();plateIndex=null}
function exhibitionLink(w){
  if(w.room)return '<a class="outline" href="'+w.room+'">Enter exhibition '+icon('arrow','up')+'</a>'
  return w.sculpture ? '<a class="outline" href="'+w.sculpture+'">Explore sculpture '+icon('arrow','up')+'</a>' : ''
}
function watch(i){
  const w=works[i]
  viewer('Screening room   /   0'+(i+1),w.title)
  const v=document.createElement('video')
  v.src='media/'+w.src+'.mp4'
  v.poster='media/'+w.image+'.jpg'
  v.setAttribute('aria-label',w.title)
  v.controls=v.playsInline=v.loop=true
  display.append(v)
  under.innerHTML='<p>'+w.description+'</p>'+exhibitionLink(w)+'<a class="link" href="'+v.src+'">Open MP4 '+icon('arrow','up')+'</a>'
  v.play().catch(()=>{ /* Native controls remain available for manual playback. */ })
}
function notes(i){
  const w=works[i]
  viewer('Exhibition notes   /   0'+(i+1),w.title)
  display.innerHTML='<div class="label"><img src="media/'+w.image+'.jpg" alt="'+w.alt+'"><div><p>'+w.notes+'</p><p>Moving image with sound · '+w.seconds+' seconds</p><button class="primary">'+icon('play')+'Watch film</button></div></div>'
  $('.label button').onclick=()=>watch(i)
  under.innerHTML=exhibitionLink(w)+'<a class="link" href="credits.html">Sources and credits '+icon('arrow','up')+'</a>'
}
$('#watch').onclick=()=>watch(featured)
$('#details').onclick=()=>notes(featured)
all('[data-watch]').forEach(b=>b.onclick=()=>watch(+b.dataset.watch))
all('[data-notes]').forEach(b=>b.onclick=()=>notes(+b.dataset.notes))
function inspect(index){
  index=(index+filtered.length)%filtered.length
  const [id,image,title,alt]=filtered[index]
  viewer('Still   /   '+String(index+1).padStart(2,'0')+' of '+String(filtered.length).padStart(2,'0'),title)
  plateIndex=index
  display.innerHTML='<img alt="'+alt+'" src="media/'+image+'.jpg">'
  under.innerHTML='<button class="link">'+works[id].title+' '+icon('play')+'</button><a class="link" target="_blank" rel="noopener" href="media/'+image+'.jpg">Full size '+icon('arrow','up')+'</a><div><button class="round" aria-label="Previous still">'+icon('arrow','left')+'</button><button class="round" aria-label="Next still">'+icon('arrow')+'</button></div>'
  under.querySelector('button').onclick=()=>watch(id)
  all('#under .round').forEach((b,i)=>b.onclick=()=>inspect(index+(i?1:-1)))
}
function filter(button){
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button))
  filtered=plates.filter(p=>button.dataset.filter==='all'||p[0]===+button.dataset.filter)
  $('.prints').innerHTML=filtered.map(([id,image,title,alt])=>'<figure><button class="art" aria-label="View '+title+'"><img loading="lazy" src="media/'+image+'.jpg" alt="'+alt+'"><span class="round">'+icon('expand')+'</span></button><figcaption>'+title+'<span>'+works[id].title+'</span></figcaption></figure>').join('')
  all('.prints button').forEach((b,i)=>b.onclick=()=>inspect(i))
}
all('[data-filter]').forEach(b=>b.onclick=()=>filter(b))
filter($('[data-filter]'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')$('.menu').setAttribute('aria-expanded','false')
  if(plateIndex!==null && ['ArrowRight','ArrowLeft'].includes(e.key))inspect(plateIndex+(e.key==='ArrowLeft'?-1:1))
})
// Run both cuts against a single audible clock. A switch never restarts the score.
const [a,b]=all('.comparison video'), seek=$('.controls input')
function prepare(){
  if(a.hasAttribute('src'))return
  b.muted=true
  a.preload=b.preload='auto'
  a.src='media/a.mp4'
  b.src='media/b.mp4'
}
function pauseStudies(){
  for (const v of [a,b])v.pause()
  if(a.readyState && b.readyState)b.currentTime=a.currentTime
  $('#toggle').textContent='Play'
}
function timeLabel(){
  seek.value=a.currentTime
  $('output').textContent='00:'+String(Math.floor(a.currentTime)).padStart(2,'0')
  if(!b.seeking && b.readyState && Math.abs(b.currentTime-a.currentTime)>.065)b.currentTime=a.currentTime
}
a.ontimeupdate=timeLabel
a.onended=()=>{pauseStudies();a.currentTime=b.currentTime=0}
$('#toggle').onclick=async()=>{
  if(!a.paused)return pauseStudies()
  prepare()
  try{
    $('#toggle').textContent='Pause'
    await Promise.all([a.play(),b.play()])
  }catch(e){if(e.name!=='AbortError'){pauseStudies();$('.failure').hidden=false}}
}
function seekStudies(time){
  prepare()
  b.currentTime=a.currentTime=time
}
seek.oninput=()=>seekStudies(+seek.value)
$('#show-recipe').onclick=()=>{$('#recipe').open=true}
$('#moment').onclick=()=>{
  pauseStudies()
  seekStudies(5.5)
  $('#studio').scrollIntoView({block:'start'})
}
$('#sound').onclick=()=>{a.muted=!a.muted;$('#sound').textContent=a.muted?'Unmute':'Mute'}
all('[data-study]').forEach((button,index)=>button.onclick=()=>{
  all('[data-study]').forEach(el=>el.setAttribute('aria-pressed',el===button))
  if(a.readyState && b.readyState && Math.abs(b.currentTime-a.currentTime)>.015)b.currentTime=a.currentTime
  a.hidden=index===1
  b.hidden=index===0
})
const promptField=$('#prompt'), copy=$('#copy'), copyStatus=$('#copy-status')
const ideas=all('.seeds button')
const drafts=ideas.map(button=>button.dataset.idea ?? promptField.defaultValue)
const fullPrompt=$('#full-prompt')
let currentIdea=0
function promptChanged(){
  drafts[currentIdea]=promptField.value
  copy.disabled=!promptField.value.trim()
  copyStatus.textContent=''
  fullPrompt.value=`Use the animspec-atelier skill as my studio assistant.

${promptField.value.trim()}

After I answer, show me two silent 12-second studies labeled A and B. Keep everything else the same. Let me look before you explain. Ask where my attention went and let me choose either, both or a third direction.

Skill — ${$('#skill-source').href}
If Atelier is missing, help me install it for my assistant using the instructions at ${$('#install-skill').href}`
}
ideas.forEach((button,index)=>button.onclick=()=>{
  currentIdea=index
  $('#dream-example').hidden=button.textContent!=='Imagination'
  ideas.forEach(el=>el.setAttribute('aria-pressed',el===button))
  promptField.value=drafts[index]
  promptChanged()
})
promptField.oninput=promptChanged
promptChanged()
copy.onclick=async()=>{
  const value=fullPrompt.value
  try{
    await navigator.clipboard.writeText(value)
    if(fullPrompt.value===value)copyStatus.textContent='Copied. Paste it into your assistant.'
  }catch{
    $('#copy-preview').open=true
    fullPrompt.focus()
    fullPrompt.select()
    copyStatus.textContent='Full prompt selected. Use Copy on your device, then paste it into your assistant.'
  }
}
