'use strict';
// The offer panel compares a single month. This figure carries the same offer
// forward and charges the cost of moving once, at month zero.
(() => {
  const defaults = {cost:1500, bills:0, lower:false, months:24};
  const trial = {...defaults};
  let previous=null;
  const blue='#214faa', orange='#ba4325', ink='#15232d', last=60;
  const field = id=>document.getElementById('md-'+id);
  const period = n=>{
    const y=Math.floor(n/12), m=n%12;
    return [y?y+' year'+(y===1?'':'s'):'',m?m+' month'+(m===1?'':'s'):''].filter(Boolean).join(' and ')||'0 months';
  };
  const dollars = (v,exact=false)=>{
    const a=Math.abs(v),cents=(exact||a<1)&&Math.round(a*100)%100!==0;
    return a.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:cents?2:0,maximumFractionDigits:cents?2:0});
  };
  const signed = (v,exact=false)=>(v<0?'−':v>0?'+':'')+dollars(v,exact);
  const tint=v=>v<0?orange:v>0?blue:ink;
  const roundCents=v=>Math.sign(v)*Math.round(Math.abs(v)*100)/100;
  function balance(){
    const rent=customRent(compare[destIndex])-customRent(compare[0]);
    const bills=(trial.lower?-1:1)*trial.bills;
    const annual=payChange-12*(rent+bills);
    // Retain the full annual difference until display. For whole dollars,
    // this keeps the first whole month correct even on the zero crossing.
    const netAt=m=>(annual*m-trial.cost*12)/12;
    const payoff=annual>0?Math.ceil(trial.cost*12/annual):null;
    const required=Math.max(0,Math.ceil(salary+12*(rent+bills)+12*trial.cost/trial.months));
    return {rent,bills,annual,netAt,payoff,required};
  }
  window.moveDetailPanel=()=>{
    if(compare.length<2)return '';
    return `<section class="md" id="md-panel" aria-labelledby="md-title">
      <div class="md-head">
        <h2 id="md-title">When would the move pay for itself?</h2>
        <button type="button" class="link" id="md-reset">Reset costs</button>
      </div>
      <div class="md-grid">
        <div class="md-decision">
          <p class="md-route" id="md-route"></p>
          <div class="md-fields">
            <div>
              <label for="md-cost">One-time moving costs</label>
              <div class="md-amount"><span aria-hidden="true">$</span><input type="text" id="md-cost" inputmode="numeric" maxlength="9" autocomplete="off" value="${num(trial.cost)}"></div>
            </div>
            <div>
              <label for="md-bills">Other monthly bills</label>
              <div class="md-amount"><span aria-hidden="true">$</span><input type="text" id="md-bills" aria-label="Monthly change in other bills, dollars" inputmode="numeric" maxlength="9" autocomplete="off" value="${num(trial.bills)}">
                <select id="md-direction" aria-label="Are other bills higher or lower after moving?"><option value="higher">more</option><option value="lower" ${trial.lower?'selected':''}>less</option></select>
              </div>
            </div>
          </div>
          <p class="md-caption">The $1,500 moving cost is an example. Adjust the bills for changes in parking, transit or other monthly expenses.</p>
          <div class="md-result" aria-live="polite" aria-atomic="true">
            <p class="md-answer" id="md-answer"></p>
            <p class="md-needed" id="md-needed"></p>
            <button type="button" class="link" id="md-test"></button>
          </div>
        </div>
        <figure class="md-chart" aria-labelledby="md-legend">
          <figcaption id="md-legend"><span>Moving vs. staying, before tax <b id="md-period"></b></span><strong id="md-total"></strong></figcaption>
          <div id="md-stage"><svg id="md-plot" aria-hidden="true"></svg></div>
          <label class="md-rail" id="md-rail">
            <span class="srOnly">How long you stay after moving, in months</span>
            <input id="md-months" type="range" min="1" max="60" step="1" value="${trial.months}">
          </label>
          <div class="md-foot"><span>Drag to change how long you stay.</span><button type="button" class="link" id="md-jump"></button></div>
        </figure>
      </div>
      <details class="md-math">
        <summary>How the numbers work</summary>
        <div class="md-proof"><dl id="md-sums"></dl><div>
        <p id="md-plain"></p>
        <p>The chart holds pay, rent and bills steady. It counts moving expenses once, before the first paycheck. It leaves out taxes, inflation and interest.</p>
        <p>Break-even is the first full month when the extra pay and savings cover the costs. The calculation uses unrounded values. The required salary rounds up to a whole dollar.</p>
        <button type="button" class="link" id="md-export">Download all 60 months as CSV</button>
        </div></div>
      </details>
    </section>`;
  };
  function draw(model){
    const svg=field('plot'), W=svg.clientWidth, H=svg.clientHeight;
    if(!W||!H)return;
    const {annual,netAt,payoff}=model;
    const start=netAt(0),finish=netAt(last),value=netAt(trial.months);
    const low=Math.min(0,start,finish), high=Math.max(0,start,finish);
    const rawStep=(high-low||1000)/4;
    const base=10**Math.floor(Math.log10(rawStep));
    const step=base*[1,2,2.5,5,10].find(s=>s*base>=rawStep);
    const lower=low===high?-2*step:Math.floor(low/step)*step;
    const upper=low===high?2*step:Math.ceil(high/step)*step;
    const tick=v=>{
      const a=Math.abs(v),n=a>=1e6?Math.round(a/1e4)/100+'m':a>=1e4?Math.round(a/10)/100+'k':a.toLocaleString('en-US',{maximumFractionDigits:2});
      return (v<0?'−':'')+'$'+n;
    };
    const x0=Math.min(81,Math.max(tick(lower).length,tick(upper).length)*7+14),x1=W-10;
    const y0=16,y1=H-32;
    const X=m=>x0+(x1-x0)*m/last, Y=n=>y0+(y1-y0)*(upper-n)/(upper-lower);
    const zero=Y(0), pick=X(trial.months), cross=annual>0?12*trial.cost/annual:-1;
    svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    svg.dataset.left=x0;svg.dataset.right=x1;
    // The range starts one month after the cost is paid.
    field('rail').style.marginLeft=(X(1)-8)+'px';
    field('rail').style.marginRight=(W-x1-8)+'px';
    let out=`<defs>
      <pattern id="md-hatch" patternUnits="userSpaceOnUse" width="6" height="6">
        <path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="${orange}" stroke-opacity=".26" stroke-width="1.1"/>
      </pattern>
    </defs>`;
    for(let m=0;m<=last;m+=12){
      const anchor=m===0?'start':m===last?'end':'middle';
      const text=m===0?'Move':W<420?m/12+'y':m/12+(m===12?' year':' years');
      out+=`<path d="M${X(m)} ${y0}V${y1}" stroke="#d9dcd9" stroke-dasharray="1.6 3.4"/>
      <text x="${X(m)}" y="${H-10}" text-anchor="${anchor}">${text}</text>`;
    }
    for(let j=0;j<=Math.round((upper-lower)/step);j++){
      let v=lower+j*step;if(Math.abs(v)<step*.001)v=0;
      out+=`<path d="M${x0} ${Y(v)}H${x1}" stroke="${v===0?'#7c868b':'#d9dcd9'}" stroke-width="${v===0?1.2:.8}"/>
      <text x="${x0-9}" y="${Y(v)+4}" text-anchor="end">${tick(v)}</text>`;
    }
    function span(a,b){
      if(b<=a)return '';
      const color=tint(netAt((a+b)/2)),coords=`M${X(a)} ${Y(netAt(a))}L${X(b)} ${Y(netAt(b))}`;
      return `<path d="${coords}V${zero}H${X(a)}Z" fill="${color===orange?'url(#md-hatch)':blue}" fill-opacity="${color===orange?1:.13}"/>
        <path d="${coords}" stroke="${color}" stroke-width="2.8" stroke-linecap="round" fill="none"/>`;
    }
    out+=cross>0&&cross<last?span(0,cross)+span(cross,last):span(0,last);
    out+=`<path d="M${pick} ${y0}V${y1+4}" fill="none" stroke="${ink}" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    if(payoff>0&&payoff<=last){
      const even=X(cross),left=even>(x0+x1)/2;
      const label=`Even · ${payoff} mo`;
      const ty=zero<y0+28?zero+20:zero-13;
      const tx=even+(left?-10:10);
      if(W>280&&x1-x0>190)out+=`<text class="md-mark" x="${tx}" y="${ty}" text-anchor="${left?'end':'start'}">${label}</text>`;
      out+=`<circle cx="${even}" cy="${zero}" r="4.7" fill="var(--paper)" stroke="${ink}" stroke-width="1.6"/>`;
    }
    out+=`<circle cx="${pick}" cy="${Y(value)}" r="6.4" fill="${tint(value)}" stroke="#fff" stroke-width="2.3"/>`;
    svg.innerHTML=out;
  }
  window.updateMoveDetail=()=>{
    if(!field('panel')||!compare[destIndex])return;
    const m=trial.months,a=compare[0],b=compare[destIndex],model=balance();
    const {rent,bills,annual,netAt,payoff,required}=model;
    const monthly=annual/12,net=netAt(m);
    field('route').textContent=label(a)+'  →  '+label(b);
    field('period').textContent='after '+period(m);
    field('total').textContent=signed(net);
    field('total').style.color=tint(net);
    field('months').setAttribute('aria-valuetext',period(m)+', '+signed(net,true)+' compared with staying');
    let headline;
    if(annual>0){
      const msg=!trial.cost?'You’re ahead from the first paycheck.':
        payoff===1?'You cover the move in the first month.':
        payoff>last?'It takes more than five years to cover the move.':
        'You break even after '+period(payoff)+'.';
      headline=`You gain ${dollars(monthly,true)} a month. ${msg}`;
    }else if(annual<0){
      headline=`You lose ${dollars(-monthly,true)} a month${trial.cost?' on top of the moving costs':''}.`;
    }else{
      headline=trial.cost?'Your monthly budget stays the same, so you never recover the moving costs.':'You’re even every month.';
    }
    field('answer').textContent=headline;
    field('needed').textContent=required>0?
      `To break even in ${period(m)}, you’d need ${money(required)} a year in ${b.name}.`:
      `You’d break even over ${period(m)} even without a paycheck in the new place.`;
    if(previous&&(previous.test!==payChange||previous.salary!==salary))previous=null;
    const test=field('test');
    test.hidden=!previous&&(required===salary+payChange||required>9999999);
    test.textContent=previous?'Restore the '+money(salary+previous.offer)+' offer':'Try an offer of '+money(required);
    field('jump').hidden=!(payoff>0&&payoff<=last&&payoff!==m);
    field('jump').textContent=`Go to month ${payoff}`;
    const rows=[
      ['Pay difference',payChange*m/12],
      ['Effect of rent',-rent*m],
      ['Effect of other bills',-bills*m],
      ['Moving expenses',-trial.cost],
      ['Total after '+period(m),net]
    ];
    field('sums').innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${signed(roundCents(v),true)}</dd></div>`).join('');
    field('plain').textContent=`Divide the annual pay change (${signed(payChange)}) by 12. Subtract the monthly changes in rent (${signed(rent)}) and other bills (${signed(bills)}). Multiply by ${m} ${m===1?'month':'months'}, then subtract ${money(trial.cost)} for the move.`;
    draw(model);
  };
  function exportMonths(){
    const {rent,bills,netAt}=balance(),a=compare[0],b=compare[destIndex];
    const rows=[['Month','From','To','Current salary','New salary','Current monthly rent','New monthly rent',
      'Pay change to date','Rent change to date','Other bills change to date','Moving cost','Cumulative difference before tax (USD)']];
    for(let m=0;m<=last;m++){
      rows.push([m,label(a),label(b),salary,salary+payChange,customRent(a),customRent(b),
        roundCents(payChange*m/12),rent*m,bills*m,trial.cost,roundCents(netAt(m))]);
    }
    csv(rows,'move-'+a.fips+'-'+b.fips);
  }
  window.mountMoveDetail=()=>{
    if(!field('panel'))return;
    for(const name of ['cost','bills']){
      const i=field(name);
      i.onfocus=()=>i.select();
      i.onkeydown=e=>{if(e.key==='Enter')i.blur()};
      i.oninput=()=>{
        i.value=i.value.replace(/\D/g,'').slice(0,7);
        trial[name]=Number(i.value);updateMoveDetail();
      };
      i.onblur=()=>{i.value=num(trial[name])};
    }
    field('direction').onchange=e=>{trial.lower=e.target.value==='lower';updateMoveDetail()};
    function setMonth(n){
      n=Math.max(1,Math.min(last,Math.round(n)));
      if(n===trial.months)return;
      trial.months=n;
      field('months').value=n;
      updateMoveDetail();
    }
    field('months').oninput=e=>setMonth(Number(e.target.value));
    field('jump').onclick=()=>{setMonth(balance().payoff);field('months').focus({preventScroll:true})};
    field('reset').onclick=()=>{
      Object.assign(trial,defaults);
      field('bills').value=num(trial.bills);field('cost').value=num(trial.cost);
      field('months').value=trial.months;field('direction').value='higher';
      updateMoveDetail();
    };
    field('export').onclick=exportMonths;
    field('test').onclick=()=>{
      if(previous){
        payChange=previous.offer;
        previous=null;
      }else{
        previous={offer:payChange,test:balance().required-salary,salary};
        payChange=previous.test;
      }
      updateMove();
    };
    const stage=field('stage'),svg=field('plot');
    function scrub(e){
      const x=e.clientX-svg.getBoundingClientRect().left;
      const l=Number(svg.dataset.left),r=Number(svg.dataset.right);
      if(r>l)setMonth((x-l)*last/(r-l));
    }
    stage.onpointerdown=e=>{
      if(e.button!==0)return;
      stage.setPointerCapture(e.pointerId);scrub(e);
    };
    stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId))scrub(e)};
    stage.onpointerup=e=>{if(stage.hasPointerCapture(e.pointerId)){scrub(e);stage.releasePointerCapture(e.pointerId)}};
  };
  window.addEventListener('resize',()=>{if(field('panel'))updateMoveDetail()});
})();

