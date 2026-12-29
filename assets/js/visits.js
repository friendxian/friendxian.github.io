// Read public aggregate counts only. The token stays in GitHub Actions.
// Robinson projection, Natural Earth. Approximate country markers adapted
// from Google DSPL canonical countries.csv, with manual island corrections.
(() => {
  const points = {"AD":[504.0,98.6],"AE":[646.0,158.6],"AF":[678.1,125.5],"AG":[330.6,178.6],"AI":[327.4,175.0],"AL":[551.3,102.9],"AM":[615.3,106.3],"AN":[309.5,193.8],"AO":[549.4,267.5],"AR":[335.9,353.0],"AS":[31.7,277.1],"AT":[535.7,83.2],"AU":[862.2,310.9],"AW":[307.0,192.9],"AZ":[621.7,106.1],"BA":[544.3,94.4],"BB":[335.9,190.8],"BD":[744.9,157.8],"BE":[510.7,74.1],"BF":[495.7,193.8],"BG":[564.3,98.0],"BH":[636.6,150.7],"BI":[583.0,242.9],"BJ":[506.4,203.0],"BM":[328.7,130.6],"BN":[818.3,218.0],"BO":[325.5,283.5],"BR":[359.2,270.0],"BS":[290.8,153.5],"BT":[742.9,145.8],"BV":[508.0,402.2],"BW":[567.1,302.5],"BY":[565.5,64.5],"BZ":[257.4,178.2],"CA":[254.1,60.6],"CC":[767.3,270.5],"CD":[560.4,245.0],"CF":[558.0,211.5],"CG":[544.0,233.0],"CH":[520.3,85.4],"CI":[484.6,208.6],"CK":[65.0,299.1],"CL":[313.2,344.5],"CM":[534.2,209.1],"CN":[772.3,122.2],"CO":[293.9,217.9],"CR":[268.4,201.6],"CU":[288.3,164.6],"CV":[434.1,182.0],"CX":[792.1,265.1],"CY":[587.5,121.8],"CZ":[537.4,76.2],"DE":[525.0,72.1],"DJ":[617.6,195.1],"DK":[521.8,56.9],"DM":[331.3,183.8],"DO":[308.2,173.4],"DZ":[504.5,144.1],"EC":[282.9,238.0],"EE":[556.2,50.0],"EG":[582.9,147.9],"EH":[465.1,156.1],"ER":[609.4,184.5],"ES":[490.4,105.1],"ET":[612.0,203.5],"FI":[556.1,40.5],"FJ":[987.3,288.9],"FK":[358.4,394.3],"FM":[917.0,208.9],"FO":[484.9,40.6],"FR":[504.9,87.9],"GA":[532.2,234.8],"GB":[493.0,62.7],"GD":[330.0,193.7],"GE":[609.6,99.3],"GF":[352.6,219.9],"GG":[493.7,77.3],"GH":[497.2,207.3],"GI":[486.1,118.6],"GL":[416.7,13.9],"GM":[457.8,190.0],"GN":[473.2,201.0],"GP":[329.8,178.8],"GQ":[528.5,227.1],"GR":[556.1,109.4],"GS":[414.7,402.2],"GT":[252.1,182.6],"GU":[899.0,190.0],"GW":[458.1,195.2],"GY":[336.5,217.0],"GZ":[591.1,133.7],"HK":[810.0,161.8],"HM":[673.2,398.2],"HN":[262.9,184.5],"HR":[537.8,90.7],"HT":[302.4,172.6],"HU":[547.9,84.3],"ID":[816.4,234.8],"IE":[480.6,65.3],"IL":[592.6,134.6],"IM":[489.4,62.9],"IN":[714.8,163.1],"IO":[699.2,252.2],"IQ":[615.2,127.8],"IR":[642.0,130.3],"IS":[459.8,32.0],"IT":[531.9,100.7],"JE":[494.8,78.0],"JM":[288.4,175.3],"JO":[596.5,136.1],"JP":[859.9,119.1],"KE":[605.3,232.3],"KG":[690.2,102.8],"KH":[789.6,192.8],"KI":[980.5,229.1],"KM":[621.1,269.6],"KN":[328.0,177.7],"KP":[825.9,105.5],"KR":[833.3,119.4],"KW":[626.9,140.1],"KY":[280.0,170.9],"KZ":[663.5,81.7],"LA":[779.7,169.8],"LB":[594.3,125.8],"LC":[332.1,188.5],"LI":[523.5,84.3],"LK":[723.7,207.5],"LR":[473.9,212.1],"LS":[575.4,325.4],"LT":[555.3,60.1],"LU":[514.8,76.2],"LV":[556.2,55.1],"LY":[546.4,149.5],"MA":[481.2,132.3],"MC":[518.6,94.9],"MD":[569.6,83.6],"ME":[548.9,98.1],"MG":[628.1,291.3],"MH":[974.3,209.8],"MK":[555.2,101.5],"ML":[489.1,177.0],"MM":[760.9,163.4],"MN":[755.6,85.3],"MO":[808.6,162.5],"MP":[898.4,177.8],"MQ":[332.1,186.2],"MR":[470.2,166.2],"MS":[329.4,179.6],"MT":[537.5,119.3],"MU":[656.9,296.3],"MV":[703.3,222.2],"MW":[594.5,273.9],"MX":[223.2,159.9],"MY":[783.0,219.0],"MZ":[597.2,291.0],"NA":[550.2,304.5],"NC":[951.2,298.0],"NE":[522.1,176.9],"NF":[949.2,323.6],"NG":[524.0,203.7],"NI":[265.1,191.8],"NL":[512.6,69.2],"NO":[522.0,43.1],"NP":[725.4,143.0],"NR":[963.7,233.9],"NU":[35.8,292.2],"NZ":[935.7,364.2],"OM":[652.2,164.6],"PA":[276.4,205.4],"PE":[292.5,261.2],"PF":[90.8,287.9],"PG":[899.0,252.1],"PH":[835.8,191.8],"PK":[684.7,136.8],"PL":[545.5,69.8],"PM":[361.6,85.0],"PN":[155.3,310.0],"PR":[317.8,175.0],"PS":[593.3,131.8],"PT":[479.4,109.7],"PW":[872.8,208.6],"PY":[341.5,306.0],"QA":[638.2,152.5],"RE":[651.2,298.7],"RO":[561.8,88.1],"RS":[552.6,94.0],"RU":[710.5,48.9],"RW":[583.0,238.4],"SA":[622.1,157.2],"SB":[943.0,262.6],"SC":[654.0,247.0],"SD":[583.3,191.8],"SE":[541.3,45.6],"SG":[788.3,228.0],"SH":[472.8,308.2],"SI":[537.1,87.4],"SK":[547.9,79.7],"SL":[467.4,205.7],"SM":[531.2,94.3],"SN":[460.2,186.7],"SO":[628.1,216.1],"SR":[344.5,219.9],"ST":[518.4,231.7],"SV":[255.2,188.9],"SY":[602.2,122.8],"SZ":[584.7,315.7],"TC":[304.7,164.1],"TD":[551.5,183.7],"TF":[668.0,386.7],"TG":[502.3,205.2],"TH":[777.4,182.4],"TJ":[683.5,110.1],"TK":[24.4,260.5],"TL":[847.9,260.2],"TM":[653.2,109.8],"TN":[525.1,125.7],"TO":[23.0,298.9],"TR":[590.7,109.8],"TT":[330.8,198.7],"TV":[992.2,254.6],"TW":[827.9,157.7],"TZ":[596.7,252.3],"UA":[576.0,80.6],"UG":[589.7,228.0],"US":[244.1,112.8],"UY":[352.6,334.5],"UZ":[664.1,102.2],"VA":[531.6,100.6],"VC":[331.0,191.4],"VE":[315.4,212.1],"VG":[323.2,174.3],"VI":[322.4,174.6],"VN":[798.1,188.1],"VU":[958.9,280.6],"WF":[12.0,275.6],"WS":[26.0,275.5],"XK":[553.0,98.4],"YE":[633.3,183.4],"YT":[624.5,272.6],"ZA":[561.1,328.4],"ZM":[576.8,273.6],"ZW":[579.7,292.1],"AX":[544.4,46.0],"SX":[327.5,175.7],"CW":[309.6,194.5],"BL":[328.1,176.0],"BQ":[311.5,193.9],"SS":[583.1,210.3],"MF":[327.6,175.4],"UM":[25.4,143.6]};
  const names = new Intl.DisplayNames(['en'],{type:'region'});
  const pretty = {US:'United States',GB:'United Kingdom',HK:'Hong Kong, China',MO:'Macao, China',TW:'Taiwan, China'};
  let periods=[];
  function readPeriod(data, weekly) {
    const end = new Date(data.through+'T00:00:00Z');
    const start = weekly ? new Date(+end-6*86400000) : new Date(data.start+'T00:00:00Z');
    if (!Number.isFinite(+end) || !Number.isFinite(+start) || end<start) throw Error('Dates');
    const format=(d,opts)=>d.toLocaleDateString('en-US',{timeZone:'UTC',...opts});
    const date=d=>format(d,{month:'short',day:'numeric',year:'numeric'});
    const valid=n=>Number.isSafeInteger(n)&&n>=0;
    const regions=Object.entries(weekly?data.recent:data.all).filter(([code,n])=>/^[A-Z]{2}$/.test(code)&&valid(n)&&n>0);
    const places=regions.filter(([code])=>points[code]).map(([code,n])=>[pretty[code]||names.of(code),...points[code],n]).sort((a,b)=>b[3]-a[3]);
    const ticks=[],labels=[],counts=[];
    const months=Object.entries(data.months).sort(([a],[b])=>a.localeCompare(b));
    if (!months.every(([key,n])=>/^\d{4}-\d{2}$/.test(key)&&valid(n)) || data.week.length!==7 || !data.week.every(valid)) throw Error('Counts');
    if (weekly) {
      data.week.forEach((n,i)=>{
        const d=new Date(+start+i*86400000);
        ticks.push(String(d.getUTCDate()));
        labels.push(format(d,{month:'short',day:'numeric'}));
        counts.push(n);
      });
    } else {
      for(const [key,n] of months.slice(-12)) {
        const d=new Date(key+'-01T00:00:00Z');
        ticks.push(format(d,{month:'short'}));
        labels.push(format(d,{month:'short',year:'numeric'}));
        counts.push(n);
      }
    }
    const total=(weekly?data.week:months.map(m=>m[1])).reduce((a,b)=>a+b,0);
    return {places,total,ticks,labels,counts,regions:regions.length,
      range:date(start)+' – '+date(end), label:weekly?'Visits per day':months.length>12?'Last 12 months':'Visits per month'};
  }
  const root = document.querySelector('#visits');
  const get = sel => root.querySelector('.visit-'+sel);
  const map = get('map'), svg = map.querySelector('svg'), tip = get('tip');
  const ranks = get('ranks'), more = get('bottom button');
  const toggle = Array.from(get('period').children);
  const detail = get('chart-head output');
  let expanded = false, pinned = null, rows, barPinned = '';
  const fmt = n => n.toLocaleString('en-US');
  function reveal(index) {
    [...svg.children,...ranks.children].forEach(el => el.classList.toggle('active',Number(el.dataset.index)===index));
    tip.hidden = index == null;
    if (tip.hidden) return;
    const [name,x,y,n] = rows[index];
    tip.textContent = name+' · '+fmt(n)+(n===1?' visit':' visits');
    const gap = tip.offsetWidth/2;
    tip.style.left = Math.max(gap,Math.min(map.clientWidth-gap,map.clientWidth*x/1000))+'px';
    tip.style.top = (map.clientHeight*y/412 - Math.sqrt(n/rows[0][3])*map.clientWidth*.023 - 6)+'px';
  }
  function wire(el,index) {
    el.dataset.index = index;
    el.addEventListener('pointerenter', e=>{if(e.pointerType==='mouse') reveal(index)});
    el.addEventListener('pointerleave',()=>reveal(pinned));
    el.addEventListener('focus',()=>reveal(index));
    el.addEventListener('blur',()=>reveal(pinned));
    el.addEventListener('click',()=>{pinned=pinned===index?null:index;reveal(pinned)});
  }
  function updateRanks() {
    Array.from(ranks.children).forEach((el,i)=>el.hidden = !expanded && i>=6);
    more.hidden = rows.length<=6;
    more.setAttribute('aria-expanded',String(expanded));
    more.textContent = expanded ? 'Show fewer' : 'Show all '+rows.length+' countries and regions';
  }
  function render(p) {
    toggle.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===p)));
    pinned = null; expanded = false; tip.hidden=true; barPinned=''; detail.textContent='';
    const period = periods[p];

    rows = period.places;
    get('totals').innerHTML = '<strong>'+fmt(period.total)+'</strong> '+(period.total===1?'visit':'visits')+'<small>'+(period.regions?'from <b>'+period.regions+'</b> '+(period.regions===1?'country or region':'countries and regions'):'No locations recorded')+'</small><time>'+period.range+'</time>';
    const peak = rows[0]?.[3] || 1;
    const boxes=[];
    svg.innerHTML = rows.map(([name,x,y,n],i)=>{
      const r=Math.max(4,21*Math.sqrt(n/peak));
      let text='';
      if(i<4){
        const length=(name.length+String(n).length+1)*10.7;
        for(const side of (x>720&&name!=='Singapore'?[-1,1]:[1,-1])){
          const lx=x+side*(r+8),left=side>0?lx:lx-length,right=left+length;
          if(left<1||right>999||y<14||y>398)continue;
          if(boxes.some(([a,b,c])=>right>a&&left<b&&Math.abs(y-c)<26))continue;
          if(rows.some(([,xx,yy,nn],j)=>j!==i&&Math.abs(yy-y)<13+21*Math.sqrt(nn/peak)&&xx>=left-10&&xx<=right+10))continue;
          boxes.push([left,right,y]);
          text='<text x="'+lx+'" y="'+(y+6)+'" text-anchor="'+(side>0?'start':'end')+'">'+name+' <tspan>'+n+'</tspan></text>';
          break;
        }
      }
      return '<g tabindex="0" role="button" aria-label="'+name+', '+n+' visits"><circle class="dot" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'+text+'<circle fill="transparent" cx="'+x+'" cy="'+y+'" r="'+Math.max(r,10)+'"/></g>';
    }).join('');
    ranks.innerHTML = rows.map(([name,x,y,n])=>'<button type="button"><span>'+name+'</span><i aria-hidden="true" style="--share:'+(100*n/peak)+'%"></i><b>'+fmt(n)+'</b></button>').join('');
    Array.from(svg.children).forEach((el,i)=>{
      wire(el,i);wire(ranks.children[i],i);
      el.addEventListener('keydown',e=>{
        if(e.key==='Enter'||e.key===' '){e.preventDefault();pinned=pinned===i?null:i;reveal(pinned)}
      });
    });
    updateRanks();
    get('chart-head span').textContent = period.label;
    const bars = get('bars');
    bars.replaceChildren();
    period.counts.forEach((value,i)=>{
      const bar = document.createElement('button');
      bar.type='button';
      const label=period.labels[i]+' · '+value+(value===1?' visit':' visits');
      bar.setAttribute('aria-label',label);
      bar.innerHTML='<i style="height:'+Math.ceil(47*value/Math.max(1,...period.counts))+'px"></i>'+period.ticks[i];
      bar.onpointerenter=bar.onfocus=()=>detail.textContent=label;
      bar.onpointerleave=bar.onblur=()=>detail.textContent=barPinned;
      bar.onclick=()=>{barPinned=barPinned===label?'':label;detail.textContent=barPinned};
      bars.append(bar);
    });
  }
  function clear(){pinned=null;reveal(null);barPinned='';detail.textContent=''}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')clear()});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.visit-map g,.visit-ranks button,.visit-bars button'))clear()});
  window.addEventListener('resize',()=>reveal(pinned));
  more.onclick=()=>{expanded=!expanded;updateRanks()};
  toggle.forEach((button,p)=>button.onclick=()=>render(p));

  // GITHUB_TOKEN commits do not rebuild Pages. Read the public data file
  // from main directly, with the deployed copy as an offline fallback.
  async function load() {
    const local='assets/visitor/stats.json';
    const main='https://raw.githubusercontent.com/friendxian/friendxian.github.io/main/'+local;
    for(const url of location.hostname==='friendxian.github.io'?[main,local]:[local]){
      try{
        const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(7000)});
        if(!response.ok)continue;
        const data=await response.json();
        periods=[readPeriod(data,false),readPeriod(data,true)];
        render(0);
        get('stats').hidden=get('period').hidden=false;
        get('sample').textContent=Date.now()-Date.parse(data.through)>172800000?'Through '+data.through:'';
        return;
      }catch{}
    }
    get('sample').textContent='Statistics not available yet';
  }
  load();
})();
