'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const glyph={
 search:'<circle cx="10.7" cy="10.7" r="7.2"/><path d="m16.2 16.2 5 5"/>',
 bookmark:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.2 9a3 3 0 1 1 4.6 2.5c-1.3.8-1.8 1-1.8 2M12 17h.01"/>',
 info:'<circle cx="12" cy="12" r="9.3"/><path d="M12 11v5m0-9h.01"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 people:'<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.5 3.5 0 0 1 0 6.4M18 14.4a5 5 0 0 1 4 5.5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',plus:'<path d="M5 12h14M12 5v14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 compare:'<rect x="3" y="6" width="7" height="14" rx="1.5"/><rect x="14" y="3" width="7" height="17" rx="1.5"/>',
 home:'<path d="m3 10 9-7.4 9 7.4v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z"/>',
 income:'<rect x="2.2" y="5.4" width="19.6" height="13.2" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M5.6 12h.1M18.3 12h.1"/>',
 rent:'<circle cx="15.7" cy="8.3" r="5.8"/><path d="m10.4 10.7-8 8V22h4v-3h3v-3h2.1l2.1-2.2m3.6-7h.1"/>',
 jobs:'<rect x="2.2" y="7.2" width="19.6" height="13.5" rx="2.2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12a28 28 0 0 0 20 0m-10 0v2.6"/>',
 export:'<path d="M12 3v12m-4.5-4.5L12 15l4.5-4.5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="2.7"/><path d="M8 6h8M8 10h.1m3.9 0h.1m3.9 0h.1M8 14h.1m3.9 0h.1m3.9 0v4M8 18h.1m3.9 0h.1"/>',
 edit:'<path d="m4 16 13-13a1.5 1.5 0 0 1 2 0l2 2a1.5 1.5 0 0 1 0 2L8 20l-5 1Zm11-11 4 4"/>',
 chart:'<path d="M3 3v18h18M6 15l4-5 4 2 6-7"/>',check:'<path d="m5 12 5 5 9-10"/>',
 bars:'<path d="M5 20v-6m7 6V4m7 16V9"/>',book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
function icon(n,size=19,solid=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="'+(solid?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+glyph[n]+'</svg>'}
$$('[data-icon]').forEach(n=>n.outerHTML=icon(n.dataset.icon,n.dataset.icon==='help'?22:18));
const fmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:0}),num=n=>fmt.format(n), money=n=>'$'+num(n), pct=n=>n.toFixed(1)+'%', sign=n=>n>0?'+':n<0?'−':'',delta=n=>sign(n)+pct(Math.abs(n));
const places=DATA.places.filter(p=>p.state!=='US').sort((a,b)=>a.name.localeCompare(b.name)), us=DATA.places.find(p=>p.state==='US');
const get=id=>places.find(x=>x.fips===id), findCity=name=>places.find(p=>p.name===name), label=p=>p.name+', '+p.state;
const regional=(p,k='home')=>DATA[k][p.r], area=(p,k)=>regional(p,k).name.split(',')[0].replace(' County/City',' County').replace('the District','District').replace(' Borough/Municipality','');
prepLocators();Object.assign(glyph,sym);

