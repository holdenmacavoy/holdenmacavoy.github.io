/* A dot is a place. Its horizontal position always uses the published value.
   The vertical offset only separates neighboring observations. */
(() => {
  'use strict';
  const measures = {
    rent: ['Median monthly rent', 'rent', '$', 'Gross rent includes utilities.'],
    home: ['Median home value', 'home value', '$', 'Home values cover owner-occupied homes.'],
    income: ['Median household income', 'household income', '$', 'Household income includes both homeowners and renters, in 2024 dollars.'],
    commute: ['Mean commute', 'commute', 'min', 'Commute times are one-way averages for people who travel to work.'],
    owner: ['Homeownership rate', 'homeownership rate', '%', 'The homeownership rate is the share of occupied housing units in which the owner lives.'],
    perCapita: ['Per capita income', 'per capita income', '$', 'Per capita income is in 2024 dollars.'],
    growth: ['Population growth', 'population growth', '%', 'Population change runs from the adjusted April 2020 base through July 2025.']
  };
  let measure = 'rent', sample = 'all', observer;
  const unit = () => measures[measure][2];
  const valueLabel = v => unit()==='$' ? money(v) : v.toFixed(1)+(unit()==='min'?' min':'%');
  const regionFor = p => Object.keys(regions).find(name=>regions[name].split(' ').includes(p.state));
  function suffix(n) {
    return n%100>=11 && n%100<=13 ? 'th' : ({1:'st',2:'nd',3:'rd'})[n%10] || 'th';
  }
  function groupFor(p) {
    if(sample==='all')return places.slice();
    if(sample==='region')return places.filter(t=>regionFor(t)===regionFor(p));
    const distance=t=>Math.abs(t.pop2025-p.pop2025);
    return [p,...places.filter(t=>t!==p).sort((a,b)=>distance(a)-distance(b)||label(a).localeCompare(label(b))).slice(0,24)];
  }
  function axis(low,high,width) {
    const target=Math.max(3,Math.floor(width/110));
    const delta=(high-low||1)/target;
    const scale=10**Math.floor(Math.log10(delta));
    const step=scale*[1,2,2.5,5,10].find(v=>v*scale>=delta);
    let start=Math.floor(low/step)*step,end=Math.ceil(high/step)*step;
    if(end===start)end+=step;
    const ticks=[];
    for(let i=start;i<end+.5*step;i+=step)ticks.push(i);
    // Trim empty margins without moving observations to rounded grid points.
    if(low-start>step*.42){ticks.shift();start=low-step*.10}
    if(end-high>step*.42){ticks.pop();end=high+step*.10}
    return {start,end,ticks};
  }
  function tickLabel(n) {
    if(unit()==='$')return n>=1e6?'$'+n/1e6+'m':n>=10000?'$'+n/1000+'k':money(n);
    return n+(unit()==='min'?' min':'%');
  }
  function pack(data,gap) {
    let first=0,tallest=0;
    for(let i=0;i<data.length;i++){
      const d=data[i];
      while(first<i && d.x-data[first].x>=gap)first++;
      // Each existing point excludes a vertical interval at this exact x.
      const blocked=[];
      for(let j=first;j<i;j++){
        const other=data[j],dy=Math.sqrt(Math.max(0,gap*gap-(d.x-other.x)**2));
        blocked.push([other.y-dy,other.y+dy]);
      }
      d.y=0;
      for(const [a,b] of blocked.sort((v,w)=>v[0]-w[0])){
        if(a>d.y)break;
        if(b>d.y)d.y=b;
      }
      tallest=Math.max(tallest,d.y);
    }
    return tallest;
  }
  window.rankView = function rankView(p) {
    const options=Object.entries(measures).map(([key,v])=>`<option value="${key}" ${key===measure?'selected':''}>${v[0]}</option>`).join('');
    return `<section class="rk" data-fips="${p.fips}" aria-labelledby="rk-title">
      <div class="rk-top">
        <div class="rk-measure"><h2 id="rk-title"></h2>${icon('down',18)}
          <select aria-label="Measure to rank" id="rk-measure">${options}</select>
        </div>
        <div class="rk-tabs" role="group" aria-label="Places to include">
          <button data-rk="all">All ${places.length} places</button>
          <button data-rk="region">${regionFor(p)}</button>
          <button data-rk="size">Similar size</button>
        </div>
      </div>
      <div class="rk-main">
        <div class="rk-readout" aria-live="polite" aria-atomic="true"></div>
        <div class="rk-plot" role="slider" tabindex="0" aria-valuemin="1" aria-describedby="rk-instructions" aria-orientation="horizontal">
          <svg aria-hidden="true" width="100%"><g class="rk-axis"></g><g class="rk-dots"></g><g class="rk-mark"></g></svg>
        </div>
      </div>
      <div class="rk-foot">
        <div><span class="rk-caption"></span> <button class="rk-info">How ranks work</button></div>
        <span class="rk-hint">Select a dot to open a profile.</span>
        <span class="srOnly" id="rk-instructions">Use the left and right arrows to inspect places from lowest to highest. Press Enter for a profile or Escape to return to ${esc(label(p))}.</span>
      </div>
    </section>`;
  };

  window.mountRanks = function mountRanks() {
    if(observer)observer.disconnect();
    const el=document.querySelector('.rk');
    if(!el)return;
    const p=get(el.dataset.fips);
    const find=s=>el.querySelector(s);
    const box=find('.rk-plot'),chart=box.querySelector('svg');
    const tabs=[...el.querySelectorAll('[data-rk]')];
    let data,current,selected,width=0,radius,baseY;
    function update() {
      const old=data&&new Map(data.map(d=>[d.place,d]));
      const members=groupFor(p).sort((a,b)=>a[measure]-b[measure]||label(a).localeCompare(label(b)));
      data=members.map((place,i)=>({place,val:place[measure],i}));
      // Assign from the high end. For 10, 9, 9, 7 the ranks are 1, 2, 2, 4.
      for(let i=data.length-1;i>=0;i--){
        const next=data[i+1];
        data[i].rank=next&&data[i].val===next.val?next.rank:data.length-i;
      }
      current=selected=data.find(d=>d.place===p);
      const n=data.length,mid=(data[Math.floor((n-1)/2)].val+data[Math.floor(n/2)].val)/2;
      const ties=data.filter(d=>d!==current&&d.val===current.val);
      const exact=unit()==='$'?'$'+mid.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(mid)?0:2,maximumFractionDigits:2}):
        +mid.toFixed(2)+(unit()==='min'?' min':'%');
      const group=sample==='size'?('24 closest by population plus '+p.name):n+' '+(sample==='region'?regionFor(p)+' places':'places in this atlas');
      const kind=measure==='commute'?'longest commute':measure==='growth'?'fastest growth':'highest '+measures[measure][1];
      const tieNote=ties.length===1?`Tied with <a href="${compareUrl([p,ties[0].place])}" aria-label="Compare ${esc(label(p))} and ${esc(label(ties[0].place))}">${esc(label(ties[0].place))}</a>`:ties.length?`Tied with ${ties.length} other places`:'';
      const medianText=`Group median <b>${exact}</b>`;
      find('#rk-title').textContent=measures[measure][0];
      box.setAttribute('aria-label',measures[measure][0]+' by place');
      box.setAttribute('aria-valuemax',n);
      tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rk===sample)));
      find('.rk-readout').innerHTML=`<div class="rk-place"><strong>${current.rank}<sup>${suffix(current.rank)}</sup></strong><span>of ${n}</span></div>
        <div class="rk-copy"><p>Ranked by ${kind}</p>
        ${tieNote?'<p>'+tieNote+'</p>':''}<p>${medianText}</p></div>`;
      find('.rk-caption').textContent=(measure==='growth'?'Census population estimates, 2020–25':'2020–24 ACS')+' · '+group+'.';
      draw();
      // Keep each point's identity as the user changes the measure.
      if(old&&box.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const dots=find('.rk-dots').children;
        for(const d of data){
          const prev=old.get(d.place);
          if(!prev||d===current)continue;
          const shift=`translate(${prev.x-d.x}px,${d.y-prev.y}px)`;
          dots[d.i].animate([{transform:shift},{transform:'translate(0,0)'}],{duration:340,easing:'cubic-bezier(.19,.8,.35,1)'});
        }
      }
    }
    function draw(){
      width=box.clientWidth;
      if(!width)return;
      const narrow=width<490, pad=narrow?23:30;
      const {start,end,ticks}=axis(data[0].val,data.at(-1).val,width);
      const scale=v=>pad+(width-2*pad)*(v-start)/(end-start);
      data.forEach(d=>d.x=scale(d.val));
      let gap=Math.min(data.length<80?19:16,Math.max(9,Math.sqrt(width*120/data.length)*.65));
      const maxHeight=narrow?150:156;
      let tallest;
      do {
        tallest=pack(data,gap);
        if(tallest<=maxHeight||gap<=3.9)break;
        gap-=.35;
      }while(true);
      radius=gap*.423;
      baseY=Math.max(105,Math.ceil(tallest)+44);
      const h=baseY+38;
      chart.setAttribute('viewBox',`0 0 ${width} ${h}`);
      chart.setAttribute('height',h);
      find('.rk-axis').innerHTML=ticks.map(t=>`<line x1="${scale(t)}" x2="${scale(t)}" y1="35" y2="${baseY+13}"/><text x="${scale(t)}" y="${baseY+32}">${tickLabel(t)}</text>`).join('')+`<path d="M${pad} ${baseY+12}H${width-pad}"/>`;
      find('.rk-dots').innerHTML=data.map(d=>`<circle cx="${d.x}" cy="${baseY-d.y}" r="${radius}" class="${d===current?'rk-home':''}" data-rk-id="${d.place.fips}"/>`).join('');
      mark(selected);
    }
    function mark(d){
      selected=d;
      const x=d.x,y=baseY-d.y,active=d===current;
      const name=label(d.place), amount=valueLabel(d.val);
      box.setAttribute('aria-valuenow',d.i+1);
      box.setAttribute('aria-valuetext',name+', '+amount+', rank '+d.rank+' of '+data.length);
      const marker=find('.rk-mark');
      marker.innerHTML=`<path/><circle cx="${x}" cy="${y}" r="${radius+1.6}"/><text y="19">${esc(name)}<tspan dx="8">${amount}</tspan></text>`;
      marker.classList.toggle('rk-away',!active);
      const text=marker.querySelector('text'),w=text.getComputedTextLength();
      const center=Math.min(width-w/2-3,Math.max(w/2+3,x));
      text.setAttribute('x',center);
      const tip=Math.min(center+w/2-3,Math.max(center-w/2+3,x));
      marker.querySelector('path').setAttribute('d',`M${tip},26 L${x},38 V${y}`);
    }
    function nearest(e){
      const r=chart.getBoundingClientRect();
      const x=e.clientX-r.left,y=e.clientY-r.top;
      let match=null,dist=e.pointerType==='touch'?22:Math.max(10,radius+4);
      for(const d of data){
        const delta=Math.hypot(d.x-x,baseY-d.y-y);
        if(delta<dist){match=d;dist=delta}
      }
      return match;
    }
    const show=d=>{if(d!==selected)mark(d)};
    const reset=()=>show(current);
    const open=d=>{if(d!==current)go(profile(d.place))};
    let down,dragged=false;
    box.onpointerdown=e=>{
      if(e.button!==0)return;
      dragged=false;
      down={x:e.clientX,y:e.clientY};
      const d=nearest(e);if(d)show(d);
    };
    box.onpointermove=e=>{
      const d=nearest(e);
      if(d||e.pointerType==='mouse')show(d||current);
      box.style.cursor=d&&d!==current?'pointer':'default';
    };
    box.onpointerleave=()=>{down=null;if(document.activeElement!==box)reset()};
    box.onpointercancel=()=>{down=null;reset()};
    box.onpointerup=e=>{
      dragged=down&&Math.hypot(down.x-e.clientX,down.y-e.clientY)>=6;
      down=null;
    };
    box.onclick=e=>{
      const id=e.target.dataset.rkId;
      const d=id?data.find(item=>item.place.fips===id):nearest(e);
      if(d&&!dragged)open(d);
      dragged=false;
    };
    box.onblur=reset;
    box.onkeydown=e=>{
      const keys={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10,Home:-data.length,End:data.length};
      if(e.key==='Enter'||e.key===' '){e.preventDefault();open(selected);return}
      if(e.key==='Escape'){reset();return}
      if(!Object.hasOwn(keys,e.key))return;
      e.preventDefault();
      show(data[Math.max(0,Math.min(data.length-1,selected.i+keys[e.key]))]);
    };
    tabs.forEach(b=>b.onclick=()=>{sample=b.dataset.rk;update()});
    find('#rk-measure').onchange=e=>{measure=e.target.value;update()};
    find('.rk-info').onclick=()=>dialog('How ranks work',`<div class="prose"><p>Each dot represents one city or town. Its position from left to right shows ${measures[measure][1]}. Dots stack where the values are close together. ${measures[measure][3]}</p>
      <p>Rank 1 is the highest estimate. Tied places share a rank. The group median is the middle observation or the average of the middle two. A small town counts just as much as a large city.</p>
      <p>“${regionFor(p)}” limits the sample to that Census region. “Similar size” keeps ${esc(p.name)} and the 24 places closest in population, using July 2025 estimates.</p>
      <p>These ranks only cover the selected places in Locality. Small differences can fall within the survey’s margin of error.</p><button class="link" data-action="sources">View sources</button></div>`);
    update();
    if(typeof ResizeObserver!=='undefined'){
      observer=new ResizeObserver(()=>{
        if(!el.isConnected){observer.disconnect();return}
        if(width!==box.clientWidth)draw();
      });
      observer.observe(box);
    }
  };
})();
