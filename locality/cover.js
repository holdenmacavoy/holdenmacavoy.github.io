'use strict';
// The two rents and annual pay change travel with the user into Compare.
// Personal figures stay in memory. Only an explicit share creates a URL for them.
let focusCosts=false, trip, period=1, breakdownSort='featured', moreCities=6, moveFilter='';
function setMoveFromLink(ids) {
 if(!trip) trip=[findCity('Marshfield'),findCity('Boston')];
 const a=get(ids[0]),b=get(ids[1]);
 if(!a||!b||a===b)return;
 trip=[a,b];
 if(ids.length===6&&/^-?\d{1,7}$/.test(ids[2])&&ids.slice(3,5).every(x=>/^(?:m|\d{1,6})$/.test(x))&&['1','12'].includes(ids[5])){
   payChange=Number(ids[2]); salary=Math.max(salary,-payChange); period=Number(ids[5]);
   trip.forEach((p,i)=>{if(ids[i+3]==='m')delete moveRent[p.fips];else moveRent[p.fips]=Number(ids[i+3])});
 }
}
const hasRent=p=>Object.hasOwn(moveRent,p.fips);
function changeCity(i,p){
 if(!p||trip[1-i]===p)return;
 trip[i]=p;
 showTrip();
}
function removeShareFragment(){
 if(location.hash.startsWith('#move/')){try{history.replaceState(null,'','#move')}catch{}}
}
function showTrip(){
 removeShareFragment();render();window.scrollTo(0,0)
}
function routePhoto(p,i){
 const photo=PHOTOS[p.fips],state=p.full.split(', ').at(-1);
 return `<div class="landscape ${photo?'':'lineart'}" data-site="${p.fips}">
  ${artwork(p)}<div class="citycaption">
   <span>${i?'To':'From'} <span class="mobileState"> / ${p.state}</span><span class="geoState"> &nbsp; / &nbsp; ${esc(state)}</span></span>
   <button data-trip="${i?'target':'origin'}" aria-label="Change ${i?'destination':'origin'} from ${esc(label(p))}" class="${p.name.length>14?'wordy':''}">${esc(p.name)}${icon('down',24)}</button>
  </div></div>`
}
function rentNote(p,i){
 return `<div><button data-trip="rent" data-side="${i}" aria-label="Edit monthly rent in ${esc(label(p))}"><span class="rentBasis">${hasRent(p)?'Your rent':'Median rent'}</span><strong>${money(customRent(p))}<small> / mo</small></strong>${icon('edit',14)}</button></div>`
}
function moveView(){
 let [a,b]=trip;
 return `<div id="cover">
 <div class="diptych">${trip.map(routePhoto).join('')}<button data-trip="flip" aria-label="Reverse the move" title="Reverse the move">${icon('swap',25)}</button></div>
 <div class="rents">${trip.map(rentNote).join('')}</div>
 <section class="feature inkPage">
 <div class="lede">
  <h1 id="question"></h1>
  <div class="raiseTrack"><input type="range" id="offerRange" aria-label="Change in annual pay" min="-10000" max="40000" step="250" value="${payChange}"><div class="ticks" aria-hidden="true"></div></div>
  <p id="headlineNote" aria-live="polite"></p>
 </div>
 <figure class="ribbon">
  <div class="figuretitle"><span>Pay after rent, before tax</span><div>${[[1,'Year'],[12,'Month']].map(([v,n])=>`<button data-trip="period" data-value="${v}" aria-pressed="${period===v}">${n}</button>`).join('')}</div></div>
  <div id="flow"></div>
  <figcaption id="flowNote"></figcaption>
 </figure>
 </section>
 <div class="captionRow inkPage"><div><button class="inkAction" data-trip="detail">Factor in moving costs ${icon('next',18)}</button>
 <button class="smallAction" data-trip="permalink">${linkSymbol()} Share this move</button><button class="smallAction" data-trip="reset">${icon('reset',15)} Reset</button></div>
 <div class="vintageNote"><button data-action="sources">${hasRent(a)||hasRent(b)?'Your edits and sources':'2020–24 Census rents'} ${icon('info',15)}</button></div></div>
 <section class="alternatives inkPage" aria-label="Try other destinations">
 <div class="elseTitle"><div><h2>Same offer, different city</h2><p id="elseSub"></p></div>
 <div class="elseTools"><label>${icon('search',18)}<input type="search" placeholder="Find a destination" aria-label="Filter destinations" value="${esc(moveFilter)}" id="findAway"></label>
 <select aria-label="Order by" id="byGain">${[['featured','Selected cities'],['close','Closest to even'],['best','Most left over'],['low','Least left over'],['alpha','A to Z']].map(([k,v])=>`<option value="${k}" ${k===breakdownSort?'selected':''}>${v}</option>`).join('')}</select></div></div>
 <div class="elseTable"><div class="elseHead"><span>Destination</span><span>Monthly rent</span><span>Change after rent, per month</span></div>
 <div id="destinations"></div></div>
 <div class="moreOptions"><button class="smallAction" data-trip="more">Show more ${icon('down',15)}</button><button class="smallAction" data-trip="export">${icon('export',15)} Download CSV</button></div>
 <div class="asideNote"><p>Each row compares the same change in pay with a different rent. Select a city to make it your destination.</p><a href="#atlas">See the rent atlas ${icon('next',17)}</a></div>
 </section></div>`
}
function linkSymbol(){return '<svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" aria-hidden="true"><path d="m14 4 1-1a5 5 0 0 1 7 7l-5 5a5 5 0 0 1-7 0M10 20l-1 1a5 5 0 0 1-7-7l5-5a5 5 0 0 1 7 0"/></svg>'}
function mountCover(){
 if(compare[0]!==trip[0]||compare[destIndex]!==trip[1]){compare=trip.slice();destIndex=1}
 $('#compare').href=compareUrl(compare);
 $('#offerRange').oninput=e=>{payChange=Number(e.target.value);removeShareFragment();redrawOffer(true)};
 $('#findAway').oninput=e=>{moveFilter=e.target.value;moreCities=6;destinationRows()};
 $('#byGain').onchange=e=>{breakdownSort=e.target.value;moreCities=6;destinationRows()};
 redrawOffer()
}
function signedCash(x){return Math.abs(x)<.5?(x===0?'$0':sign(x)+'<$1'):sign(x)+money(Math.abs(x))}
function absCash(x){return Math.abs(x)<.5&&x!==0?'less than $1':money(Math.abs(x))}
function redrawOffer(sliding=false){
 const [a,b]=trip, current=customRent(a), next=customRent(b),rent=12*(next-current),net=payChange-rent;
 const amount=`<button data-trip="pay" title="Edit the annual change in pay" aria-label="Edit annual change in pay, ${signedCash(payChange)}">${money(Math.abs(payChange))}${icon('edit',17)}</button>`;
 $('#question').innerHTML=payChange>0?`Where does a<br>${amount} raise go?`:payChange===0?`What if my pay<br> changes by ${amount}?`:`Can I take a<br>${amount} pay cut?`;
 $('#question').classList.toggle('bigNumber',Math.abs(payChange)>=100000);
 const el=$('#offerRange');
 if(!sliding){
   el.min=Math.max(-salary,Math.min(-10000,payChange)); el.max=Math.max(30000,payChange);
   el.step=(payChange%250||(+el.min)%250)?1:250;
   $('.ticks').innerHTML=[+el.min,0,Number(el.max)].map(v=>`<span style="left:${100*(v-el.min)/(el.max-el.min)}%">${v===0?'$0':(v<0?'−':'+')+money(Math.abs(v))}</span>`).join('');
   $('.ticks').classList.toggle('uneven',Math.min(-el.min,+el.max)/(el.max-el.min)<.15)
 }
 settleRange(el,payChange);
 el.setAttribute('aria-valuetext',signedCash(payChange)+' a year');
 const place=esc(a.name===b.name?label(b):b.name);
 $('#headlineNote').innerHTML=(rent?`In ${place}, you’d pay <strong>${money(Math.abs(next-current))} ${rent>0?'more':'less'}</strong> a month in rent. `:'Rent stays the same. ')+(net===0?'You’d break even before taxes.':`You’d have <strong class="${net<0?'minus':'plus'}">${absCash(net/12)} ${net>0?'more':'less'}</strong> each month before taxes.`);
 paintFlow(payChange,rent);
 destinationRows()
}
function paintFlow(pay,rent){
 const net=pay-rent, fmt=n=>absCash(n/period);
 const costs=[],income=[];
 if(pay>0)income.push(['Raise',pay,'wage']);if(pay<0)costs.push(['Pay cut',-pay,'burn']);
 if(rent>0)costs.push(['Extra rent',rent,'burn']);if(rent<0)income.push(['Rent savings',-rent,'wage']);
 if(net>0)costs.push(['Left over',net,'keep']);if(net<0)income.push(['Shortfall',-net,'burn']);
 let total=income.reduce((s,v)=>s+v[1],0);
 let note=pay>0&&rent>0?(net===0?'The rent increase takes the entire raise.':net>0?`${+(100*rent/pay).toFixed(1)}% of the raise goes to rent.`:`The raise falls ${absCash(net)} short each year.`):rent===0?'There’s no change in rent.':rent>0?`It takes ${money(rent)} more a year to cover the higher rent.`:`Rent falls by ${money(-rent)} a year.`;
 $('#flowNote').innerHTML=`<span>${note}</span><button class="smallAction" data-trip="formula">Show math</button>`;
 if(!total){$('#flow').innerHTML='<div class="zeroFlow">No change in pay or rent.</div>';return}
 // One side is always a single sum. Proportionally route every dollar to the other side.
 const entries=income.length>1?income:costs;
 let start=0,slats='',words='';
 function word(side,row,y){
  const scale=fmt(row[1]).length;
  return `<div class="streamLabel ${side} ${row[2]} ${scale>7?'longCash':''}" style="top:${y/3}%"><span>${row[0]}</span><strong>${fmt(row[1])}</strong></div>`
 }
 const mono=entries.length===1;
 if(income.length===1)words+=word('lhs',income[0],150);
 if(costs.length===1)words+=word('rhs',costs[0],150);
 entries.forEach(([name,value,ink],j)=>{
   const f=value/total,span=154*f;
   let u=73+154*start,v=mono?73:(j===0?24:276-span),left=income.length>1?v:u,right=income.length>1?u:v;
   let id=ink==='burn'?'burn':'keep';
   if(!mono)words+=word(income.length>1?'lhs':'rhs',entries[j],Math.max(44,Math.min(256,v+span/2)));
   const lines=Math.max(1,Math.round(54*f)), w=Math.min(2,Math.max(.7,span/lines*.68));
   let strokes='';
   for(let k=0;k<lines;k++){
    const off=span*(k+.5)/lines,L=left+off,R=right+off;
    strokes+=`M2 ${L.toFixed(2)}C155 ${L.toFixed(2)} 205 ${R.toFixed(2)} 358 ${R.toFixed(2)}`;
   }
   slats+=`<g class="strand ${id}"><path d="${strokes}" stroke-width="${w}"/><path d="M2 ${left}v${Math.max(1,span)}M358 ${right}v${Math.max(1,span)}" stroke-width="4"/></g>`;
   start+=f
 });
 $('#flow').innerHTML=`<svg viewBox="0 0 360 300" preserveAspectRatio="none" role="presentation" fill="none">${slats}</svg>${words}`
}
function otherPlaces(){
 const featured=['Boston','San Diego','Chicago','New York','Austin','San Francisco','Seattle','Los Angeles','Norwell','Marshfield'];
 const [a,b]=trip,q=norm(moveFilter);
 const rank=p=>p===b?-1:featured.includes(p.name)?featured.indexOf(p.name):100;
 const list=places.filter(p=>p!==a&&(!q||norm(label(p)).includes(q)||norm(p.full).includes(q)));
 const value=p=>payChange-(customRent(p)-customRent(a))*12;
 return list.map(p=>({p,amount:value(p)})).sort((u,v)=>{
  const d=breakdownSort==='featured'?rank(u.p)-rank(v.p)||v.p.pop2025-u.p.pop2025:breakdownSort==='best'?v.amount-u.amount:breakdownSort==='low'?u.amount-v.amount:breakdownSort==='close'?Math.abs(u.amount)-Math.abs(v.amount):0;
  return d||label(u.p).localeCompare(label(v.p))
 })
}
function destinationRows(){
 const [a,b]=trip,list=otherPlaces(),rows=list.slice(0,moreCities),scope=Math.max(1,...rows.map(e=>Math.abs(e.amount)));
 $('#elseSub').textContent=`Moving from ${label(a)} with ${payChange===0?'the same pay':`a ${money(Math.abs(payChange))} ${payChange>0?'raise':'pay cut'}`}.`;
 $('#destinations').innerHTML=rows.map(({p,amount})=>{
  const w=49*Math.abs(amount)/scope;
  return `<button class="elseRow ${p===b?'current':''}" data-trip="use" data-id="${p.fips}"><span>${esc(label(p))} ${icon('upright',14)}</span><span>${hasRent(p)?'<small>Edited</small> ':''}${money(customRent(p))}</span><span class="delta ${amount<0?'minus':'plus'}"><i><b style="width:${w}%;left:${amount<0?50-w:50}%"></b></i>${signedCash(amount/12)}</span></button>`
 }).join('')||'<p class="noaway">No matches. Try a city name or state.</p>';
 $('[data-trip=more]').hidden=moreCities>=list.length;
 $('[data-trip=export]').disabled=!list.length
}
function editTrip(which,index){
 let pay=which==='pay',p=trip[index],original=pay?payChange:customRent(p);
 dialog(pay?'Change in yearly pay':'Rent in '+esc(label(p)),`<form id="moneyform"><p class="caption">${pay?'Enter the difference before taxes. Use a negative number for a pay cut.':'Enter your monthly share, including utilities. The Census median is '+money(p.rent)+'.'}</p><label class="amount"><span>$</span><input aria-label="Dollar amount" type="number" min="${pay?-salary:0}" max="${pay?9999999:999999}" required id="newval" value="${original}"></label><button type="submit" class="btn primary">Apply</button>${pay?'':`<button type="button" id="useMedian" class="link">Use median rent</button>`}</form>`);
 $('#newval').focus();$('#newval').select();
 if(!pay)$('#useMedian').onclick=()=>{delete moveRent[p.fips];modal.close();removeShareFragment();render()};
 $('#moneyform').onsubmit=e=>{e.preventDefault();let n=Number($('#newval').value);if(pay)payChange=n;else moveRent[p.fips]=n;modal.close();removeShareFragment();render()}
}
function shareMove(){
 const url=(location.protocol==='file:'?'https://holdenmacavoy.com/locality/':location.origin+location.pathname)+'#move/'+[...trip.map(p=>p.fips),payChange,...trip.map(p=>hasRent(p)?customRent(p):'m'),period].join('/');
 dialog('Share this move',`<div class="prose"><p>The link includes both places, the change in pay and any rents you entered. Your starting salary and saved places stay private.</p><label class="shareURL">Comparison link<input type="text" readonly id="moveLink" value="${esc(url)}"></label><button class="btn primary" id="copyMove">Copy link</button></div>`);
 $('#copyMove').onclick=async()=>{const text=$('#moveLink');text.select();let copied=false;try{await navigator.clipboard.writeText(text.value);copied=true}catch{try{copied=document.execCommand('copy')}catch{}}
 $('#copyMove').textContent=copied?'Copied':'Select and copy above'}
}
function coverAction(d){
 const [a,b]=trip;
 switch(d.trip){
  case 'origin':case 'target':search(d.trip);break;
  case 'flip':trip.reverse();showTrip();break;
  case 'pay':case 'rent':editTrip(d.trip,+d.side);break;
  case 'period':period=Number(d.value);removeShareFragment();$$('[data-trip=period]').forEach(el=>el.setAttribute('aria-pressed',period===Number(el.dataset.value)));paintFlow(payChange,12*(customRent(b)-customRent(a)));break;
  case 'use':changeCity(1,get(d.id));break;
  case 'more':moreCities+=15;destinationRows();break;
  case 'reset':period=1;payChange=5000;moveRent={};breakdownSort='featured';moveFilter='';moreCities=6;removeShareFragment();render();break;
  case 'detail':focusCosts=true;destIndex=1;go(compareUrl(trip));break;
  case 'permalink':shareMove();break;
  case 'export':csv([['From','To','Change in annual pay','Current monthly rent','New monthly rent','Annual change after rent before tax','Monthly change after rent before tax','Current rent basis','New rent basis','Current source','New source'],...otherPlaces().map(({p,amount})=>[label(a),label(p),payChange,customRent(a),customRent(p),amount,+((amount/12).toFixed(2)),hasRent(a)?'Edited':'2020–24 ACS',hasRent(p)?'Edited':'2020–24 ACS',a.url,p.url])],'moves');break;
  case 'formula':{
   const r=12*(customRent(b)-customRent(a)),n=payChange-r;
   dialog('How the move adds up',`<div class="prose"><p>${esc(label(a))} to ${esc(label(b))}</p><table><tbody><tr><th>Change in annual pay</th><td>${signedCash(payChange)}</td></tr><tr><th>Change in annual rent</th><td>${signedCash(r)}</td></tr><tr><th>Pay change minus rent change</th><td>${signedCash(n)}</td></tr><tr><th>Monthly difference</th><td>${signedCash(n/12)}</td></tr></tbody></table><p>Rent changes by ${money(customRent(b))} minus ${money(customRent(a))} each month. Multiply by 12, then subtract that annual change from the change in pay. Displayed dollars are rounded.</p><p>These figures exclude taxes, other bills and the cost of moving. The starting rents are Census medians from 2020–24, including utilities. They can differ from today’s asking rents.</p><button class="link" data-action="sources">See sources</button></div>`);break
  }
 }
}
