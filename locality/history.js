;(function () {
  'use strict';
  const palette = ['#08685e', '#b64524', '#445d9a'];
  const playIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 1.7v12.6L14 8z"/></svg>';
  const pauseIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h3v12H3zm7 0h3v12h-3z"/></svg>';
  const cross = '<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path d="M5 5l10 10M5 15 15 5" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>';
  const formatChange = v => (Math.abs(v) < .05 ? '0.0%' : (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1) + '%');
  const regionName = p => regional(p, 'home').name;
  const regionKey = p => regional(p, 'home').url;
  const initialAreas = () => {
    const selection = [];
    for (const p of [town, ...compare, ...['Boston','San Diego','Marshfield','Chicago'].map(n => places.find(t => t.name === n))]) {
      if (p && !selection.some(q => regionKey(q) === regionKey(p))) selection.push(p);
      if (selection.length === 3) break;
    }
    return selection;
  };
  let dispose = null;
  window.historyPanel = function historyPanel(){
    return `<div class="wrap ep-time">
      <div class="ept-head"><h1>Have incomes kept up with home prices?</h1>
      <p>Each dot follows one region. It moves right when incomes rise and up when homes get more expensive.</p></div>
      <div class="ept-box">
        <div class="ept-controls">
          <div class="ept-start"><span>Start in</span>${[2000,2007,2019].map(year=>`<button type="button" data-ept-base="${year}" aria-pressed="${year===2000}">${year}</button>`).join('')}</div>
          <label class="ept-real"><input type="checkbox" data-ept-real> Adjust for U.S. inflation</label>
        </div>
        <div class="ept-columns">
          <div class="ept-main">
            <div class="ept-key"><span>Home price growth</span><span><i></i>Equal growth</span></div>
            <div class="ept-plane"><svg role="img" aria-label="Change in home prices versus change in median household income" xmlns="http://www.w3.org/2000/svg"><g data-ept-grid></g><g data-ept-traces></g></svg>
            <div class="ept-hover" hidden></div></div>
            <div class="ept-x">Median household income growth</div>
            <div class="ept-player">
              <button type="button" data-ept-play>${playIcon} Play</button>
              <div class="ept-track"><input data-ept-slider type="range" min="2000" max="2025" step="1" value="2025" aria-label="Year"><div class="ept-marks" aria-hidden="true"></div></div>
              <output class="ept-year" aria-label="Selected year" aria-live="off">2025</output>
            </div>
          </div>
          <div class="ept-side">
            <div class="ept-asof"></div>
            <div class="ept-places"></div>
            <div class="ept-msg" role="status"></div>
            <p class="ept-take"></p>
          </div>
        </div>
      </div>
      <details class="ept-explain"><summary>How to read the chart</summary>
        <p>Each trail starts at zero. Above the dashed line, home prices have grown faster than income. Below it, income has grown faster. Select a point on a trail to revisit that year.</p>
        <p>Prices follow the FHFA house price index. Income is the Census Bureau’s annual estimate of median household income. Several towns can share a county, so each region appears only once. Connecticut uses state figures. If a city crosses county lines, the chart covers only the county named here.</p>
        <p>The inflation switch adjusts both series with the <a href="https://fred.stlouisfed.org/series/CPIAUCNS" target="_blank" rel="noopener noreferrer">national CPI-U</a>. October 2025 is missing, so that year uses the other eleven months. The chart leaves out mortgage rates.</p>
        <div class="ept-refs"></div>
      </details>
    </div>`;
  };
  window.mountHistory = function mountHistory(){
    if (dispose) dispose();
    const root = document.querySelector('.ep-time');
    if (!root) return;
    const el = s => root.querySelector(s);
    const plane = el('.ept-plane'), range = el('[data-ept-slider]'), play = el('[data-ept-play]'), bubble = el('.ept-hover');
    window.getHistoryPlaces=()=>selection.slice();
    let selection = initialAreas(), start = 2000, year = 2025, adjusted = false;
    let frame=0, clock = 0, active = 0, trails = [], X, Y, height, width, hoverPoint;
    const narrow = () => plane.clientWidth < 465;
    const maxYear = 2025;
    const stop = () => {
      clearInterval(clock); clearTimeout(frame);
      frame = clock = 0; play.innerHTML = playIcon + ' Play';
    };
    const closeHint = () => {bubble.hidden = true; hoverPoint=null;};
    const signed = v => v < 0 ? '−'+Math.abs(v) : String(v);

    function calculate(p, key) {
      const data = regional(p,key).values;
      const base = start-2000;
      return data.slice(base).map((d,i) => 100 * (d/data[base] * (adjusted ? cpi[base]/cpi[base+i] : 1) - 1));
    }
    function buildPanel(){
      const opts = (index) => places.map(p => `<option value="${p.fips}"${selection[index]===p?' selected':''}${selection.some((s,j)=>j!==index&&s===p)?' disabled':''}>${label(p)}</option>`).join('');
      el('.ept-places').innerHTML = selection.map((p,i) => `<div class="ept-row" style="--ept-color:${palette[i]}">
        <div class="ept-pick"><i></i><select aria-label="Place ${i+1}" data-ept-choose="${i}">${opts(i)}</select>
        ${selection.length>1?`<button type="button" aria-label="Remove ${label(p)}" data-ept-remove="${i}">${cross}</button>`:''}</div>
        <div class="ept-region">${regionName(p)}</div>
        <button type="button" class="ept-stats" data-ept-focus="${i}" title="Follow ${regionName(p)}">
          <span>Prices <b></b></span><span>Income <b></b></span></button></div>`).join('') +
        (selection.length<3?`<label class="ept-add">+ Add a place<select aria-label="Add a place" data-ept-choose="${selection.length}"><option value="">Choose a place</option>${opts(-1)}</select></label>`:'');
      el('.ept-refs').innerHTML = selection.map(p => `<div><strong>${regionName(p)}</strong> <a target="_blank" rel="noopener noreferrer" href="${regional(p,'home').url}">Home prices</a> <a target="_blank" rel="noopener noreferrer" href="${regional(p,'income').url}">Household income</a></div>`).join('');
    }
    function rebuild(){
      stop(); closeHint();
      trails = selection.map((p,i)=>{
        const x = calculate(p,'income'), y = calculate(p,'home');
        return {p, i, name:regionName(p), color:palette[i], points:x.map((v,j)=>({x:v, y:y[j], year:start+j}))};
      });
      range.min=start;
      range.value=year;
      const markCount = (maxYear-start===25)?5:3;
      el('.ept-marks').innerHTML=Array.from({length:markCount+1},(_,i)=>'<span>'+(start+(maxYear-start)*i/markCount)+'</span>').join('');
      root.querySelectorAll('[data-ept-base]').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset.eptBase)===start));
      layout();
    }
    function scale(values,count){
      const lo=Math.min(0,...values), hi=Math.max(0,...values), use=(hi-lo||1)/count;
      const power=10**Math.floor(Math.log10(use));
      const step=Math.max(1,[1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x*power>=use)*power);
      let min=Math.floor(lo/step)*step,max=Math.ceil(hi/step)*step;
      if(min===max) max+=step;
      const ticks=[];
      for(let v=min;v<=max+.001;v+=step)ticks.push(+v.toFixed(1));
      return {min,max,ticks};
    }
    function layout(){
      if (!root.isConnected) return;
      width=plane.clientWidth; height=plane.clientHeight;
      if(!width||!height) return;
      const all=trails.flatMap(row=>row.points);
      const xs=scale(all.map(t=>t.x),narrow()?4:6),ys=scale(all.map(t=>t.y),6);
      const left=narrow()?46:51,top=19,right=width-22,bottom=height-30;
      X=v=>left+(v-xs.min)*(right-left)/(xs.max-xs.min);
      Y=v=>bottom-(v-ys.min)*(bottom-top)/(ys.max-ys.min);
      const tick=(v)=>signed(v)+'%';
      const min=Math.max(xs.min,ys.min),max=Math.min(xs.max,ys.max);
      let grid='';
      for(const v of xs.ticks){
        grid+=`<path d="M${X(v)} ${top}V${bottom}" stroke="${v===0?'#b3c0bd':'#eef0ee'}"/><text x="${X(v)}" y="${bottom+20}" text-anchor="middle">${tick(v)}</text>`;
      }
      for(const v of ys.ticks){
        grid+=`<path d="M${left} ${Y(v)}H${right}" stroke="${v===0?'#b3c0bd':'#e5e9e7'}"/><text x="${left-7}" y="${Y(v)+4}" text-anchor="end">${tick(v)}</text>`;
      }
      grid+=`<path d="M${X(min)} ${Y(min)} L${X(max)} ${Y(max)}" stroke="#758783" stroke-dasharray="5 5" stroke-width="1.5"/>`;
      el('[data-ept-grid]').innerHTML=grid;
      draw();
    }
    function takeaway(i,point) {
      const {name}=trails[i],x=point.x,y=point.y;
      if(year===start) return `Every trail starts at zero in ${start}. Follow a dot to see which rose faster.`;
      const fmt=v=>Math.abs(v)<.05?'held steady':(v>0?'rose ':'fell ')+Math.abs(v).toFixed(1)+'%';
      const where=(trails.some(t=>t.i!==i&&t.name.split(',')[0]===name.split(',')[0])?name:name.replace(/, [A-Z]{2}$/,'')).replace(' Borough/Municipality','').replace('District of Columbia','D.C.');
      return `From ${start} to ${year}, home prices in ${where} ${fmt(y)} and median household income ${fmt(x)}${adjusted?' after inflation':''}.`;
    }
    // Between observations, animate only the geometry. Readouts stay annual.
    function draw(progress=1){
      if(!X||!Y)return;
      closeHint();
      const n=year-start;
      range.value=year;
      range.style.setProperty('--ept-value',(n/(maxYear-start)*100)+'%');
      el('.ept-year').textContent=year;
      el('.ept-asof').textContent=year===start?'Starting point · '+start:'Change from '+start+' to '+year;
      const labels=[],fragments=[];
      const rows=root.querySelectorAll('.ept-row');
      for(const t of trails){
        const reported=t.points[n], row=rows[t.i];
        let pt=reported;
        if(progress<1&&n){
          const prior=t.points[n-1];
          pt={x:prior.x+(reported.x-prior.x)*progress, y:prior.y+(reported.y-prior.y)*progress};
        }
        const vals=row.querySelectorAll('b');
        vals[0].textContent=formatChange(reported.y);
        vals[1].textContent=formatChange(reported.x);
        row.querySelector('button.ept-stats').setAttribute('aria-pressed',String(t.i===active));
        row.querySelector('button.ept-stats').setAttribute('aria-label', 'Follow '+t.name+'. Prices '+formatChange(reported.y)+', income '+formatChange(reported.x));
        row.classList.toggle('is-followed',t.i===active);
        let line='',dots='';
        for(let j=0;j<=n;j++){
          const p=j===n?pt:t.points[j];
          line+=(j?'L':'M')+X(p.x).toFixed(2)+' '+Y(p.y).toFixed(2);
          if(j<n)dots+=`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="2.7" fill="${t.color}" stroke="#fff" stroke-width=".8"/>`;
        }
        const x=X(pt.x),y=Y(pt.y),follow=t.i===active;
        fragments.push(`<g><path d="${line}" fill="none" stroke="${t.color}" stroke-width="${follow?3:2.2}" opacity="${follow?1:.82}" stroke-linejoin="round" stroke-linecap="round"/>${dots}${follow?`<circle cx="${x}" cy="${y}" r="12" fill="${t.color}" fill-opacity=".15"/>`:''}<circle cx="${x}" cy="${y}" r="6.3" fill="${t.color}" stroke="white" stroke-width="2"/></g>`);
        if(n>0){
          const short=t.name.replace(' Borough/Municipality','').replace(/, [A-Z]{2}$/,'').replace('District of Columbia','D.C.');
          const duplicate=trails.some(u=>u.i!==t.i&&u.name.split(',')[0]===t.name.split(',')[0]);
          const name=duplicate?t.name:short;
          const estimated=Math.min(width-12,Math.ceil(name.length*7.25));
          const left=x+16+estimated>width-1&&x>width/2;
          const tx=left?Math.max(estimated+4,x-8):Math.min(width-4-estimated,x+8);
          let yy=Math.max(14,y-12);
          while(labels.some(l=>Math.abs(yy-l.yy)<17)) yy+=18;
          if(yy>height-35){
            yy=height-36;
            while(labels.some(l=>Math.abs(yy-l.yy)<17)) yy-=18;
          }
          labels.push({yy,text:`<text x="${tx}" y="${yy}" text-anchor="${left?'end':'start'}" fill="${t.color}" stroke="#fff" stroke-width="4" paint-order="stroke" font-weight="650">${name}</text>`});
        }
      }
      el('[data-ept-traces]').innerHTML=fragments.join('')+labels.map(x=>x.text).join('');
      el('.ept-take').textContent=takeaway(active,trails[active].points[n]);
    }
    function pickYear(next){
      year=Math.min(maxYear,Math.max(start,next));draw();
    }
    function playPause(){
      if(clock){stop();draw();return;}
      if(year===maxYear)pickYear(start);
      play.innerHTML=pauseIcon+' Pause';
      clock=setInterval(()=>{
        if(!root.isConnected){stop();return;}
        year++;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          draw();
          if(year===maxYear)stop();
          return;
        }
        const from=performance.now();
        function tween(now){
          if(!clock || !root.isConnected){stop();return;}
          const pct=Math.min(1,Math.max(0,(now-from)/330));
          draw(pct*pct*(3-2*pct));
          if(pct<1)frame=setTimeout(()=>tween(performance.now()),35);
          else if(year===maxYear)stop();
        }
        clearTimeout(frame);
        tween(from);
        if(year===maxYear)clearInterval(clock);
      },500);
    }
    function closest(e){
      const box=plane.getBoundingClientRect(),px=e.clientX-box.left,py=e.clientY-box.top;
      let d=26,hit=null;
      for(const t of trails){
        for(let j=year-start;j>=0;j--){
          const p=t.points[j],x=X(p.x),y=Y(p.y),dist=Math.hypot(x-px,y-py);
          if(dist<d){d=dist;hit={t,p,x,y};}
        }
      }
      return hit;
    }
    plane.addEventListener('pointermove',e=>{
      if(clock||e.pointerType==='touch')return;
      const hit=closest(e);
      if(!hit){closeHint();return;}
      if(hoverPoint===hit.p)return;
      hoverPoint=hit.p;
      bubble.innerHTML=`<strong>${hit.t.name} · ${hit.p.year}</strong><div>Prices ${formatChange(hit.p.y)} &nbsp; Income ${formatChange(hit.p.x)}</div>`;
      bubble.hidden=false;
      bubble.style.left=Math.min(width-bubble.offsetWidth,Math.max(0,hit.x-bubble.offsetWidth/2))+'px';
      bubble.style.top=(hit.y>bubble.offsetHeight+20?hit.y-bubble.offsetHeight-12:hit.y+14)+'px';
    });
    plane.addEventListener('pointerleave',closeHint);
    plane.addEventListener('click',e=>{
      const hit=closest(e);
      if(hit){stop();active=hit.t.i;pickYear(hit.p.year);}
    });
    range.addEventListener('input',()=>{stop();pickYear(Number(range.value));});
    play.addEventListener('click',playPause);
    root.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button)return;
      const d=button.dataset;
      if(d.eptBase!==undefined){start=Number(d.eptBase);if(year<=start)year=maxYear;rebuild();}
      if(d.eptRemove!==undefined&&selection.length>1){
        const previous=selection[active];
        selection.splice(Number(d.eptRemove),1);
        active=Math.max(0,selection.indexOf(previous));
        el('.ept-msg').textContent='';buildPanel();rebuild();
      }
      if(d.eptFocus!==undefined){active=Number(d.eptFocus);draw();}
    });
    root.addEventListener('change',e=>{
      if(e.target.matches('[data-ept-real]')){adjusted=e.target.checked;rebuild();return;}
      if(!e.target.matches('[data-ept-choose]')||!e.target.value)return;
      const index=Number(e.target.dataset.eptChoose),p=get(e.target.value);
      if(!p)return;
      const dupe=selection.findIndex((t,j)=>index!==j&&regionKey(t)===regionKey(p));
      const msg=el('.ept-msg');
      if(dupe!==-1){
        e.target.value=selection[index]?.fips||'';
        active=dupe;
        msg.textContent=`${p.name} and ${selection[dupe].name} share the same figures for ${regionName(p)}. Pick a different region.`;
        draw();return;
      }
      msg.textContent='';selection[index]=p;active=index;buildPanel();rebuild();
      el(`[data-ept-choose="${index}"]`).focus({preventScroll:true});
    });
    buildPanel();rebuild();
    const ro = new ResizeObserver(()=>{if(root.isConnected)layout();else ro.disconnect();});
    ro.observe(plane);
    dispose=()=>{stop();ro.disconnect();};window.leaveTime=dispose;
  };
})();
