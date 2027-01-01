const inkScale=['#185d67','#5d9981','#e79834','#c64024'];
const latLonGrid='M-253.67,331.55 -223.61,346.55 -193.24,360.92 -162.58,374.64 -131.64,387.72 -100.43,400.14 -68.96,411.9 -37.25,423 -5.32,433.43 26.83,443.18 59.17,452.26 91.7,460.65 124.4,468.36 157.25,475.38 190.24,481.7 223.36,487.33 256.59,492.26 289.92,496.49 323.33,500.02 356.8,502.84 390.33,504.96 423.89,506.38 457.48,507.08 491.07,507.08 524.66,506.38 558.22,504.96 591.75,502.84 625.22,500.02 658.63,496.49 691.95,492.26 725.18,487.33 758.3,481.7 791.29,475.38 824.15,468.36 856.84,460.65 889.37,452.26 921.72,443.18 953.86,433.43 985.8,423 1017.5,411.9 1048.97,400.14 1080.18,387.72 1111.13,374.64 1141.79,360.92 1172.16,346.55 1202.21,331.55 1231.95,315.92 1261.35,299.66M-212.14,250.49 -183.8,264.64 -155.16,278.18 -126.25,291.13 -97.07,303.46 -67.64,315.17 -37.97,326.26 -8.07,336.73 22.04,346.56 52.35,355.76 82.85,364.31 113.53,372.23 144.36,379.5 175.34,386.11 206.45,392.08 237.68,397.38 269.01,402.03 300.43,406.02 331.94,409.35 363.5,412.01 395.12,414.01 426.76,415.34 458.43,416.01 490.11,416.01 521.78,415.34 553.43,414.01 585.04,412.01 616.61,409.35 648.11,406.02 679.53,402.03 710.87,397.38 742.1,392.08 773.21,386.11 804.19,379.5 835.02,372.23 865.69,364.31 896.19,355.76 926.5,346.56 956.61,336.73 986.51,326.26 1016.18,315.17 1045.62,303.46 1074.79,291.13 1103.71,278.18 1132.34,264.64 1160.68,250.49 1188.72,235.75 1216.45,220.42M-170.17,168.58 -143.56,181.86 -116.68,194.58 -89.54,206.73 -62.14,218.31 -34.51,229.31 -6.65,239.72 21.42,249.55 49.69,258.78 78.15,267.41 106.78,275.45 135.58,282.88 164.53,289.7 193.61,295.91 222.82,301.51 252.14,306.49 281.56,310.86 311.06,314.6 340.64,317.73 370.27,320.23 399.95,322.1 429.67,323.36 459.4,323.98 489.14,323.98 518.88,323.36 548.59,322.1 578.27,320.23 607.91,317.73 637.48,314.6 666.99,310.86 696.4,306.49 725.72,301.51 754.93,295.91 784.02,289.7 812.96,282.88 841.76,275.45 870.4,267.41 898.85,258.78 927.13,249.55 955.2,239.72 983.05,229.31 1010.69,218.31 1038.08,206.73 1065.23,194.58 1092.11,181.86 1118.72,168.58 1145.04,154.74 1171.07,140.35M-128.04,86.34 -103.17,98.75 -78.04,110.64 -52.67,121.99 -27.07,132.81 -1.24,143.09 24.79,152.82 51.03,162.01 77.45,170.63 104.05,178.7 130.81,186.21 157.73,193.16 184.78,199.54 211.96,205.34 239.26,210.57 266.66,215.23 294.16,219.31 321.73,222.81 349.38,225.73 377.07,228.07 404.81,229.82 432.59,230.99 460.37,231.57 488.17,231.57 515.96,230.99 543.73,229.82 571.47,228.07 599.17,225.73 626.81,222.81 654.39,219.31 681.88,215.23 709.28,210.57 736.58,205.34 763.76,199.54 790.82,193.16 817.73,186.21 844.5,178.7 871.09,170.63 897.52,162.01 923.75,152.82 949.79,143.09 975.61,132.81 1001.22,121.99 1026.59,110.64 1051.71,98.75 1076.58,86.34 1101.19,73.4 1125.51,59.95M-86.04,4.37 -62.91,15.92 -39.53,26.98 -15.93,37.54 7.89,47.61 31.91,57.17 56.13,66.22 80.54,74.77 105.12,82.79 129.86,90.3 154.76,97.29 179.8,103.75 204.96,109.68 230.25,115.08 255.65,119.95 281.14,124.28 306.72,128.08 332.37,131.33 358.08,134.05 383.85,136.22 409.66,137.85 435.49,138.94 461.34,139.49 487.2,139.49 513.05,138.94 538.89,137.85 564.69,136.22 590.46,134.05 616.18,131.33 641.83,128.08 667.41,124.28 692.9,119.95 718.29,115.08 743.58,109.68 768.75,103.75 793.79,97.29 818.68,90.3 843.43,82.79 868.01,74.77 892.41,66.22 916.63,57.17 940.66,47.61 964.48,37.54 988.08,26.98 1011.45,15.92 1034.59,4.37 1057.48,-7.66 1080.11,-20.17M-44.59,-76.54 -23.17,-65.85 -1.52,-55.61 20.33,-45.82 42.39,-36.5 64.64,-27.65 87.07,-19.27 109.67,-11.35 132.43,-3.92 155.34,3.03 178.4,9.5 201.58,15.48 224.89,20.98 248.31,25.98 271.82,30.48 295.43,34.5 319.11,38.01 342.87,41.03 366.68,43.54 390.54,45.55 414.44,47.06 438.36,48.07 462.3,48.58 486.24,48.58 510.18,48.07 534.11,47.06 558.01,45.55 581.87,43.54 605.68,41.03 629.43,38.01 653.12,34.5 676.72,30.48 700.24,25.98 723.66,20.98 746.96,15.48 770.15,9.5 793.2,3.03 816.12,-3.92 838.88,-11.35 861.48,-19.27 883.91,-27.65 906.15,-36.5 928.21,-45.82 950.07,-55.61 971.71,-65.85 993.13,-76.54 1014.33,-87.68 1035.28,-99.27M-4.17,-155.44 15.59,-145.58 35.54,-136.13 55.7,-127.11 76.04,-118.52 96.55,-110.35 117.23,-102.62 138.07,-95.33 159.06,-88.47 180.19,-82.06 201.45,-76.1 222.83,-70.58 244.32,-65.52 265.91,-60.9 287.59,-56.75 309.36,-53.05 331.2,-49.81 353.1,-47.03 375.06,-44.71 397.06,-42.85 419.1,-41.46 441.16,-40.53 463.23,-40.07 485.31,-40.07 507.39,-40.53 529.45,-41.46 551.48,-42.85 573.48,-44.71 595.44,-47.03 617.34,-49.81 639.18,-53.05 660.95,-56.75 682.64,-60.9 704.23,-65.52 725.72,-70.58 747.1,-76.1 768.36,-82.06 789.49,-88.47 810.47,-95.33 831.31,-102.62 852,-110.35 872.51,-118.52 892.85,-127.11 913,-136.13 932.96,-145.58 952.71,-155.44 972.26,-165.71 991.58,-176.39M34.58,-231.07 52.74,-222.01 71.08,-213.33 89.6,-205.04 108.29,-197.15 127.14,-189.64 146.15,-182.54 165.3,-175.83 184.59,-169.54 204.01,-163.64 223.54,-158.16 243.19,-153.09 262.94,-148.44 282.79,-144.2 302.71,-140.38 322.72,-136.98 342.79,-134 362.92,-131.45 383.1,-129.32 403.32,-127.61 423.57,-126.33 443.84,-125.48 464.13,-125.05 484.42,-125.05 504.7,-125.48 524.98,-126.33 545.23,-127.61 565.45,-129.32 585.63,-131.45 605.76,-134 625.83,-136.98 645.83,-140.38 665.76,-144.2 685.6,-148.44 705.35,-153.09 725,-158.16 744.54,-163.64 763.95,-169.54 783.24,-175.83 802.39,-182.54 821.4,-189.64 840.25,-197.15 858.94,-205.04 877.46,-213.33 895.81,-222.01 913.96,-231.07 931.92,-240.52 949.68,-250.33M-260.75,600.3 144.54,-331.33M-79.25,668.15 225.96,-300.89M108.38,716.57 310.13,-279.17M300.06,745 396.12,-266.42M493.66,753.16 482.97,-262.76M687.05,740.93 569.72,-268.24M878.08,708.47 655.42,-282.81M1064.65,656.12 739.12,-306.29M1244.69,584.46 819.88,-338.44';
function baseSheet(){
 const border=Object.entries(GEO.paths).map(([s,path])=>`<path vector-effect="non-scaling-stroke" fill-rule="evenodd" id="s-${s}" d="${path}"/>`).join('');
 return `<g id="states">
 <g id="paperland">${border}</g>
 <image href="relief.webp" x="0" y="0" width="930" height="520" preserveAspectRatio="none" class="texture"/>
 <path d="${latLonGrid}" fill="none" stroke="#2a5154" stroke-opacity=".17" stroke-width=".65" vector-effect="non-scaling-stroke" stroke-dasharray="2 3"/>
 </g>`
}
function engraving(){
 return `<g class="sheetnotes" aria-hidden="true">
 <path d="M18 365H180L207 424H311M207 424V502" stroke="#436674" stroke-opacity=".64" stroke-width=".75" fill="none"/>
 <g class="oceans"><text text-anchor="middle" x="62" y="230">PACIFIC</text><text text-anchor="middle" x="62" y="249">OCEAN</text><text text-anchor="middle" x="846" y="318">ATLANTIC</text><text text-anchor="middle" x="846" y="337">OCEAN</text></g>
 <text class="inset" x="140" y="482">AK</text><text class="inset" x="232" y="489">HI</text>
 <g class="compass" transform="translate(50,74)"><text x="0" y="-27" text-anchor="middle">N</text><circle r="15" fill="none" stroke="currentColor" stroke-width=".8"/><path d="M0 -22L7 10 0 6 -7 10Z" fill="#f6f3e8" stroke="currentColor"/><path d="M0 -22V6L-7 10Z" fill="currentColor"/><path d="M0 12V20M-20 0h7M13 0H20" stroke="currentColor"/></g></g>`
}
function wordWidth(s,size,face='Arial'){
 const c=wordWidth.ctx||(wordWidth.ctx=document.createElement('canvas').getContext('2d'));c.font='600 '+size+'px '+face;return c.measureText(s).width
}
function printName(p,x,y,small){
 const h=small?45:30,size=small?24:14;
 const text=p.name,fee=money(p.rent),space=small?24:16;
 const w=Math.ceil(wordWidth(text+'   '+fee,size)+space*2.15);
 const below=y<h+27,ty=below?y+25:y-h-25,tx=Math.min(925-w,Math.max(5,x-w*.5)),px=Math.max(tx+9,Math.min(tx+w-9,x));
 let svg=`<g class="nametag"><path d="M${px} ${below?ty:ty+h}L${x} ${y}" stroke="#1d2927" stroke-width="1.6"/><rect x="${tx}" y="${ty}" width="${w}" height="${h}" rx="2"/>
 <text style="font-size:${size}px" x="${tx+space*.75}" y="${ty+h*.67}" text-anchor="start">${esc(text)}</text><text class="rnote" style="font-size:${size}px" x="${tx+w-space*.75}" y="${ty+h*.67}" text-anchor="end">${fee}</text></g>`;
 return [svg,[tx-6,ty-7,tx+w+6,ty+h+6]]
}


