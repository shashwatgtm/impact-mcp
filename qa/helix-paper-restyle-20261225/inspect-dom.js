() => {
  const all = sel => Array.from(document.querySelectorAll(sel));
  const token = el => el.localName + (el.id ? '#'+el.id : '') + (el.classList.length ? '.'+[...el.classList].join('.') : '');
  const visible = el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[hidden]') && !el.closest('details:not([open]) :not(summary,summary *)');
  const trim = t => t.trim().replace(/\s+/g,' ');
  const text = [], painted = [], checks = [], issues = [], fonts = new Set(), headings = [], pairs = {}, samples = {}, gradients = new Set();
  const headingSel = 'h1,h2,h3,h4,h5,h6,[role=heading]';
  const nodes = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let n;
  while(n = nodes.nextNode()){
    if(n.parentElement.closest('script,style,template'))continue;
    text.push(n.textContent);
    if (trim(n.textContent) && visible(n.parentElement)) { painted.push(trim(n.textContent)); }
  }
  const links = all('a[href],area[href],form[action],button[formaction],link[rel=canonical]').map(el => [el.localName, el.getAttribute('href') ?? el.getAttribute('action') ?? el.getAttribute('formaction'), el.getAttribute('target'),el.getAttribute('rel')]);
  const sections = all('header,main,nav,section,article,aside,footer,[role=region]').map(el => [el.localName,el.id,el.getAttribute('aria-label'),el.getAttribute('aria-labelledby'),trim(el.textContent)]);
  const fields = all('[aria-label],[alt],[placeholder],[title],input,textarea,select').map(el => ['aria-label','alt','placeholder','title','value','name'].map(k=>el.getAttribute(k)));
  const groups = {};
  const values = s => s.match(/[.\d]+/g)?.map(Number) || [];
  const linear = x => (x/=255) <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4;
  const lum = rgb => .2126 * linear(rgb[0]) + .7152 * linear(rgb[1]) + .0722 * linear(rgb[2]);
  const contrast = (f,b) => (Math.max(lum(f),lum(b))+.05)/(Math.min(lum(f),lum(b))+.05);
  const code = rgb => '#'+rgb.slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase();
  const blend = (front,back) => [0,1,2].map(i=>front[i]*(front[3]??1)+back[i]*(1-(front[3]??1)));
  const surfaces = new Map();
  function surface(el) {
    if (!el) return [[255,255,255]];
    if (surfaces.has(el)) return surfaces.get(el);
    const cs = getComputedStyle(el), base = values(cs.backgroundColor);
    let bgs = base.length===3 ? [base] : surface(el.parentElement).map(bg=>blend(base,bg));
    if (cs.backgroundImage !== 'none') {
      const colors = cs.backgroundImage.match(/rgba?\([^)]+\)/g)?.map(values)??[];
      const opaque = colors.filter(c=>c.length===3);
      if(opaque.length) bgs = opaque;
      gradients.add(token(el)+' '+cs.backgroundImage.slice(0,250));
    }
    surfaces.set(el,bgs); return bgs;
  }
  for(const el of all('body,body *')) {
    if(el.matches(headingSel)) headings.push([el.localName,el.getAttribute('aria-level'),trim(el.textContent)]);
    if(el.matches('script,style,noscript,template,svg,path') || !visible(el)) continue;
    const s = getComputedStyle(el);
    if(el.matches('header,footer,.hx9-work,.hx9-cta,.hx9-nav a[href*="lets-get"],.hx-btn,.btn,button,.button,.hx-card,.win,.hx-panel,.hxr,.hx7-strip,.trow,main>section,.card,input,textarea,select,.hx8-vis,.hx-for,.hx-for b,.hx8-vis text,body>.hero .tag,.slink,.tlink,.hx9-nav a,header a.button,footer a,summary,details,#viewer-controls,#result>section')) {
      const key = token(el);
      const value = [s.backgroundColor,s.color,s.borderRadius,s.boxShadow,s.textDecorationLine,s.fontFamily,s.borderTop,s.fontStyle];
      samples[key] = value;
    }
    const hasOwnText = Array.from(el.childNodes).some(t => t.nodeType === Node.TEXT_NODE && trim(t.textContent));
    if(!hasOwnText && !el.matches('input:not([type=checkbox],[type=radio],[type=hidden]),textarea,select')) continue;
    if(el.matches('svg *,[aria-hidden=true]')) continue;
    const label = token(el);
    fonts.add(s.fontFamily);
    const kind = el.closest('button,.hx-btn,.btn,.button,.hx9-cta') ? 'button' : el.closest('a') ? 'link' : el.matches(headingSel) ? 'heading' : 'body';
    checks.push([label,s.fontFamily,s.fontSize,s.fontWeight,kind]);
    (groups[kind] ??= new Set()).add(s.fontFamily);
    if(s.textTransform === 'uppercase') issues.push(['uppercase',label]);
    const check = (cs,category)=>{
      const fg=values(cs.color), opts=surface(el);
      if(fg.length<3) {issues.push(['unknown',label,s.color]);return}
      for(const back of opts) {
        const front = blend(fg,back), key = [category,code(front),code(back)].join(' ');
        const ratio = contrast(front,back);
        const entry = pairs[key] ??= { count:0,ratio:+ratio.toFixed(3),examples:[] };
        entry.count++;
        if(entry.examples.length<5 && !entry.examples.includes(label))entry.examples.push(label);
        if(ratio<4.5) issues.push(['ratio',label,category,code(front),code(back),+ratio.toFixed(3),s.fontSize,s.fontWeight]);
      }
    };
    check(s,kind);
    if(el.matches('input[placeholder],textarea[placeholder]')) check(getComputedStyle(el,'::placeholder'),'placeholder');
  }
  return {
    dom:{title:document.title,text,links,sections,headings,fields,painted},
    page:{width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,viewport:innerWidth},
    count:checks.length,misfont:checks.filter(([k,f,s,w,kind])=>kind==='heading'?!f.startsWith('Fraunces'):kind==='button'&&!f.includes('Instrument Sans')),fonts:[...fonts],groups:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,[...v]])),
    loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>[f.family,f.style]),
    issues,pairs,samples,gradients:[...gradients]
  };
}