const jobs=p=>regional(p,'jobs').values[25];
let town=findCity('Marshfield'), compare=[town,findCity('Boston')],page='explore',saved=[],yearsBack=10,trend='both',salary=85000,rentOverride=null,focusGroup='Housing',pickMode='open',timer,chartState;
try{saved=JSON.parse(localStorage.getItem('locality-saved')||localStorage.getItem('econpulse-saved')||'[]').filter(id=>get(id))}catch{saved=[]}
const modal=$('#modal'),main=$('main');
function say(msg){let n=$('#notice');n.textContent=msg;n.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>n.classList.remove('show'),2600)}
function saveText(p){let s=saved.includes(p.fips);return icon('bookmark',18,s)+(s?'Saved':'Save')}
function save(id){
 const p=get(id),had=saved.includes(id);saved=had?saved.filter(i=>i!==id):[id,...saved];
 let stored=true;try{localStorage.setItem('locality-saved',JSON.stringify(saved))}catch{stored=false}
 if(page==='saved')render();else{$$('[data-save]').filter(b=>b.dataset.save===id).forEach(b=>{b.innerHTML=saveText(p);b.setAttribute('aria-pressed',!had)});badge()}
 say(p.name+(had?' removed from saved places':stored?' saved on this device':' saved for this session'));
}
function badge(){$('#badge').textContent=saved.length||''}
function go(hash){if(location.hash===hash)route();else location.hash=hash}
function profile(p){return '#explore/'+p.fips}
function compareUrl(arr){return '#compare/'+arr.map(p=>p.fips).join('/')}
function route(){
 if(modal.open)modal.close();if(page==='history')window.leaveTime?.();
 let [tab,...ids]=location.hash.slice(1).split('/'),items=[...new Set(ids)].map(get).filter(Boolean);
 page=['atlas','explore','compare','saved','history','quiz'].includes(tab)?tab:'move';
 if(page==='move')setMoveFromLink(ids);
 if(page==='explore'&&items.length&&items[0]!==town){town=items[0];rentOverride=null;focusGroup='Housing'}
 if(page==='compare'){
  if(items.length)compare=items.slice(0,3);

 }
 render();scrollTo(0,0)
 if(focusCosts&&page==='compare'&&$('#md-panel')){
  const panel=$('#md-panel');panel.tabIndex=-1;panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'})
 }
 focusCosts=false
}
function render(){
 document.body.dataset.page=page;
 document.title=({move:'What’s a raise worth after rent?',atlas:'Rent atlas',explore:label(town),compare:'Compare places',history:'History',quiz:'Rent quiz',saved:'Saved places'}[page])+' · Locality';
 for(let a of $$('nav a,#saved')){if(a.id===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 $('#explore').href=profile(town);$('#compare').href='#compare';badge();
 if($('nav a[aria-current]')){let nav=$('nav'),active=$('nav a[aria-current]');if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-10}
 if(page==='move'){main.innerHTML=moveView();mountCover();return}
 if(page==='atlas'){if(!regionPool().includes(town)){A.region='All regions';fitRegion()}else if(camera.k>1){let [x,y]=GEO.points[town.fips];if(Math.abs(camera.x-x)*camera.k>443||Math.abs(camera.y-y)*camera.k>240){camera.x=x;camera.y=y;clampCam()}}main.innerHTML=makeAtlas();mountAtlas();return}

 if(page==='quiz'){main.innerHTML=quizView();mountQuiz();return}
 if(page==='history'){main.innerHTML=historyPanel();mountHistory();return}
 main.innerHTML=page==='explore'?overview(town):page==='compare'?comparison():savedView();
 if(page==='compare'){payChange=Math.max(-salary,payChange);mountMove()}if(page==='explore'){calcUpdate();drawTrend();showDetails();mountRanks();requestAnimationFrame(plot)}
}
const details={
 income:['Household income','The Census includes both homeowners and renters. Half of households earned more than this amount and half earned less. Figures are in 2024 dollars.'],
 home:['Home value','Owners estimated what their homes would sell for. Half gave a higher estimate and half gave a lower one.'],
 rent:['Monthly rent','The Census adds rent and utilities that tenants pay separately. It excludes households that pay no cash rent.'],
 jobs:['Unemployment','The annual average share of the civilian labor force that was out of work and looking for a job, including people on temporary layoff.']
};
function metric(p,k){
 const val=k==='jobs'?jobs(p):p[k],base=k==='jobs'?jobs(us):us[k];
 let diff=k==='jobs'?val-base:(val/base-1)*100;
 const gap=Math.abs(diff)<.05?(val===base?'Same':sign(val-base)+money(Math.abs(val-base))):k==='jobs'?sign(diff)+Math.abs(diff).toFixed(1)+' pp':delta(diff);
 return `<button title="View details" class="metric panel ${k}" data-info="${k}"><span class="mlabel"><span class="symbol">${icon(k,20)}</span>${['income','home','rent'].includes(k)?'Median '+details[k][0].toLowerCase():'Unemployment rate'}</span>
 <strong>${k==='jobs'?pct(val):money(val)}</strong>
 <span class="basis"><b>${gap}</b> ${val===base?'as':'vs.'} U.S.${k==='jobs'?' rate':' median'}</span>
 <span class="metanote">${k==='jobs'?area(p,'jobs')+' · 2025':'2020–24 ACS'}</span></button>`;
}
function overview(p){
 return `<section class="hero"><div class="heroShot">${artwork(p)}</div><div class="wrap">
 <h1><button data-action="search" title="Change place">${label(p)} ${icon('down',26)}</button></h1>
 <div class="meta"><span>${icon('pin',17)}${p.name==='New York'?'New York City':area(p)}</span><i></i><span>${icon('people',18)}${num(p.pop2025)} residents</span></div>
 <div class="actions"><button class="btn primary" data-action="addcompare">${icon('compare',17)} Compare</button><button class="btn save" data-save="${p.fips}" aria-pressed="${saved.includes(p.fips)}">${saveText(p)}</button><button class="btn icon" data-action="export" aria-label="Export data as CSV" title="Export data as CSV">${icon('export')}</button></div>
 </div></section>
 <div class="wrap content"><section class="metrics" aria-label="Local figures">${['income','home','rent','jobs'].map(k=>metric(p,k)).join('')}</section>
 ${rankView(p)}
 <div class="pair"><section class="panel graph" id="trend" aria-label="Regional trends"></section>${calculator(p)}</div>
 <section class="panel more"><div class="heading"><h2>${p.name} and the U.S.</h2><div class="switch tabs">${Object.keys(groups).map(n=>`<button data-group="${n}" aria-pressed="${n===focusGroup}">${n}</button>`).join('')}</div></div><div id="details"></div><p class="caption">2020–24 American Community Survey estimates unless dated.</p></section>
 <div class="sourcestrip"><span>${icon('book',16)} U.S. Census Bureau, FHFA and Bureau of Labor Statistics</span><button data-action="sources">View sources</button></div></div>`
}
function calculator(p){
 return `<section class="panel calculator"><div class="heading"><h2>What would I pay?</h2><button class="quiet" data-action="howrent" aria-label="About rent affordability">${icon('info',18)}</button></div>
 <div class="afford"><div class="wheel"><svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="49" stroke="#e9eef6"/><circle id="arc" cx="56" cy="56" r="49" stroke="currentColor" transform="rotate(-90 56 56)" pathLength="100" stroke-linecap="round"/></svg>${icon('home',32)}</div><div><strong id="share"></strong><p>of gross monthly income</p></div></div>
 <div class="salary"><label for="salary">Annual income</label><label class="amount"><span>$</span><input id="salary" type="text" inputmode="numeric" value="${num(salary)}" maxlength="9" autocomplete="off" aria-label="Annual income in dollars"></label></div>
 <input id="slider" aria-label="Adjust annual income" type="range" min="${Math.min(15000,salary)}" max="${Math.max(300000,salary)}" step="1000" value="${salary}">
 <div class="rentline"><span id="rentlabel">Median monthly rent</span><button data-action="editrent" id="rentEdit" title="Edit monthly rent"></button></div>
 <div class="rentline"><label for="splitprofile">Split rent</label><div class="line"><select aria-label="Split the rent" id="splitprofile">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===A.people?'selected':''}>${n===1?'1 person':n+' people'}</option>`).join('')}</select><b id="profileShare"></b></div></div>
 <div class="rentline"><span>Pay after rent, before tax</span><strong id="remain"></strong></div>
 <div class="rentnote"><span id="budget"></span><button data-action="reset">Reset</button></div></section>`
}
function calcUpdate(){
 const rent=(rentOverride??town.rent)/A.people,share=1200*rent/salary,monthly=salary/12,level=share>A.cap+5?'#bc5143':share>A.cap?'#b77911':'#07866e';
 $('#share').textContent=pct(share);$('#arc').setAttribute('stroke-dasharray',Math.min(share,100)+' 100');$('.wheel').style.color=level;
 $('#slider').min=Math.min(15000,salary);$('#slider').max=Math.max(300000,salary);$('#slider').step=salary%1000?1:1000;$('#slider').value=salary;$('#slider').style.setProperty('--fill',Math.max(0,Math.min(100,100*(salary-Number($('#slider').min))/($('#slider').max-$('#slider').min)))+'%');
 $('#rentlabel').textContent=rentOverride===null?'Median rent for the unit':'Rent for the unit';
 $('#rentEdit').innerHTML=money(rent*A.people)+' '+icon('edit',15);
 $('#remain').textContent=(monthly<rent?'−':'')+money(Math.abs(monthly-rent));
 $('#budget').textContent=Math.abs(monthly*A.cap/100-rent)<.5?'At your '+A.cap+'% limit':money(Math.abs(monthly*A.cap/100-rent))+(monthly*A.cap/100>=rent?' below':' above')+' your '+A.cap+'% limit';$('#profileShare').textContent=A.people===1?'Renting alone':money(rent)+' each';
}
function syncSalary(n){if(n>0)salary=Math.max(1,Math.min(9999999,Math.round(n)));$('#salary').value=num(salary);calcUpdate()}
const groups={
 'Housing':[['Median monthly rent','rent',money],['Median home value','home',money],['Owner-occupied homes','owner',pct],['Monthly owner costs with a mortgage','mortgage',n=>n===null?'$4,000+':money(n)],['Median home value ÷ median income',p=>p.home/p.income,n=>n.toFixed(1)+'×']],
 'Income & jobs':[['Median household income','income',money],['Per capita income','perCapita',money],['Labor force participation','labor',pct],['Regional unemployment · 2025',jobs,pct],['Mean commute','commute',x=>x+' min'],['People in poverty','poverty',pct]],
 'Population':[['Residents · 2025','pop2025',num],['Growth · 2020–25','growth',delta],['Households','households',num],['People per household','persons',x=>x.toFixed(2)],["Bachelor’s degree or higher",'degree',pct],['Residents per sq. mile · 2020','density',num]]
};
function value(p,r){return typeof r[1]==='function'?r[1](p):p[r[1]]}
function tableRows(list,group){return groups[group].map(r=>`<tr><th scope="row">${r[0]}</th>${list.map(p=>'<td>'+r[2](value(p,r))+'</td>').join('')}</tr>`).join('')}
function showDetails(){
 $$('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===focusGroup));
 const p=town;
 let insight=focusGroup==='Housing'?`To keep ${money(p.rent)} in monthly rent at ${A.cap}% of gross pay, you’d need ${money(p.rent*1200/A.cap)} a year if you rented alone.`:focusGroup==='Income & jobs'?`${p.name}’s median household income is ${money(Math.abs(p.income-us.income))} ${p.income>us.income?'above':'below'} the U.S. median. Unemployment is reported for ${area(p,'jobs')}.`:`${p.name} ${p.pop2025>=p.base2020?'gained':'lost'} an estimated ${num(Math.abs(p.pop2025-p.base2020))} residents from the adjusted 2020 base to July 2025.`;
 $('#details').innerHTML=`<table><thead><tr><th>Measure</th><th>${p.name}</th><th>United States</th></tr></thead><tbody>${tableRows([p,us],focusGroup)}</tbody></table><p class="insight">${icon('info',18)} ${insight}</p>`
}


let real=false;
const cpi=[172.2,177.0667,179.875,183.9583,188.8833,195.2917,201.5917,207.3424,215.3025,214.537,218.0555,224.9392,229.5939,232.9571,236.7362,237.017,240.0072,245.1196,251.1068,255.6574,258.8112,270.9698,292.6549,304.7016,313.6888,321.943];
const chartLabels={both:'Home prices vs. income',home:'Home price growth',income:'Household income',jobs:'Unemployment rate'};
function drawTrend(){
 let p=town,k=trend==='both'?'home':trend,areaName=area(p,k),a=regional(p,k).values.slice(-yearsBack-1),b=(trend==='both'?regional(p,'income'):regional(us,k)).values.slice(-yearsBack-1);
 if(real && trend!=='jobs'){
  const adjust=series=>series.map((v,i)=>v*cpi[25]/cpi[25-yearsBack+i]);
  a=adjust(a);b=adjust(b);
 }
 const base=s=>s.map(v=>100*(v/s[0]-1));
 if(trend==='both'||trend==='home'){a=base(a);b=base(b)}
 let names=trend==='both'?['Home prices','Household income']:[areaName,'United States'];
 const f=x=>trend==='income'?money(x):trend==='jobs'?pct(x):delta(x);
 const axis=x=>trend==='income'?'$'+num(x/1000)+'k':x+'%';
 chartState={a,b,names,f,axis};
 $('#trend').innerHTML=`<div class="heading"><div class="select"><select id="series" aria-label="Chart measure">${Object.entries(chartLabels).map(([v,n])=>`<option value="${v}" ${trend===v?'selected':''}>${n}</option>`).join('')}</select><h2>${chartLabels[trend]} ${icon('down',17)}</h2></div>
 <div class="switch ranges" aria-label="Time range">${[5,10,20,25].map(n=>`<button data-range="${n}" aria-pressed="${yearsBack===n}">${n===25?'Max':n+'Y'}</button>`).join('')}</div></div>
 <p class="caption">${areaName} &nbsp;·&nbsp; ${trend==='income'?(real?'2025 dollars':'Current dollars'):trend==='jobs'?'Annual average':'Change since '+(2025-yearsBack)}</p>
 <div class="legend">${names.map((n,i)=>`<span><i></i>${n} <b>${f((i?b:a).at(-1))}</b></span>`).join('')}${trend==='jobs'?'':`<label class="deflate"><input type="checkbox" id="real" ${real?'checked':''}> Adjust for U.S. inflation</label>`}</div>
 <div class="plot" tabindex="0" role="group" aria-label="Annual values from ${2025-yearsBack} through 2025. Use left or right arrow keys to inspect each year."></div>
 <div class="graphbase"><span>${trend==='both'?'FHFA & U.S. Census Bureau':trend==='home'?'FHFA House Price Index':trend==='jobs'?'Bureau of Labor Statistics':'U.S. Census Bureau, SAIPE'}</span><button data-action="chartdata">${icon('bars',15)} View data</button></div>`;
 plot();
}
function plot(){
 const el=$('.plot');if(!el||!chartState)return;
 const {a,b,names,f,axis}=chartState;
 const w=el.clientWidth,h=el.clientHeight,L=trend==='income'?55:45,R=12,T=10,B=29;
 const lo=Math.min(...a,...b,0),hi=Math.max(...a,...b),raw=(hi-lo)/4.4,pow=10**Math.floor(Math.log10(raw)),step=Math.max(1,[1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x*pow>=raw)*pow);
 const mn=Math.floor(lo/step)*step,mx=Math.ceil(hi/step)*step;
 const X=i=>L+(w-L-R)*i/yearsBack,Y=v=>T+(h-T-B)*(1-(v-mn)/(mx-mn));
 let grid='',count=w<450?3:6;
 for(let v=mn;v<=mx+.001;v+=step){let y=Y(v);grid+=`<path stroke="#e5eaf1" stroke-dasharray="4 4" d="M${L} ${y}H${w-R}"/><text x="${L-9}" y="${y+4}" text-anchor="end">${axis(+v.toFixed(2))}</text>`}
 for(let i=0;i<=yearsBack;i++){if(i%Math.ceil(yearsBack/(count-1))===0&&yearsBack-i>=yearsBack/7||i===yearsBack)grid+=`<text x="${X(i)}" y="${h-3}" text-anchor="${i===yearsBack?'end':'middle'}">${2025-yearsBack+i}</text>`}
 const path=s=>s.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join(' ');
 const colors=['#09695f','#c14c2b'];
 const lines=[a,b].map((s,i)=>`<path d="${path(s)}" fill="none" stroke="${colors[i]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(yearsBack)}" cy="${Y(s.at(-1))}" r="4.8" fill="${colors[i]}" stroke="white" stroke-width="2"/>`).join('');
 el.innerHTML=`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#13786f" stop-opacity=".14"/><stop offset="1" stop-color="#13786f" stop-opacity=".005"/></linearGradient></defs>${grid}<path fill="url(#wash)" d="${path(a)} L${X(yearsBack)} ${h-B} H${L} Z"/>${lines}<g id="marker"></g></svg><div class="tooltip" role="status" hidden></div>`;
 const tip=$('.tooltip'),mark=$('#marker');let current=yearsBack;
 function show(i){current=Math.min(yearsBack,Math.max(i,0));let x=X(current);mark.innerHTML=`<path stroke="#8496af" stroke-dasharray="3 3" d="M${x} ${T}V${h-B}"/>`+[a,b].map((s,n)=>`<circle cx="${x}" cy="${Y(s[current])}" fill="${colors[n]}" r="5" stroke="white" stroke-width="2"/>`).join('');
 tip.innerHTML='<b>'+(2025-yearsBack+current)+'</b>'+names.map((name,j)=>'<div>'+name+' <b>'+f((j?b:a)[current])+'</b></div>').join('');tip.hidden=false;tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,x+tip.offsetWidth+14>w?x-tip.offsetWidth-12:x+12))+'px'}
 function hide(){tip.hidden=true;mark.innerHTML=''}
 el.onpointermove=el.onpointerdown=e=>show(Math.round((e.clientX-el.getBoundingClientRect().left-L)*yearsBack/(w-L-R)));
 el.onpointerleave=el.onblur=hide;el.onfocus=()=>show(current);
 el.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))}if(e.key==='Escape')hide()}
}
function comparison(){
 let list=compare;
 return `<div class="wrap section"><div class="heading top"><h1>Compare places</h1><button class="btn" data-action="export">${icon('export',17)} Export CSV</button></div>
 <div class="citygrid">${list.map((p,i)=>`<article class="panel city comparand"><div class="preview">${artwork(p)}</div><button class="place" data-pick="${i}">${label(p)} ${icon('down',16)}</button>${list.length>1?`<button class="quiet" data-remove="${i}" aria-label="Remove ${p.name}">${icon('close',18)}</button>`:''}<p>${money(p.rent)} median rent per month</p><a href="${profile(p)}">View profile</a></article>`).join('')}
 ${list.length<3?`<button class="add" data-action="add">${icon('plus')} Add a place</button>`:''}</div>
 ${movePanel()}
 <div class="panel matrix"><table><thead><tr><th>Measure</th>${list.map(p=>`<th>${label(p)}</th>`).join('')}</tr></thead>
 ${Object.keys(groups).map((g,i)=>`<tbody><tr class="category"><th colspan="${list.length+1}">${g}</th></tr>${tableRows(list,g)}${i===0?`<tr><th>Rent ÷ ${money(salary)} annual pay <button data-action="pay" title="Edit annual income" aria-label="Edit annual income">${icon('edit',15)}</button></th>${list.map(p=>'<td>'+pct(p.rent*1200/salary)+'</td>').join('')}</tr>`:''}${i===1?'<tr><th>Unemployment area</th>'+list.map(p=>'<td>'+area(p,'jobs')+'</td>').join('')+'</tr>':''}</tbody>`).join('')}</table></div>
 <p class="caption">Local 2020–24 estimates unless dated. The table assumes one person pays the full median rent on the same salary in each place. <button class="link" data-action="sources">See definitions</button></p></div>`
}
function savedView(){
 return `<section class="wrap section"><div class="heading top"><h1>Saved places</h1>${saved.length>1?`<button class="btn primary" data-action="savedcompare">${icon('compare',17)} Compare</button>`:''}</div>
 ${saved.length?`<p class="caption">Saved on this device</p><div class="citygrid">${saved.map(id=>{
 const p=get(id);return `<article class="city panel savedcard"><div class="preview">${artwork(p)}</div><h2><a href="${profile(p)}">${label(p)}</a></h2><p>${num(p.pop2025)} residents</p><div class="rentline">Median household income <b>${money(p.income)}</b></div><div class="rentline">Median rent <b>${money(p.rent)}</b></div><button class="quiet" data-save="${p.fips}" aria-label="Unsave ${p.name}">${icon('bookmark',21,true)}</button></article>`}).join('')}</div>`:
 `<div class="empty panel">${icon('bookmark',32)}<h2>Save places to compare later</h2><p>Tap a bookmark on the atlas or a place profile.</p><button class="btn primary" data-action="search">${icon('search',18)} Find a place</button></div>`}</section>`
}
function dialog(title,html,wide=false){
 modal.className=wide?'wide':'';modal.innerHTML=`<div class="heading"><h2 id="dialogtitle">${title}</h2><button class="quiet" data-action="close" aria-label="Close">${icon('close',23)}</button></div>${html}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function search(mode='open'){
 pickMode=mode;
 let saveOnly=mode==='savedPick';
 dialog(mode==='origin'?'Moving from':mode==='target'?'Moving to':mode==='open'?'Find a place':saveOnly?'Pick a saved place':'Compare with',`<div class="query">${icon('search',21)}<input type="search" id="query" aria-label="City, town or state" placeholder="City, town or state" autocomplete="off"></div><div class="searchinfo" id="found"></div><div id="options"></div>`);
 let field=$('#query'),matches,current=0;
 function update(){
  const q=norm(field.value),pop=['Marshfield','Boston','San Diego','Norwell','New York','Chicago','San Francisco','Austin','Seattle'];
  let pool=saveOnly?saved.map(get):places;
  if(mode==='origin'||mode==='target')pool=pool.filter(p=>!trip.includes(p));
  if(mode==='start')pool=pool.filter(p=>p!==town);
  if(mode==='add'||typeof mode==='number')pool=pool.filter(p=>!compare.includes(p));
  if(mode==='savedPick')pool=pool.filter(p=>p!==get(saved[0]));
  function rank(p){let a=norm(p.name),z=norm(label(p)),s=p.state.toLowerCase();
    if(!q)return pop.includes(p.name)?pop.indexOf(p.name):pop.length;if(q==='nyc'&&p.name==='New York'||q==='la'&&p.name==='Los Angeles'||q==='sf'&&p.name==='San Francisco')return 0;
    if(a===q||z===q)return 0;if(s===q)return 1;if(z.startsWith(q))return 2;
    if(norm(p.full).includes(q)||z.includes(q)||norm(area(p)).includes(q)||norm(p.name+p.full.split(', ').at(-1)).startsWith(q))return 3;return 100}
  matches=pool.filter(p=>rank(p)<100).sort((a,b)=>rank(a)-rank(b));current=0;
  $('#found').textContent=q?matches.length+' matching '+(matches.length===1?'place':'places'):saveOnly?'Saved on this device':matches.length+' U.S. cities and towns';
  $('#options').innerHTML=matches.length?matches.map((p,i)=>`<button data-choose="${p.fips}" class="option${i===0?' active':''}">${icon('pin',18)}<b>${label(p)}</b><span>${area(p)}</span></button>`).join(''):'<p>No match. Try a city name or a two-letter state code.</p>';
  $('#options').scrollTop=0;
 }
 update();field.focus();field.oninput=update;
 field.onkeydown=e=>{if(e.key==='Enter'&&matches[current])choose(matches[current]);else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let opts=$$('.option');if(!opts.length)return;opts[current].classList.remove('active');current=Math.min(opts.length-1,Math.max(0,current+(e.key==='ArrowDown'?1:-1)));opts[current].classList.add('active');opts[current].scrollIntoView({block:'nearest'})}}
}
function choose(p){
 modal.close();if(pickMode==='origin'||pickMode==='target'){changeCity(pickMode==='origin'?0:1,p);return}
 if(pickMode==='open'){if(page==='atlas'){A.text='';A.filter='all';$('#which').value='all';$('#narrow').value='';if(A.mode==='list'){A.mode='map';mountViz()}camera={x:465,y:260,k:1};locate(p,true);return}return go(profile(p))}
 let arr=compare.slice();
 if(pickMode==='start')arr=[town,p];else if(pickMode==='savedPick')arr=[get(saved[0]),p];else if(pickMode==='add')arr.push(p);else arr[pickMode]=p;
 go(compareUrl(arr));
}
function sources(){
 let list=page==='move'?trip:page==='quiz'?(quiz.pairs[quiz.round]||quiz.pairs.flat()):page==='compare'?compare:page==='history'&&window.getHistoryPlaces?window.getHistoryPlaces():[town];
 const ext=(url,name)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`;
 dialog('Sources and definitions',`<div class="prose">
 <p>The atlas covers 200 selected places across all 50 states and D.C., with more detail around Boston and San Diego.</p>
 <h3>How do you compare two offers?</h3><p>Subtract the increase in annual rent from the change in gross pay. If your rent falls, add the savings. The example uses the Census Bureau’s 2020–24 median gross rents. You can replace either with your own monthly share. Compare lets you add moving costs and changes in other expenses. Figures are before taxes.</p><h3>What can I afford?</h3><p>Start with your pay before taxes. If you make $80,000 a year and set aside 30% for rent, that gives you $2,000 a month. With a roommate paying half, you could look at a $4,000 apartment together.</p>
 <p>The map compares that limit with median gross rent across all unit sizes, including utilities. The estimate reflects what tenants paid in 2020–24. Today’s asking rents may be different. The map assumes an equal split.</p>
 <h3>What does the map show?</h3><p>Each dot marks a city or town. Select a crowded spot to zoom in. Drag the map or press the arrow keys to move around. In the plot, the dashed line shows the monthly rent limit for everyone on the lease combined.</p><p>${ext('https://github.com/topojson/us-atlas','US Atlas')} supplies the 2017 Census outlines. Most dots use ${ext('https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2024.html','2024 Census coordinates')}. Hull, Cohasset, San Francisco and Portland, Maine use town centers or city halls because their Census points fell offshore. Alaska and Hawaii have their own scales. The smaller maps center on the selected place. Select one to zoom in on the atlas.</p><p>Terrain in the lower 48 comes from ${ext('https://commons.wikimedia.org/wiki/File:Usa_edcp_relief_location_map.png','Usa edcp relief location map')} by Uwe Dedering, with edits by Jeanjung212 and Spesh531, based on Natural Earth. Locality reprojected the relief and removed color and most linework. The original and adapted relief are both ${ext('https://creativecommons.org/licenses/by-sa/3.0/','CC BY-SA 3.0')}.</p>
 <h3>How local are the numbers?</h3><p>The Census Bureau pools five years of American Community Survey responses for 2020–24. Income includes renters and owners, in 2024 dollars. Home values cover homes where the owner lives. The Census groups monthly owner costs of $4,000 or more together.</p>
 <p>Population estimates are for July 2025. Growth uses the adjusted April 2020 base. Density is from 2020. Labor participation covers people 16 and up. Degree figures cover people 25 and up.</p>
 <p>The annual charts use the regions named beside them. Some cities cross county lines. For example, New York’s chart follows Kings County (Brooklyn). Connecticut uses statewide figures for all three trends. Some other places use state unemployment rates.</p>
 <h3>How do the lines compare?</h3><p>The FHFA index tracks changes in home prices. U.S. and Connecticut values average all four quarters. The Census Bureau’s Small Area Income and Poverty Estimates give annual median household income.</p>
 <p>Growth starts at zero in the first year shown. Turn on the inflation adjustment to see income in 2025 dollars and home price growth after inflation. Both use annual averages of the ${ext('https://fred.stlouisfed.org/series/CPIAUCNS','U.S. Consumer Price Index')}.</p>
 <p>The Bureau of Labor Statistics reports unemployment as a share of the labor force. A change from 4% to 5% is one percentage point (pp). The U.S. unemployment and CPI averages for 2025 exclude October because those data were unavailable.</p>
 <h3>Original tables</h3>${[...list,us].map(p=>`<div class="src"><b>${p===us?p.name:label(p)}</b>${ext(p.url,'Census QuickFacts')}${['home','income','jobs'].map((k,i)=>ext(regional(p,k).url,['FHFA home prices','Census household income','BLS unemployment'][i]+' · '+area(p,k))).join('')}</div>`).join('')}${photoSources()}</div>`,true)
}
function inputDialog(rent){
 dialog(rent?'Monthly rent':'Annual income',`<form id="moneyform"><p class="caption">${rent?'Enter the full monthly rent, including utilities, before you split it.':'Enter your annual pay before taxes. Leave out your roommates’ pay.'}</p><label class="amount"><span>$</span><input aria-label="Amount" type="number" id="newval" min="1" max="${rent?99999:9999999}" value="${rent?(rentOverride??town.rent):salary}" required></label><button class="btn primary">Apply</button></form>`);
 $('#newval').focus();$('#newval').select();$('#moneyform').onsubmit=e=>{e.preventDefault();const v=Number($('#newval').value);if(rent)rentOverride=v;else {salary=v;payChange=Math.max(-salary,payChange)};modal.close();if(rent)calcUpdate();else render()}
}
function csv(rows,file){
 const csvText=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\ufeff',csvText],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Locality-'+file+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)
}
function exportData(){
 const list=page==='compare'?compare:[town,us],rows=[['Measure',...list.map(p=>p.full)]];
 for(const g of Object.keys(groups))for(const r of groups[g])rows.push([r[0],...list.map(p=>value(p,r)??'4000+')]);
 rows.push(['Annual income scenario (USD)',...list.map(()=>salary)],['Full median rent / income scenario (%)',...list.map(p=>+(p.rent*1200/salary).toFixed(2))]);
 rows.push(['Local estimates',...list.map(()=>'2020–24 ACS unless otherwise dated')],['Local source',...list.map(p=>p.url)],['Unemployment area',...list.map(p=>area(p,'jobs'))],['Labor source',...list.map(p=>regional(p,'jobs').url)]);
 csv(rows,page==='compare'?'comparison':town.name);
}
function tableChart(){
 const {a,b,names,f}=chartState,rows=a.map((v,i)=>[2025-yearsBack+i,v,b[i]]);
 dialog(chartLabels[trend],`<p class="caption">${area(town,trend==='jobs'?'jobs':'home')} · ${2025-yearsBack}–2025${real&&trend!=="jobs"?" · Adjusted for U.S. inflation":""}</p><button class="btn" id="down">${icon('export',16)} Export chart CSV</button><table><thead><tr><th>Year</th><th>${names[0]}</th><th>${names[1]}</th></tr></thead><tbody>${rows.map(r=>`<tr><th>${r[0]}</th><td>${f(r[1])}</td><td>${f(r[2])}</td></tr>`).join('')}</tbody></table>`,true);
 $('#down').onclick=()=>csv([['Year',...names.map(n=>n+(trend==='income'?' (USD)':' (%)')+(real&&trend!=='jobs'?' · 2025 purchasing power':''))],...rows.map(r=>r.map(x=>+x.toFixed(3))),['Source',regional(town,trend==='both'?'home':trend).url,trend==='both'?regional(town,'income').url:regional(us,trend).url],...(real&&trend!=='jobs'?[['Deflator','https://fred.stlouisfed.org/series/CPIAUCNS','https://fred.stlouisfed.org/series/CPIAUCNS']]:[])],town.name+'-'+trend)
}
const actions={
 about:why,storycompare:()=>{modal.close();go(compareUrl([findCity('Marshfield'),findCity('Boston')]))},search:()=>search(),close:()=>modal.close(),sources,export:exportData,addcompare:()=>search('start'),add:()=>search('add'),editrent:()=>inputDialog(true),pay:()=>inputDialog(false),chartdata:tableChart,
 savedcompare:()=>saved.length>3?search('savedPick'):go(compareUrl(saved.map(get))),
 reset:()=>{rentOverride=null;salary=85000;A.cap=30;A.people=1;render()},
 howrent:()=>dialog('What counts as rent?',`<div class="prose"><p>Use your rent plus utilities. If you split a lease, enter the full amount and select how many people pay equal shares.</p><p>We divide your share by your monthly pay before tax. The limit is ${A.cap}% of your pay. You can change it in the atlas.</p><p>Reset puts the income back at $85,000, the limit at 30% and the rent at the local median for one person paying the whole bill.</p></div>`)
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.photo)return photoDetails(d.photo);if(d.center)return locateFromPicture(get(d.center));if(page==='atlas')atlasAction(b);if(page==='compare')doMove(d);
 if(page==='move'&&d.trip)coverAction(d);
 if(d.action&&Object.hasOwn(actions,d.action))actions[d.action]();
 if(d.save)save(d.save);
 if(d.info){let k=d.info;dialog(details[k][0],`<div class="prose"><p>${details[k][1]}</p><table><tr><th>${k==='jobs'?area(town,k):label(town)}</th><td>${k==='jobs'?pct(jobs(town)):money(town[k])}</td></tr><tr><th>United States</th><td>${k==='jobs'?pct(jobs(us)):money(us[k])}</td></tr></table><p>${k==='jobs'?'BLS annual unemployment · 2025. Differences use percentage points.':'U.S. Census Bureau · 2020–24 ACS estimates.'}</p><button class="link" data-action="sources">View sources</button></div>`)}
 if(d.range){yearsBack=Number(d.range);drawTrend();$('#trend [aria-pressed=true]').focus({preventScroll:true})}
 if(d.group){focusGroup=d.group;showDetails()}
 if(d.pick!==undefined)search(Number(d.pick));
 if(d.remove!==undefined)go(compareUrl(compare.filter((_,i)=>i!==Number(d.remove))));
 if(d.choose)choose(get(d.choose))
});
document.addEventListener('input',e=>{let el=e.target;if(el.id==='slider')syncSalary(+el.value);if(el.id==='salary'){let digits=el.value.replace(/\D/g,'').slice(0,7);el.value=digits;if(+digits>0){salary=+digits;calcUpdate()}}});
document.addEventListener('focusout',e=>{if(e.target.id==='salary')e.target.value=num(salary)});
document.addEventListener('change',e=>{if(e.target.id==='splitprofile'){A.people=+e.target.value;calcUpdate()}if(e.target.id==='real'){real=e.target.checked;drawTrend();$('#real').focus({preventScroll:true})}if(e.target.id==='series'){trend=e.target.value;drawTrend();$('#series').focus({preventScroll:true})}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}if(e.target.id==='salary'&&e.key==='Enter')e.target.blur()});
modal.addEventListener('click',e=>{if(e.target!==modal)return;let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()});
$('.skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()};window.addEventListener('resize',()=>{if(page==='atlas')paintViz();else plot()});window.addEventListener('hashchange',route);route();