'use strict';
// Geography is stored as projected coordinates. The Alaska and Hawaii insets use separate scales.
const atlasState={mode:'map',cap:30,people:1,region:'All regions',filter:'all',sort:'pop2025',dir:-1,text:'',shown:12};
const regions={'Northeast':'MA CT RI VT ME NH NY NJ PA','South':'DE MD DC VA WV KY NC TN SC GA FL AL MS AR LA TX OK','Midwest':'OH MI IN IL MO IA WI MN KS NE SD ND','West':'WA OR CA NV MT ID WY UT CO AZ NM AK HI'};
const A=atlasState, shares=p=>p.rent*1200/salary/A.people, limit=()=>salary*A.cap/1200;
let camera={x:465,y:260,k:1},atlasPlot=null,atlasMetric='income';
const sym={
 prev:'<path d="M19 12H5M11 5l-7 7 7 7"/>',next:'<path d="M5 12h14m-6-7 7 7-7 7"/>',upright:'<path d="M5 19 19 5M6 5h13v13"/>',
 map:'<path d="M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2zm6-2v15m8-12v15"/>',
 scatter:'<path d="M3 3v18h18"/><circle cx="8" cy="13" r="1.4"/><circle cx="16" cy="5" r="1.4"/><circle cx="18" cy="13" r="1.4"/><circle cx="12" cy="9" r="1.4"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
 minus:'<path d="M5 12h14"/>',
 focus:'<path d="M8 4H4v4m12-4h4v4M8 20H4v-4m12 4h4v-4"/><circle cx="12" cy="12" r="3"/>',
 shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c1 0 2-1 3-2.5M14 8c1-1.4 2-2 4-2h3m-3-3 3 3-3 3m0 6 3 3-3 3"/>',
 swap:'<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
 reset:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 .8 6"/>',
 sort:'<path d="M8 4v15m-4-4 4 4 4-4M16 20V5m-4 4 4-4 4 4"/>'
};
function regionPool(){return A.region==='All regions'?places:places.filter(p=>regions[A.region].split(' ').includes(p.state))}
function filtered(){
 let q=norm(A.text);
 return regionPool().filter(p=>(A.filter==='all'||(A.filter==='fit'?shares(p)<=A.cap:A.filter==='saved'?saved.includes(p.fips):shares(p)>A.cap))&&(!q||norm(label(p)).includes(q)||norm(p.full).includes(q)||norm(area(p)).includes(q)));
}
function tint(p){let v=shares(p)-A.cap;return inkScale[v<=-5?0:v<=0?1:v<=5?2:3]}
function bucket(v){return v<0?'over':'under'}
function priceDelta(p){let d=limit()-p.rent/A.people;return Math.abs(d)<.5?'Right at your limit':money(Math.abs(d))+' '+bucket(d)+' your limit'}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function stepCount(){return A.people===1?'Just me':A.people+' people'}
function makeSlider(id,title,v,lo,hi,step,format){
 return `<div class="adjust"><div><label for="${id}">${title}</label>${id==='payrange'?`<button class="numeric" data-action="pay" id="paytag" title="Type a salary">${money(v)}${icon('edit',14)}</button>`:`<b id="captag">${format(v)}</b>`}</div><input type="range" id="${id}" min="${lo}" max="${hi}" step="${step}" value="${v}" aria-label="${title}"></div>`
}
function settleRange(el,v){
 el.value=v;el.style.setProperty('--pct',((+el.value-el.min)/(el.max-el.min)*100)+'%');
}
function budgetControls(){
 return `<section class="budgetbar" aria-label="Rent budget">
 ${makeSlider('payrange','Annual pay',salary,Math.min(salary,15000),Math.max(250000,salary),500,money)}
 ${makeSlider('caprange','Rent limit',A.cap,10,60,1,n=>n+'%')}
 <div class="splitbox"><span>Split rent</span><div class="steps"><button data-step="-1" aria-label="One fewer person">${icon('minus',16)}</button><b id="peoplelabel">${stepCount()}</b><button data-step="1" aria-label="One more person">${icon('plus',16)}</button></div></div>
 <div class="capbox"><div><span>Monthly limit</span><b id="capvalue">${money(limit())}</b></div><button class="clear" data-action="budgetreset" title="Reset budget" aria-label="Reset budget">${icon('reset',16)}</button></div></section>`
}
function makeAtlas(){
 return `<div class="atlas">
 <h1 class="srOnly">U.S. rent atlas</h1>
 <section class="layout" id="maprow">
 <div class="viz">
 <div class="viztop">
 <div class="viewmodes" aria-label="View">${[['map','Map'],['scatter','Plot'],['list','List']].map(([k,n])=>`<button data-mode="${k}" aria-pressed="${A.mode===k}">${icon(k,17)}${n}</button>`).join('')}</div>
 <div class="inlinefilter"><select id="region" aria-label="Region">${['All regions',...Object.keys(regions)].map(n=>`<option ${A.region===n?'selected':''}>${n}</option>`).join('')}</select>${icon('down',15)}</div>
 <button id="lucky" data-action="lucky" title="Pick a different place" aria-label="Pick a different place">${icon('shuffle',17)}<span>Surprise me</span></button>
 </div><div id="surface"></div>
 <div class="mapkey"><div id="legendline"></div><button id="matchline" data-action="inbudget" title="See places in budget" aria-live="polite"></button></div></div>
 ${budgetControls()}
 <aside id="selected" class="placecard" aria-label="Selected place"></aside></section>
 <section id="directory" class="wrap"><div class="listtop"><h2>${A.mode==='list'?'Cities and towns':'All places'} <span id="nresults"></span></h2>
 <div class="listtools"><label class="shortfilter">${icon('search',17)}<input id="narrow" value="${esc(A.text)}" type="search" placeholder="Filter places" aria-label="Filter places"></label>
 <div class="inlinefilter"><select aria-label="Budget filter" id="which">${[['all','All budgets'],['fit','In budget'],['over','Over budget'],['saved','Saved places']].map(([k,n])=>`<option value="${k}" ${A.filter===k?'selected':''}>${n}</option>`).join('')}</select>${icon('down',15)}</div><button class="download" data-action="listcsv" aria-label="Export filtered places" title="Export filtered places">${icon('export',18)}<span>CSV</span></button></div></div>
 <div id="listdata" tabindex="0" role="region" aria-label="Place data. Scroll sideways for more columns."></div><div id="listfoot"></div></section>
 <div class="fineprint wrap">Rent and household income come from the 2020–24 American Community Survey. Rent includes utilities. <button class="link" data-action="sources">How the numbers work</button></div>
 </div>`
}
function side(){
 const p=town,s=shares(p),room=p.rent/A.people,fullState=p.full.split(', ').at(-1);
 $('#selected').innerHTML=`<div class="picture">${artwork(p)}<button class="photoSave" title="Bookmark ${p.name}" aria-label="${saved.includes(p.fips)?'Unsave':'Save'} ${p.name}" data-pin="${p.fips}" aria-pressed="${saved.includes(p.fips)}">${icon('bookmark',20,saved.includes(p.fips))}</button></div>
 <div class="pcbody">
 <div class="pcintro">
 <div class="placenav"><span>${esc(fullState)}</span><div><button data-neighbor="-1" title="Previous place" aria-label="Previous place">${icon('prev',17)}</button><button data-neighbor="1" title="Next place" aria-label="Next place">${icon('next',17)}</button></div></div>
 <h2 class="${p.name.length>16?'long':''}"><a href="${profile(p)}">${esc(p.name)}</a></h2>
 <p class="subline">${p.name==='New York'?'New York City':area(p)}<span aria-hidden="true"> · </span>${num(p.pop2025)} residents</p></div>
 <div class="rentblock">
 <div class="rentry"><span>Median rent <span class="vintage">2020–24</span></span><b>${money(p.rent)}<small> / mo</small></b></div>
 <div class="rentry splitshare" ${A.people===1?'hidden':''}><span>Your share</span><b id="pershare">${money(room)}</b></div>
 <div class="rentry takes"><span>Share of pay</span><b id="rate">${pct(s)}</b></div>
 <div class="ruler" aria-hidden="true"><i id="fillbar"></i><i id="rulertick"></i></div>
 <div id="overunder"></div></div>
 <div class="cardbuttons"><a class="btn primary" href="${profile(p)}">View profile ${icon('upright',17)}</a><button data-action="addcompare" class="btn">${icon('compare',16)} Compare</button></div>
 </div>`;
 updateSide()
}
function updateSide(){
 const p=town,s=shares(p);
 $('#rate').textContent=pct(s);$('#pershare').textContent=money(p.rent/A.people);$('.splitshare').hidden=A.people===1;
 $('#fillbar').style.width=Math.min(s,100)+'%';$('#rulertick').style.left=A.cap+'%';
 $('#overunder').textContent=priceDelta(p);let color=s>A.cap?'#b53a1a':'#176047';$('#overunder').style.color=color;$('#fillbar').style.background=color;
 $('.ruler').title=pct(s)+' of pay · '+A.cap+'% limit';
}

