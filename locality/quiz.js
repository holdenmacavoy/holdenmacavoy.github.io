'use strict';
const quiz={pairs:[],guesses:[],round:0};
const chooseOne=rows=>rows[Math.floor(Math.random()*rows.length)];
const correctAt=i=>Number(quiz.pairs[i][1].rent>quiz.pairs[i][0].rent);
function deal(first){
 const used=new Set();
 quiz.round=0;quiz.guesses=[];
 quiz.pairs=[[410,850],[300,580],[200,370],[125,250],[55,140]].map(([lo,hi],i)=>{
   const pool=places.filter(p=>!used.has(p));
   const familiar=pool.filter(p=>p.pop2025>140000||saved.includes(p.fips));
   let a=!i&&first?first:chooseOne(familiar);
   const matches=pool.filter(p=>p!==a&&p.state!==a.state&&Math.abs(p.rent-a.rent)>=lo&&Math.abs(p.rent-a.rent)<=hi);
   const widelyKnown=matches.filter(p=>p.pop2025>110000);
   let b=chooseOne(widelyKnown.length?widelyKnown:matches.length?matches:pool.filter(p=>Math.abs(p.rent-a.rent)>50));
   used.add(a);used.add(b);return Math.random()>.5?[a,b]:[b,a]
 })
}
function miniMap(p,j){
 return `<svg class="mini" width="410" height="165" viewBox="0 0 410 165" aria-hidden="true"><path id="shape${j}" d="${GEO.paths[p.state]}" fill-rule="evenodd"/><g class="target"><circle r="12" fill="currentColor" opacity=".19"/><circle r="6.5" fill="currentColor" stroke="#fff" stroke-width="2.5"/></g></svg>`
}
function quizView(){
 if(!quiz.pairs.length)deal(town);
 const i=quiz.round,pair=quiz.pairs[i],score=quiz.guesses.filter((v,j)=>v===correctAt(j)).length;
 const progress=`<div class="qprogress"><span>${i===5?'Final score':'Round '+(i+1)+' of 5'}</span><div>${quiz.pairs.map((_,j)=>`<i class="${quiz.guesses[j]===undefined?(i===j?'now':''):quiz.guesses[j]===correctAt(j)?'right':'wrong'}"></i>`).join('')}</div><b>${score} correct</b></div>`;
 if(i===5)return `<div class="wrap game">${progress}<h1>${score} out of 5</h1><div class="recap">${quiz.pairs.map((pair,j)=>{
   let a=pair[correctAt(j)],b=pair[1-correctAt(j)],hit=quiz.guesses[j]===correctAt(j);
   return `<a href="${compareUrl([a,b])}"><span class="${hit?'under':'over'}" aria-label="${hit?'Correct':'Missed'}">${icon(hit?'check':'close')}</span><span class="qresult"><b>${label(a)}</b> ${money(a.rent)}<small>${label(b)} · ${money(b.rent)}</small></span><span>${money(a.rent-b.rent)} more <small>per month</small></span>${icon('compare',17)}</a>`
 }).join('')}</div><div class="qnext"><button data-game="again" class="btn primary">Play again</button><a href="#atlas">Back to the map</a></div></div>`;
 const win=correctAt(i),pick=quiz.guesses[i],reveal=pick!==undefined,high=pair[win],low=pair[1-win],gap=high.rent-low.rent;
 return `<div class="wrap game">${progress}<h1>Where was rent higher?</h1>
 <p>Pick the place with the higher median monthly rent, including utilities.</p>
 <div class="qpair">${pair.map((p,j)=>`<button data-guess="${j}" class="choice ${reveal?(j===win?'hit':pick===j?'miss':''):''}" ${reveal?'disabled':''}>
 <span class="qtop">${reveal?(j===pick?'Your pick':j===win?'Higher rent':'Lower rent'):p.full.split(', ').at(-1)}</span>${miniMap(p,j)}
 <span class="qtitle">${label(p)}</span>
 ${reveal?`<b class="qamount">${money(p.rent)}<small> / month</small></b><span class="qbar"><i style="width:${p.rent/high.rent*100}%"></i></span>`:`<span class="qhint">${num(p.pop2025)} residents</span><span class="qbutton">Pick ${p.name}</span>`}
 </button>`).join('')}</div>
 ${reveal?`<div class="qanswer" role="status"><div><h2>${win===pick?'You got it.':'It was '+label(high)+'.'}</h2><p>Median rent in ${label(high)} was ${money(gap)} more a month than in ${label(low)}. That’s ${money(gap*12)} a year.</p></div><div class="qnext"><button class="btn primary" data-game="next">${i===4?'See results':'Next pair'} ${icon('down',16)}</button><a href="${compareUrl(pair)}">Compare the two</a></div></div>`:''}
 <p class="fineprint">These are Census estimates for 2020–24. Small differences can fall within the margin of error. <button class="link" data-action="sources">Sources</button></p></div>`
}
function mountQuiz(){
 const pair=quiz.pairs[quiz.round];
 $$('.choice').forEach((b,j)=>{
   const p=pair[j],path=b.querySelector('path'),rect=path.getBBox();
   const scale=Math.min(343/rect.width,150/rect.height),tx=205-(rect.x+rect.width/2)*scale,ty=82.5-(rect.y+rect.height/2)*scale;
   path.setAttribute('transform',`translate(${tx},${ty}) scale(${scale})`);
   const [x,y]=GEO.points[p.fips];
   b.querySelector('.target').setAttribute('transform',`translate(${x*scale+tx},${y*scale+ty})`);
   b.onclick=()=>{if(quiz.guesses.length!==quiz.round)return;quiz.guesses.push(j);render();$('[data-game]').focus({preventScroll:true})}
 });
 const next=$('[data-game]');
 if(next)next.onclick=()=>{if(next.dataset.game==='again')deal();else quiz.round++;render();scrollTo(0,0);($('.choice')||$('[data-game]')).focus({preventScroll:true})}
}

