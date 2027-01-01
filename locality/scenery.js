'use strict';
// Each photo is specific to a single Census place. Other places get a locator using the atlas projection.
const viewBook=new Map();
const zoneOf=state=>['HI','AK'].includes(state)?state:'mainland';
function prepLocators(){
 const shapes=Object.entries(GEO.paths).map(([abbr,path])=>{
   const a=path.match(/-?[\d.]+/g).map(Number),xx=a.filter((_,i)=>i%2===0),yy=a.filter((_,i)=>i%2===1);
   return {abbr,path,west:Math.min(...xx),east:Math.max(...xx),north:Math.min(...yy),south:Math.max(...yy)}
 });
 document.body.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none"><defs>${shapes.map(s=>`<path id="edge-${s.abbr}" d="${s.path}" fill-rule="evenodd" vector-effect="non-scaling-stroke"/>`).join('')}</defs></svg>`);
 for(let p of places){
  const [x,y]=GEO.points[p.fips],z=zoneOf(p.state);
  const others=places.filter(t=>p!==t&&zoneOf(t.state)===z).map(t=>{const [tx,ty]=GEO.points[t.fips];return {t,dx:tx-x,dy:ty-y,d:Math.hypot(tx-x,ty-y)}}).sort((a,b)=>a.d-b.d);
  const k=z==='AK'?5:z==='HI'?7:Math.max(2.05,Math.min(16,129/(others[4]?.d||55)));
  const edges=shapes.filter(s=>zoneOf(s.abbr)===z&&s.east>x-360/k&&s.west<x+360/k&&s.north<y+150/k&&s.south>y-150/k);
  viewBook.set(p,{x,y,k,edges,others})
 }
}
function localView(p){
 const {x,y,k,edges,others}=viewBook.get(p);
 const states=edges.map(({abbr})=>`<use href="#edge-${abbr}" fill="${abbr===p.state?'#fbf6df':'#f2f0e6'}" stroke="#a2aea7" stroke-width=".9"/>`).join('');
 let avoid=[[285,86,355,177],[498,0,640,106],[0,205,242,260]],marks=[];
 for(let {t,dx,dy} of others){
  let tx=320+dx*k,ty=130+dy*k;
  if(tx<14||tx>626||ty<12||ty>250||Math.abs(dx*k)<34&&Math.abs(dy*k)<37||marks.length>=11)continue;
  let w=wordWidth(t.name,18)+9;
  for(let dir of [1,-1]){
   let L=dir===1?tx-6:tx-w-10,R=dir===1?tx+w+10:tx+6,T=ty-17,B=ty+17;
   if(L<7||R>633||avoid.some(([a,b,c,d])=>L<c&&R>a&&T<d&&B>b))continue;
   avoid.push([L-7,T-7,R+7,B+7]);
   marks.push(`<g class="nearby" transform="translate(${tx},${ty})"><circle r="3.4" fill="#45645e"/><text x="${dir*10}" y="5.5" text-anchor="${dir===1?'start':'end'}">${esc(t.name)}</text></g>`);break
  }
 }
 return `<svg role="img" aria-label="${esc(label(p))} and surrounding area" viewBox="0 0 640 260" preserveAspectRatio="xMidYMid slice" class="regionPrint">
 <g transform="translate(320 130) scale(${k}) translate(${-x} ${-y})">${states}</g>
 <path stroke="#395a5924" stroke-width=".9" d="M0 65H640M0 130H640M0 195H640M80 0V260M160 0V260M240 0V260M320 0V260M400 0V260M480 0V260M560 0V260"/>
 ${marks.join('')}
 <g transform="translate(320 130)"><circle r="28" fill="#c648221a" stroke="#b4422259" stroke-width="1.2"/><circle r="15" fill="#fff" stroke="#c24620" stroke-width="2"/><circle r="9" fill="#c24620"/></g></svg>`
}
// A locator can be cropped to several aspect ratios. Keep its labels inside the crop.
function fitLocator(svg){
 if(!svg.isConnected)return;
 const box=svg.getBoundingClientRect(),pin=svg.parentElement,exclusions=[pin.querySelector('.gridnote'),pin.parentElement.querySelector('.photoSave,.quiet')].filter(Boolean).map(b=>b.getBoundingClientRect());
 const inside=r=>r.width&&r.left>box.left+7&&r.top>box.top+6&&r.right<box.right-7&&r.bottom<box.bottom-6&&!exclusions.some(q=>r.left<q.right+5&&r.right>q.left-5&&r.top<q.bottom+4&&r.bottom>q.top-4);
 const labels=[...svg.querySelectorAll('.nearby text')].map(t=>[t,inside(t.getBoundingClientRect())]);
 labels.forEach(([t,fits])=>{t.style.visibility=fits?'visible':'hidden'})
}
const locatorObserver=typeof ResizeObserver!=='undefined'?new ResizeObserver(items=>items.forEach(i=>fitLocator(i.target))):null;
if(locatorObserver){
 const track=(node,show)=>{
  if(node.nodeType!==1)return;
  for(const svg of node.matches('.regionPrint')?[node]:node.querySelectorAll('.regionPrint')){
   if(show)locatorObserver.observe(svg);else locatorObserver.unobserve(svg)
  }
 };
 const watch=new MutationObserver(records=>{
  for(const r of records){
   if(r.target instanceof SVGElement)continue;
   r.removedNodes.forEach(n=>track(n,false));r.addedNodes.forEach(n=>track(n,true))
  }
 });
 watch.observe(document.querySelector('main'),{childList:true,subtree:true})
}
function artwork(p){
 const item=PHOTOS[p.fips],city=esc(label(p));
 if(item) return `<button type="button" class="realview" data-photo="${p.fips}" title="See full photo and credit" aria-label="View photo of ${city} and photographer credit"><img draggable="false" src="${item.file}" style="object-position:${item.pos}" alt="${esc(item.alt)}"><span class="expandPic" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="1.8"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg></span></button>`;
 return `<button type="button" class="realview pinpoint" data-center="${p.fips}" title="Find ${city} on the atlas" aria-label="Zoom to ${city} on the atlas">${localView(p)}<span class="gridnote">${esc(p.full.split(', ').at(-1))}</span></button>`
}
function creditBlock(item){
 const ext=(url,title)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`;
 return `${ext(item.url,item.title)} by ${esc(item.author)} · ${ext(item.licenseUrl,item.license)}`
}
function photoDetails(id){
 const p=get(id),item=PHOTOS[id];if(!item)return;
 dialog(label(p),`<img class="fullphoto" alt="${esc(item.alt)}" src="${item.file}"><div class="prose photocredit"><p>${creditBlock(item)}</p><p>Via Wikimedia Commons. ${esc(item.changes)}. The preview crops the photo to fit. The original license applies.</p></div>`,true);
 modal.classList.add('photoDialog')
}
function locateFromPicture(p){
 if(p!==town)rentOverride=null;town=p;
 A.mode='map';A.region='All regions';A.text='';A.filter='all';A.shown=12;
 let [x,y]=GEO.points[town.fips];camera={x,y,k:Math.min(24,Math.max(3.3,viewBook.get(p).k*1.6))};clampCam();
 if(page==='atlas'){render();$('#maprow').scrollIntoView({block:'nearest'})}else go('#atlas')
}
function photoSources(){
 return `<h3>Photographs</h3><p>Select any photograph for the full view and credit. The previews use resized crops from Wikimedia Commons. Each photo keeps its original license.</p>
 <div class="photoList">${Object.keys(PHOTOS).sort((a,b)=>label(get(a)).localeCompare(label(get(b)))).map(id=>`<p><b>${label(get(id))}</b> ${creditBlock(PHOTOS[id])}</p>`).join('')}</div>`
}