function mountAtlas(){
 $('#region').onchange=e=>{A.region=e.target.value;A.shown=12;let pool=regionPool();if(!pool.includes(town))town=pool.slice().sort((a,b)=>b.pop2025-a.pop2025)[0];rentOverride=null;$('#explore').href=profile(town);side();fitRegion();updateAtlas()};
 $('#which').onchange=e=>{A.filter=e.target.value;A.shown=12;directory()};
 $('#narrow').oninput=e=>{A.text=e.target.value;A.shown=12;directory()};
 $('#payrange').oninput=e=>{salary=+e.target.value;updateAtlas()};
 $('#caprange').oninput=e=>{A.cap=+e.target.value;updateAtlas()};
 side();mountViz();updateAtlas()
}
function updateAtlas(){
 const pool=regionPool(),before=pool.filter(p=>shares(p)<=A.cap).length;
 $('#matchline').innerHTML=`<b>${before} of ${pool.length}</b> places in budget ${icon('next',15)}`;
 $('.budgetbar').classList.toggle('largepay',salary>=1000000);$('#paytag').innerHTML=money(salary)+icon('edit',14);$('#captag').textContent=A.cap+'%';$('#capvalue').textContent=money(limit());$('#peoplelabel').textContent=stepCount();
 $$('[data-step]').forEach(b=>b.disabled=+b.dataset.step<0?A.people===1:A.people===5);
 $('#payrange').step=salary%500?1:500;settleRange($('#payrange'),salary);settleRange($('#caprange'),A.cap);
 $('#payrange').setAttribute('aria-valuetext',money(salary));$('#caprange').setAttribute('aria-valuetext',A.cap+' percent');
 updateSide();paintViz();directory()
}
const columns=[
 ['name','Place',p=>label(p),z=>label(z)],['pop2025','Population',p=>p.pop2025,z=>num(z)],['income','Median income',p=>p.income,z=>money(z)],['rent','Median rent',p=>p.rent,z=>money(z)],['ratio','Share of pay',shares,z=>pct(z)],['gap','Left in budget',p=>limit()-p.rent/A.people,n=>Math.abs(n)<.5?'$0':sign(n)+money(Math.abs(n))],['home','Home value',p=>p.home,z=>money(z)],['commute','Commute',p=>p.commute,n=>n+' min']
];
const directoryCols=[0,3,4,5,2,6,7,1].map(i=>columns[i]);
function ordered(){
 const r=columns.find(c=>c[0]===A.sort)[2];
 return filtered().sort((p,q)=>A.dir*(A.sort==='name'?r(p).localeCompare(r(q)):r(p)-r(q))||label(p).localeCompare(label(q)))
}
function directory(){
 let list=ordered(),n=A.mode==='list'?list.length:A.shown;
 $('#nresults').textContent=list.length;
 $('#listdata').innerHTML=!list.length?'<p class="nothing">No places match those filters. <button class="link" data-action="filtersreset">Clear filters</button></p>':
 `<table><thead><tr>${directoryCols.map(([k,n])=>`<th scope="col" ${A.sort===k?'aria-sort="'+(A.dir>0?'ascending':'descending')+'"':''}><button data-sort="${k}">${n}${A.sort===k?icon('down',13):icon('sort',13)}</button></th>`).join('')}<th>Save</th></tr></thead><tbody>${list.slice(0,n).map(p=>`<tr class="${p===town?'chosen':''}"><th scope="row"><a href="${profile(p)}">${label(p)}</a></th>${directoryCols.slice(1).map(([k,,v,f])=>`<td class="${k==='gap'?bucket(v(p)):''}">${f(v(p))}</td>`).join('')}<td><button data-pin="${p.fips}" aria-pressed="${saved.includes(p.fips)}" aria-label="Save ${label(p)}">${icon('bookmark',18,saved.includes(p.fips))}</button></td></tr>`).join('')}</tbody></table>`;
 $('#listfoot').innerHTML=list.length>n?`<button class="btn" data-action="moreplaces">Show ${Math.min(25,list.length-n)} more</button>`:'';$('#listfoot').hidden=list.length<=n
}
function locate(p,reveal=false){
 if(!p)return;
 if(town!==p)rentOverride=null;town=p;$('#explore').href=profile(p);
 if(!regionPool().includes(p)){A.region='All regions';$('#region').value=A.region;fitRegion()}
 if(reveal&&A.mode==='map'&&camera.k>1){let [x,y]=GEO.points[p.fips];camera.x=x;camera.y=y;clampCam()}
 side();updateAtlas();
 if(reveal&&window.innerWidth<800)$('#selected').scrollIntoView({block:'nearest'});
}
function fitRegion(){
 if(A.region==='All regions')camera={x:465,y:260,k:1};
 else {
 const ps=regionPool().map(p=>GEO.points[p.fips]);
 let xs=ps.map(a=>a[0]),ys=ps.map(a=>a[1]);
 const range=v=>Math.max(...v)-Math.min(...v),mid=v=>(Math.max(...v)+Math.min(...v))/2;
 camera={x:mid(xs),y:mid(ys),k:Math.min(780/(range(xs)+15),385/(range(ys)+15))};clampCam()
 }
}
function clampCam(){let c=camera;c.k=Math.max(1,Math.min(c.k,96));let w=465/c.k,h=260/c.k;c.x=Math.max(w,Math.min(930-w,c.x));c.y=Math.max(h,Math.min(520-h,c.y))}
function zoom(f,rx=.5,ry=.5){
 let c=camera,k=c.k;c.k=Math.max(1,Math.min(c.k*f,96));c.x+=(rx-.5)*930*(1/k-1/c.k);c.y+=(ry-.5)*520*(1/k-1/c.k);clampCam();paintViz()
}


