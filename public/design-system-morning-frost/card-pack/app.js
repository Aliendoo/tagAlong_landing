const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const places=[
  ['Budapest','Hungary','City escape','budapest.webp'],
  ['Rome','Italy','Culture & wandering','rome.webp'],
  ['Seoul','South Korea','City discovery','seoul.webp'],
  ['Osaka','Japan','Food & exploring','daikanyama.webp'],
  ['Shanghai','China','City lights','shanghai.jpg']
];
let index=0,busy=false,history=[],drag=null,dx=0,packModel=null;
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='still';
function syncMotion(){
  let still=false;
  try{still=window.parent!==window&&window.parent.document.body.dataset.frostMotion==='still'}catch{}
  document.body.dataset.motion=still?'still':'moving';
  $('#pack-stage').dataset.motion=still?'still':'moving';
}
syncMotion();
try{if(window.parent!==window)new MutationObserver(syncMotion).observe(window.parent.document.body,{attributes:true,attributeFilter:['data-frost-motion']})}catch{}
const card=$('#card'),pack=$('#pack-screen'),voteScreen=$('#vote-screen');
import('./pack-3d.js').then(async ({createPack})=>{packModel=await createPack($('#pack-stage'));}).catch(()=>{
  $('#pack-stage').setAttribute('aria-label','Blue foil discovery pack');
});
function render(){
  const p=places[index];
  $('#destination-photo').src='assets/'+p[3]; $('#destination-photo').alt=p[0];
  $('#destination').textContent=p[0]; $('#country').textContent=p[1];
  $('#category').textContent=p[2]; $('#counter').textContent=(index+1)+' / '+places.length;
  $('#serial').textContent=String(index+1).padStart(2,'0');
  card.setAttribute('aria-label',p[0]+', '+p[1]); card.style.transform=''; $('.stamp')?.remove();
  $$('.progress-track span').forEach((el,i)=>el.classList.toggle('current',i<=index));
  $('#undo').disabled=!history.length;
}
async function openPack(skip=false){
  if(busy)return; busy=true; $('#done').hidden=true; history=[]; index=0; render();
  $('#open-pack').disabled=true; $('#skip-pack').disabled=true;
  if(!skip&&!reduce()){
    packModel?.open(); pack.classList.add('opening');
    await new Promise(r=>setTimeout(r,800));
  }
  pack.hidden=true; pack.classList.remove('opening'); voteScreen.inert=false;
  $('#open-pack').disabled=false; $('#skip-pack').disabled=false; busy=false;
  $('#feedback').textContent='Budapest, Hungary. Choose Pass, Maybe, or Keep.';
  $('#restart').focus({preventScroll:true});
}
function showPack(){
  if(busy)return; pack.hidden=false; voteScreen.inert=true; $('#done').hidden=true;
  packModel?.reset(); $('#open-pack').focus({preventScroll:true});
}
$('#open-pack').onclick=()=>openPack(); $('#skip-pack').onclick=()=>openPack(true);
$('#replay').onclick=showPack; $('#restart').onclick=showPack;
$('#again').onclick=()=>{pack.hidden=false;packModel?.reset();openPack(true)};
const art={pass:'no',maybe:'maybe',keep:'yes'};
function stamp(v,opacity=1){
  let img=$('.stamp'); if(!img){img=document.createElement('img');img.className='stamp';img.alt='';card.append(img)}
  img.src='assets/vote-'+art[v]+'.png';img.style.opacity=opacity;
}
async function vote(v){
  if(busy||!pack.hidden||index>=places.length)return;
  busy=true; drag=null; stamp(v);
  const x=v==='pass'?-460:v==='keep'?460:0,y=v==='maybe'?-520:50,r=v==='pass'?-23:v==='keep'?23:5;
  const votedPlace=places[index][0];
  const animation=card.animate([{transform:card.style.transform||'none',opacity:1},{offset:.7,opacity:1},{transform:`translate(${x}px,${y}px) rotate(${r}deg)`,opacity:0}],{duration:reduce()?80:380,easing:'cubic-bezier(.3,.05,.65,1)',fill:'forwards'});
  await animation.finished; history.push(v); index++; animation.cancel();
  if(index===places.length){
    $('#summary').textContent=history.filter(x=>x==='keep').length+' kept · '+history.filter(x=>x==='maybe').length+' maybe · '+history.filter(x=>x==='pass').length+' passed';
    $('#done').hidden=false; voteScreen.inert=true; $('#again').focus({preventScroll:true});
  }else{
    render();
    card.animate([{transform:'translateY(7px) scale(.97)'},{transform:'translateY(-2px) scale(1.005)',offset:.75},{transform:'none'}],{duration:reduce()?0:280,easing:'ease-out'});
  }
  $('#feedback').textContent=votedPlace+' '+({pass:'passed',keep:'kept',maybe:'saved for later'})[v]+'. '+(index<places.length?'Next: '+places[index][0]: 'Pack complete.');
  busy=false;
}
$$('[data-vote]').forEach(b=>b.onclick=()=>vote(b.dataset.vote));
$('#undo').onclick=()=>{if(busy||!history.length)return;history.pop();index--;render();$('#feedback').textContent='Last choice undone. '+places[index][0];};
card.onpointerdown=e=>{if(busy||!pack.hidden||e.button!==0)return;drag={x:e.clientX,id:e.pointerId};dx=0;card.setPointerCapture(e.pointerId)};
card.onpointermove=e=>{if(!drag)return;dx=e.clientX-drag.x;card.style.transform=`translateX(${dx}px) rotate(${reduce()?0:dx/18}deg)`;stamp(dx<0?'pass':'keep',Math.min(Math.abs(dx)/90,1))};
function release(cancel){
  if(!drag)return;drag=null;
  if(!cancel&&Math.abs(dx)>85)vote(dx<0?'pass':'keep');
  else{const from=card.style.transform;card.style.transform='';$('.stamp')?.remove();card.animate([{transform:from},{transform:'none'}],{duration:reduce()?0:220,easing:'cubic-bezier(.2,.9,.3,1.2)'})}
}
card.onpointerup=()=>release(false);card.onpointercancel=()=>release(true);
$$('[data-finish]').forEach(b=>b.onclick=()=>{
  $$('[data-finish]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $('#phone').className='phone finish-'+b.dataset.finish;
  if(!pack.hidden)openPack(true);
});
render();

// Keep the embedded welcome fitted at every viewport without nested scrolling.
new ResizeObserver(()=>{
  window.parent.postMessage({type:'tagalong-pack-height',height:Math.ceil(document.querySelector('.workspace').getBoundingClientRect().height)+8},location.origin);
}).observe(document.querySelector('.workspace'));