// Atlas and scatterplot use the same selection, salary, rent share and filters.
function mountViz(){
 let list=A.mode==='list',map=A.mode==='map',v=$('#surface');
 $('.atlas').dataset.view=A.mode;
 $$('.viewmodes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===A.mode));
 $('#maprow').classList.toggle('listonly',list);
 $('#directory h2').firstChild.nodeValue=list?'Cities and towns ':'All places ';
 $('#lucky').hidden=list;
 if(list){v.innerHTML='';return}
 v.innerHTML=`<svg class="atlasplot" width="930" height="520" viewBox="0 0 930 520" aria-label="${map?'Rent map. Use plus and minus to zoom, or drag to move.':'Monthly rent by income or commute.'}" tabindex="0">
 ${map?baseSheet():''}
 <g id="axes"></g><g id="cities"></g><g id="labels"></g></svg><div class="hovercard" hidden></div>
 ${map?`<div class="camtools"><button data-zoom="2" aria-label="Zoom in">${icon('plus',19)}</button><button data-zoom=".5" aria-label="Zoom out">${icon('minus',19)}</button><button data-zoom="0" aria-label="Reset map" title="Reset map">${icon('focus',18)}</button></div>`:`<div class="inlinefilter axisselect"><select aria-label="Plot horizontal axis" id="xaxis">${[['income','Household income'],['commute','Mean commute'],['home','Home value']].map(([k,n])=>`<option value="${k}" ${atlasMetric===k?'selected':''}>${n}</option>`).join('')}</select>${icon('down',14)}</div>`}`;
 if(!map)$('#xaxis').onchange=e=>{atlasMetric=e.target.value;paintViz()};
 const svg=$('.atlasplot'),tip=$('.hovercard');let start=null;
 const pos=e=>{let r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 const nearest=e=>{let [x,y]=pos(e),dist=svg.clientWidth<500?24:13,hit;
 for(let {p,X,Y} of atlasPlot||[]){let d=Math.hypot(x*930-X,y*520-Y);if(d<dist){hit=p;dist=d}}
 return hit};
 svg.onpointerdown=e=>{if(e.button!==0)return;let [x,y]=pos(e);start={x,y,cx:camera.x,cy:camera.y,drag:false};svg.setPointerCapture?.(e.pointerId);tip.hidden=true};
 svg.onpointercancel=()=>{start=null};
 svg.onpointermove=e=>{
  let [x,y]=pos(e);
  if(start){if(Math.hypot((start.x-x)*930,(start.y-y)*520)>6)start.drag=true;
   if(start.drag&&map&&camera.k>1){camera.x=start.cx+(start.x-x)*930/camera.k;camera.y=start.cy+(start.y-y)*520/camera.k;clampCam();paintViz()}return}
  const p=nearest(e);svg.style.cursor=p?'pointer':map&&camera.k>1?'grab':'default';if(!p){tip.hidden=true;return}
  tip.innerHTML=`<b>${label(p)}</b><span>${money(p.rent)} rent · ${pct(shares(p))} of pay</span>${map?'':`<span>${$('#xaxis').selectedOptions[0].text} · ${atlasMetric==='commute'?p.commute+' min':money(p[atlasMetric])}</span>`}`;tip.hidden=false;tip.style.left=Math.max(3,Math.min(svg.clientWidth-tip.offsetWidth-3,svg.clientWidth*x+12))+'px';tip.style.top=Math.max(2,svg.clientHeight*y-tip.offsetHeight-9)+'px'
 };
 svg.onpointerup=e=>{let p=nearest(e),select=start&&!start.drag;start=null;tip.hidden=true;if(select&&p){if(map&&camera.k<9&&atlasPlot.filter(o=>Math.hypot(o.X-pos(e)[0]*930,o.Y-pos(e)[1]*520)<14).length>=3)camera.k=Math.min(12,camera.k*3.5);locate(p,true)}};
 svg.onpointerleave=()=>tip.hidden=true;
 if(map){
  svg.ondblclick=e=>{let [x,y]=pos(e);zoom(2,x,y)};
  svg.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey){e.preventDefault();zoom(e.deltaY>0?.83:1.2,...pos(e))}},{passive:false});
  svg.onkeydown=e=>{if(['+','=','-','0'].includes(e.key)){e.preventDefault();if(e.key==='0')fitRegion();zoom(e.key==='0'?1:e.key==='-'?.5:2)}else if(e.key.startsWith('Arrow')){e.preventDefault();camera.x+=({ArrowLeft:-90,ArrowRight:90}[e.key]||0)/camera.k;camera.y+=({ArrowUp:-65,ArrowDown:65}[e.key]||0)/camera.k;clampCam();paintViz()}}
 }
}
function paintViz(){
 if(A.mode==='list'||!$('.atlasplot'))return;
 const map=A.mode==='map',pool=regionPool(),{x,y,k}=camera,compact=$('.atlasplot').clientWidth<511;
 let X,Y,axes='';
 if(map){
  X=p=>(GEO.points[p.fips][0]-x)*k+465;Y=p=>(GEO.points[p.fips][1]-y)*k+260;
  $('.texture').style.opacity=Math.max(0,Math.min(1,(8-k)/4));$('#states').setAttribute('transform',`translate(${465-x*k},${260-y*k}) scale(${k})`);
  $$('[data-zoom]').forEach(b=>b.disabled=(b.dataset.zoom==='2'&&k>=96)||(b.dataset.zoom==='.5'&&k<=1));
  if(k===1)axes=engraving();
 }else{
  let step=atlasMetric==='commute'?10:atlasMetric==='income'?50000:500000,max=Math.ceil(Math.max(...pool.map(p=>p[atlasMetric]))/step)*step;
  let top=Math.ceil(Math.max(...pool.map(p=>p.rent))/500)*500;
  let ticks=t=>atlasMetric==='commute'?t:t>=1000000?'$'+(t/1e6)+'m':t?'$'+(t/1000)+'k':'$0';
  X=p=>91+790*p[atlasMetric]/max;Y=p=>450-p.rent/top*375;
  for(let v=0;v<=top;v+=compact||top>=3500?1000:500){let y=Y({rent:v});axes+=`<path d="M91 ${y}H881" stroke="#d7e3e0"/><text x="76" y="${y+5}" text-anchor="end">${money(v)}</text>`}
  for(let v=0;v<=max;v+=step){let x=91+790*v/max;axes+=`<path d="M${x} 75V450" stroke="#d7e3e0"/><text x="${x}" y="479" text-anchor="middle">${ticks(v)}</text>`}
  axes+=`<text x="92" y="48">Median monthly rent</text><text x="485" y="510" text-anchor="middle">${atlasMetric==='commute'?'Mean commute (minutes)':atlasMetric==='income'?'Median household income':'Median home value'}</text>`;
  if(limit()*A.people<top){let z=Y({rent:limit()*A.people});axes+=`<path d="M91 ${z}H881" stroke="#153741" stroke-dasharray="6 4" stroke-width="2"/><text class="capline" x="875" y="${z-8}" text-anchor="end">${money(limit()*A.people)} limit</text>`}
 }
 $('#axes').innerHTML=axes;
 const list=pool.map(p=>({p,X:X(p),Y:Y(p)})).filter(o=>o.X>=0&&o.X<=930&&o.Y>=0&&o.Y<=520).sort((a,b)=>a.p.pop2025-b.p.pop2025);
 atlasPlot=list;
 let dots='',texts='',ring='',cur=list.find(e=>e.p===town);
 const nametags=['Denver','Seattle','Portland','San Francisco','Chicago','New York','Los Angeles','Houston','Dallas','Minneapolis','Atlanta','Miami','Phoenix','Boston','Charlotte','Lincoln','Kansas City','Detroit','Washington','Cleveland','Las Vegas','Salt Lake City','Philadelphia','San Diego','Pittsburgh','Indianapolis','Oklahoma City','Nashville','St. Louis','Orlando','Austin','Portsmouth','Savannah','Memphis','Virginia Beach','Anchorage','Honolulu'];
 let blocked=[compact?[834,252,930,520]:[879,359,930,520]],nLabels=0;if(map&&k===1)blocked.push([27,25,76,101],[10,209,112,248],[780,299,927,345]);
 for(let {p,X:x,Y:y} of list){
  let r=(p===town?7.2:Math.min(7.5,4.6+Math.log10(p.pop2025/30000+1)*1.19))*(compact?1.42:1);
  let dot=`<circle cx="${x}" cy="${y}" r="${r}" fill="${tint(p)}" stroke="#fffcf4" stroke-width="1.25"/>`;
  if(p===town)ring=`<circle cx="${x}" cy="${y}" r="${compact?16:11.4}" stroke="#1d2927" stroke-width="2.4" fill="#fffdf3"/>${dot}`;else dots+=dot;
 }
 if(cur){
  const [stub,bounds]=printName(town,cur.X,cur.Y,compact); texts+=stub;blocked.push(bounds);
 }
 if(map)for(let {p,X:x,Y:y} of [...list].sort((a,b)=>k===1?nametags.indexOf(a.p.name)-nametags.indexOf(b.p.name):b.p.pop2025-a.p.pop2025)){
  if(p===town||k===1&&p.name==='Portland'&&p.state==='ME'||k===1&&!nametags.includes(p.name)||nLabels>=(compact?(k===1?6:10):(k===1?14:22)))continue;
  let w=wordWidth(p.name,compact?24:14),h=compact?27:17;
  for(let [l,t] of [[x+11,y-h/2],[x-w-11,y-h/2],[x-w/2,y+16],[x-w/2,y-h-10]]){
   if(l<10||l+w>921||t<3||t+h>513||blocked.some(([a,b,c,d])=>l<c&&l+w>a&&t<d&&t+h>b)||list.some(o=>o.X>l-8&&o.X<l+w+8&&o.Y>t-6&&o.Y<t+h+6))continue;
   texts+=`<text class="cityname" x="${l}" y="${t+(compact?22:13)}">${p.name}</text>`;blocked.push([l-10,t-12,l+w+10,t+h+12]);nLabels++;break
  }
 }
 $('#cities').innerHTML=dots;
 const capText=$('#axes .capline');
 if(capText){$('#cities').appendChild(capText)}
 $('#labels').innerHTML=texts+ring;
 $('#legendline').innerHTML=`<b>Rent / pay</b><div>${inkScale.map((c,i)=>`<span><i style="background:${c}"></i>${[`≤${A.cap-5}%`,`${A.cap-5}–${A.cap}%`,`${A.cap}–${A.cap+5}%`,`>${A.cap+5}%`][i]}</span>`).join('')}</div>`
}
function atlasAction(b){
 const d=b.dataset;
 if(d.neighbor){
    const set=regionPool();locate(set[(set.indexOf(town)+set.length+Number(d.neighbor))%set.length],true);$('#selected [data-neighbor="'+d.neighbor+'"]').focus({preventScroll:true});return
 }
 if(d.action==='inbudget'){A.text='';A.filter='fit';$('#which').value='fit';$('#narrow').value='';A.mode='list';mountViz();updateAtlas();$('#directory').scrollIntoView({block:'start'});return}
 if(d.pin){save(d.pin);if(page==='atlas'){side();directory()}return}
 if(d.mode){A.mode=d.mode;mountViz();updateAtlas();return}
 if(d.step){A.people=Math.max(1,Math.min(5,A.people+Number(d.step)));updateAtlas();return}
 if(d.zoom){if(+d.zoom){let obj=atlasPlot.find(o=>o.p===town);if(+d.zoom>1&&obj&&camera.k===1){camera.k=2;[camera.x,camera.y]=GEO.points[town.fips];clampCam();paintViz()}else zoom(+d.zoom)}else{fitRegion();paintViz()}return}
 if(d.sort){A.dir=A.sort===d.sort?-A.dir:d.sort==='name'?1:-1;A.sort=d.sort;directory();$('#listdata [data-sort="'+A.sort+'"]').focus({preventScroll:true});return}
 if(d.action==='moreplaces'){A.shown+=25;directory()}
 if(d.action==='lucky'){let pool=regionPool().filter(p=>p!==town);locate(pool[Math.floor(Math.random()*pool.length)],true)}
 if(d.action==='budgetreset'){salary=85000;A.cap=30;A.people=1;$('#payrange').max=250000;$('#payrange').min=15000;updateAtlas()}
 if(d.action==='filtersreset'){A.region='All regions';A.filter='all';A.text='';fitRegion();render()}
 if(d.action==='listcsv'){csv([directoryCols.map(c=>c[1]).concat(['Your income','People splitting rent','Limit (%)','Source']),...ordered().map(p=>directoryCols.map((c,i)=>['ratio','gap'].includes(c[0])?+c[2](p).toFixed(2):c[2](p)).concat([salary,A.people,A.cap,p.url]))],'places')}
}


let destIndex=1,moveRent={},payChange=5000;
const customRent=p=>moveRent[p.fips]??p.rent;
function movePanel(){
 if(compare.length<2)return `<p class="insight">Choose a second place to work out how much of a raise you’d need to cover the rent.</p>`;
 if(destIndex>=compare.length)destIndex=1;
 let a=compare[0],b=compare[destIndex];
 return `<section class="move">
 <div class="heading"><h2>Would the raise cover the extra rent?</h2><button class="link" data-action="resetoffer">Reset</button></div>
 <div class="moveinner"><div>
 <div class="journey"><strong>${label(a)}</strong><button data-action="switchmove" title="Swap places" aria-label="Swap places">${icon('swap')}</button>
 <div class="inlinefilter"><select id="dest" aria-label="New place">${compare.slice(1).map((p,i)=>`<option value="${i+1}" ${p===b?'selected':''}>${label(p)}</option>`).join('')}</select>${icon('down',16)}</div></div>
 <div class="moveRents">${[a,b].map((p,i)=>`<label>${i?'New':'Current'} rent per month<span>$<input type="text" inputmode="numeric" aria-label="Monthly rent in ${label(p)}" data-cost="${p.fips}" value="${num(customRent(p))}" maxlength="7"></span></label>`).join('')}</div>
 <div class="adjust"><div><label for="raise">Change in annual pay</label><button class="numeric" data-action="typeoffer" id="offerfigure"></button></div>
 <input id="raise" type="range" min="-30000" max="50000" value="${payChange}" step="250"></div></div>
 <div class="difference" aria-live="polite"><h3>Monthly change after rent, before tax</h3><strong id="netgain"></strong><p id="story"></p><div class="break"><span>Annual pay to break even</span><b id="even"></b></div></div></div>
 <p class="caption">Starting pay <button class="link" data-action="pay">${money(salary)} ${icon('edit',14)}</button>. The rents start at local medians. Enter your own share if you split a lease. Taxes, moving costs and other bills are excluded.</p></section>${moveDetailPanel()}`
}
function mountMove(){
 mountMoveDetail();
 if(!$('#raise'))return;
 $('#raise').oninput=e=>{payChange=+e.target.value;updateMove()};
 $('#dest').onchange=e=>{destIndex=+e.target.value;render()};
 $$('[data-cost]').forEach(i=>{
  i.oninput=()=>{let v=i.value.replace(/\D/g,'').slice(0,6);i.value=v;if(v!==''){moveRent[i.dataset.cost]=+v;updateMove()}};
  i.onblur=()=>{i.value=num(customRent(get(i.dataset.cost)))};
  i.onfocus=()=>i.select();i.onkeydown=e=>{if(e.key==='Enter')i.blur()}
 });updateMove()
}
function updateMove(){
 trip=[compare[0],compare[destIndex]];
 const a=compare[0],b=compare[destIndex],gap=customRent(b)-customRent(a),raw=payChange/12-gap,yr=gap*12;
 $('#raise').min=Math.max(-salary,Math.min(-30000,payChange));$('#raise').max=Math.max(50000,payChange);$('#raise').step=payChange%250||salary%250?1:250;
 settleRange($('#raise'),payChange);
 $('#offerfigure').innerHTML=sign(payChange)+money(Math.abs(payChange))+icon('edit',14);
 $('#netgain').textContent=(Math.abs(raw)<.5?'':sign(raw))+money(Math.abs(raw));
 $('#netgain').style.color=raw<-.49?'#b33d20':'#09695f';
 $('#story').textContent=gap===0?'Rent is the same in both places.':gap>0?`You’d pay ${money(gap)} more each month in ${b.name}. That’s ${money(yr)} a year.${payChange>0&&payChange<yr?' The raise falls '+money(yr-payChange)+' short.':''}`:`You’d save ${money(-gap)} a month on rent in ${b.name}, or ${money(-yr)} a year.`;
 $('#even').textContent=money(Math.max(0,salary+yr));updateMoveDetail()
}
function doMove(d){
 if(d.action==='switchmove'){let c=compare.slice();[c[0],c[destIndex]]=[c[destIndex],c[0]];go(compareUrl(c))}
 if(d.action==='resetoffer'){payChange=5000;moveRent={};render()}
 if(d.action==='typeoffer'){
 dialog('Annual pay in the new job',`<form id="moneyform"><p class="caption">Current annual pay is ${money(salary)} before taxes.</p><label class="amount">$<input type="number" value="${salary+payChange}" id="newval" aria-label="Annual pay in the new job" required min="0" max="9999999"></label><button class="btn primary">Apply</button></form>`);
 $('#newval').focus();$('#newval').select();$('#moneyform').onsubmit=e=>{e.preventDefault();payChange=+$('#newval').value-salary;modal.close();updateMove()}
 }
}
function why(){
 dialog('Why Marshfield?',`<div class="prose"><p>I grew up in Norwell, Massachusetts. Marshfield is a few miles down the road.</p><p>Marshfield’s median rent was ${money(findCity('Marshfield').rent)} a month in 2020–24. Boston’s was ${money(findCity('Boston').rent-findCity('Marshfield').rent)} more. How much of a raise would it take to make up the difference?</p><p>About eight in ten Marshfield households own their homes. Their incomes count toward the town’s median, too. That’s why Locality lets you try the numbers with your own pay.</p><p>Holden MacAvoy</p><button class="btn primary" data-action="storycompare">Compare Marshfield and Boston</button></div>`)
}

