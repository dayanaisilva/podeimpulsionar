/* Pode impulsionar? — app */
(function(){
  const G = window.GUIA;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const SITE = G.META.site;
  const PLAT_COLOR = {Meta:"var(--meta)", Google:"var(--google)", LinkedIn:"var(--linkedin)", TikTok:"var(--tiktok)"};
  const PILL = {ok:"PODE", no:"NÃO PODE", dep:"DEPENDE"};
  const PILL_ICON = {
    ok:'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    no:'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    dep:'<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>'
  };
  const ARROW = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  const I_LINK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>';
  const I_COPY = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const I_WA = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.7 13.7 0 0 0 5.2 4.6c.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  const I_FLAG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a1 1 0 0 1 1-1h11l1 2h3v10h-9l-1-2H6"/></svg>';

  const state = {mode:"social", plat:"all", tag:"all", ver:"all", q:"", open:new Set(), focus:null};
  const grid=$('#grid'), search=$('#search'), countEl=$('#count'), emptyEl=$('#empty'), checkEl=$('#check'), controls=$('.controls');

  const norm = s => (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  const esc = s => String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const strip = s => String(s).replace(/<[^>]+>/g,"");
  const fmtDate = iso => { const [y,m,d]=iso.split('-'); return `${d}/${m}/${y}`; };
  const cardUrl = id => `${SITE}/#card=${id}`;

  /* ---------- tema ---------- */
  function applyTheme(t){ document.documentElement.setAttribute('data-theme', t); try{localStorage.setItem('tema',t)}catch(e){} $('#themeBtn').setAttribute('aria-label', t==='dark'?'Mudar para modo claro':'Mudar para modo escuro'); }
  (function(){ let t=null; try{t=localStorage.getItem('tema')}catch(e){} if(!t) t = matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'; applyTheme(t); })();
  $('#themeBtn').addEventListener('click', ()=>applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));

  /* ---------- toast ---------- */
  let toastT; function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1800); }
  async function copy(text){ try{ await navigator.clipboard.writeText(text); return true; }catch(e){ const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(_){} ta.remove(); return true; } }

  /* ---------- checklist ---------- */
  function renderCheck(){
    const c = G.CHECK[state.mode];
    checkEl.innerHTML = `<h3><span class="pillmode">${state.mode==='social'?'Conteúdo / social':'Mídia'}</span>${esc(c.title)}</h3><ul>${c.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul><p class="note">${esc(c.note)}</p>`;
  }

  /* ---------- busca com pontuação ---------- */
  function score(d, term){
    if(!term) return 0;
    const q=norm(d.q), a=norm(d.a), rest=norm([d.social,d.midia,d.tags.join(' '),d.p].join(' '));
    const words=term.split(/\s+/).filter(Boolean);
    let s=0;
    for(const w of words){ if(q.includes(w)) s+=5; if(a.includes(w)) s+=2; if(rest.includes(w)) s+=1; }
    if(q.includes(term)) s+=8;
    return s;
  }

  /* ---------- render ---------- */
  function render(){
    const term = norm(state.q.trim());
    let items = G.DATA.filter(d=>{
      if(!d.aud.includes(state.mode)) return false;
      if(state.plat!=='all' && d.p!==state.plat) return false;
      if(state.tag!=='all' && !d.tags.includes(state.tag)) return false;
      if(state.ver!=='all' && d.v!==state.ver) return false;
      return true;
    }).map(d=>({d, s:score(d,term)}));
    if(term){ items = items.filter(x=>x.s>0).sort((a,b)=>b.s-a.s); }
    const best = term && items.length ? items[0].d.id : null;

    grid.innerHTML = items.map(({d},i)=>{
      const links=[{u:d.src,l:d.srcLabel}].concat(d.more||[]);
      const linksHtml=links.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.l)} ${ARROW}</a>`).join('');
      const label = links.length>1 ? 'Fontes oficiais das plataformas' : 'Fonte oficial da plataforma';
      let todo='';
      if(state.mode==='social' && d.social) todo=`<div class="todo social"><span class="who">Pra quem faz conteúdo</span>${esc(d.social)}</div>`;
      else if(state.mode==='midia'){ todo=`<div class="todo midia"><span class="who">Pra quem impulsiona</span>${esc(d.midia)}</div>`; if(d.social) todo+=`<div class="todo social"><span class="who">O que combinar com o conteúdo</span>${esc(d.social)}</div>`; }
      const specs = d.specs ? `<div class="todo"><span class="who">${esc(d.specs.title)}</span><ul style="margin:4px 0 0 16px;display:flex;flex-direction:column;gap:3px">${d.specs.items.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>` : '';
      const fonteTag = d.fonte==='pratica' ? `<span class="tag fonte-pratica">Experiência nas contas</span>` : `<span class="tag fonte-doc">Doc oficial</span>`;
      const isOpen = state.open.has(d.id) || d.id===best || d.id===state.focus;
      return `
      <article class="card${isOpen?' open':''}${d.id===best?' best':''}" id="c-${d.id}" style="--pc:${PLAT_COLOR[d.p]};--i:${Math.min(i,20)}" data-id="${d.id}">
        ${d.id===best?`<span class="bestlbl">★ Melhor resposta pra sua busca</span>`:''}
        <div class="card-top">
          <span class="platform"><span class="dot" style="background:${PLAT_COLOR[d.p]}"></span>${esc(d.p)}</span>
          <span class="pill ${d.v}">${PILL_ICON[d.v]}${PILL[d.v]}</span>
        </div>
        <button class="card-head" type="button" aria-expanded="${isOpen}" data-toggle="${d.id}">
          <span class="q">${esc(d.q)}</span>
          <span class="summary">${esc(strip(d.a))}</span>
          <span class="more-hint">${isOpen?'Fechar':'Ver resposta completa'} ${CHEV}</span>
        </button>
        <div class="body">
          <div class="a">${d.a}</div>
          ${todo}${specs}
          <div class="tagrow">${fonteTag}${d.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}<span class="tag">Verificado em ${fmtDate(d.verified)}</span></div>
          <div class="src"><div class="src-links">${linksHtml}</div><span class="official">${label}</span></div>
          <div class="actions">
            <button type="button" data-act="link" data-id="${d.id}">${I_LINK} Copiar link</button>
            <button type="button" class="wa" data-act="wa" data-id="${d.id}">${I_WA} Mandar no WhatsApp</button>
            <button type="button" data-act="copy" data-id="${d.id}">${I_COPY} Copiar resposta</button>
            <button type="button" data-act="report" data-id="${d.id}">${I_FLAG} Achou erro?</button>
          </div>
        </div>
      </article>`;
    }).join('');

    const total = G.DATA.filter(d=>d.aud.includes(state.mode)).length;
    animateCount(items.length, total);
    emptyEl.style.display = items.length ? 'none' : 'block';
    const dirty = state.plat!=='all'||state.tag!=='all'||state.ver!=='all'||state.q.trim()!=='';
    $('#reset').classList.toggle('show', dirty);
    $('#clearSearch').style.display = state.q ? 'block' : 'none';
    // resumo compacto
    const parts=[]; if(state.plat!=='all') parts.push(state.plat); if(state.tag!=='all') parts.push(state.tag); if(state.ver!=='all') parts.push({ok:'Pode',no:'Não pode',dep:'Depende'}[state.ver]);
    $('#cbSum').innerHTML = parts.length ? parts.map(p=>`<span>${esc(p)}</span>`).join('') : '<span class="none">Sem filtros ativos</span>';
    const cb=$('#cbCount'); cb.style.display=parts.length?'inline-block':'none'; cb.textContent=parts.length;
    $('#cbClear').style.display = dirty ? 'inline-block' : 'none';
    writeHash();
  }

  let countAnim; function animateCount(n,total){
    clearInterval(countAnim); const b=countEl.querySelector('b')||document.createElement('b'); let cur=0; const step=Math.max(1,Math.ceil(n/12));
    countEl.innerHTML=''; countEl.appendChild(b); const tail=document.createElement('span'); countEl.appendChild(tail);
    countAnim=setInterval(()=>{ cur=Math.min(n,cur+step); b.textContent=cur; tail.textContent=` de ${total} ${total===1?'dúvida':'dúvidas'}`; if(cur>=n) clearInterval(countAnim); },24);
  }

  /* ---------- interações nos cards ---------- */
  grid.addEventListener('click', async e=>{
    const tog=e.target.closest('[data-toggle]');
    if(tog){ const id=tog.dataset.toggle; const card=tog.closest('.card'); const open=!card.classList.contains('open'); card.classList.toggle('open',open); tog.setAttribute('aria-expanded',open); tog.querySelector('.more-hint').firstChild.textContent = open?'Fechar ':'Ver resposta completa '; if(open) state.open.add(id); else { state.open.delete(id); if(state.focus===id) state.focus=null; } return; }
    const btn=e.target.closest('[data-act]'); if(!btn) return;
    const d=G.DATA.find(x=>x.id===btn.dataset.id); if(!d) return;
    const plain=`${d.q}\n${PILL[d.v]}: ${strip(d.a)}\nFonte oficial: ${d.src}\n${cardUrl(d.id)}`;
    if(btn.dataset.act==='link'){ await copy(cardUrl(d.id)); toast('Link do card copiado'); }
    if(btn.dataset.act==='copy'){ await copy(plain); toast('Resposta copiada'); }
    if(btn.dataset.act==='wa'){ window.open('https://wa.me/?text='+encodeURIComponent(plain),'_blank','noopener'); }
    if(btn.dataset.act==='report'){ openReport(d); }
  });

  /* ---------- filtros ---------- */
  function bindChips(id,key){ const el=$(id); el.addEventListener('click', e=>{ const chip=e.target.closest('.chip'); if(!chip) return; el.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed','false')); chip.setAttribute('aria-pressed','true'); state[key]=chip.dataset.f; render(); }); }
  bindChips('#fPlat','plat'); bindChips('#fTag','tag'); bindChips('#fVer','ver');
  function setChip(id,val){ $(id).querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed', c.dataset.f===val?'true':'false')); }
  $$('.mode button').forEach(b=>b.addEventListener('click',()=>{ $$('.mode button').forEach(x=>x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); state.mode=b.dataset.mode; renderCheck(); render(); }));
  search.addEventListener('input',()=>{ state.q=search.value; render(); });
  $('#clearSearch').addEventListener('click',()=>{ search.value=''; state.q=''; render(); search.focus(); });
  $('#quick').addEventListener('click',e=>{ const b=e.target.closest('button[data-q]'); if(!b) return; search.value=b.dataset.q; state.q=b.dataset.q; render(); window.scrollTo({top:$('#count').offsetTop-200,behavior:'smooth'}); });
  document.addEventListener('keydown',e=>{ if(e.key==='/' && document.activeElement!==search && !e.target.closest('input,textarea')){ e.preventDefault(); search.focus(); } if(e.key==='Escape'){ if(document.activeElement===search){ search.value=''; state.q=''; render(); } closeReport(); } });
  function resetAll(){ state.plat='all'; state.tag='all'; state.ver='all'; state.q=''; setChip('#fPlat','all'); setChip('#fTag','all'); setChip('#fVer','all'); search.value=''; render(); }
  $('#reset').addEventListener('click',resetAll); $('#emptyReset').addEventListener('click',resetAll); $('#cbClear').addEventListener('click',resetAll);

  /* ---------- barra compacta ---------- */
  let filtersOpen=false;
  function updateCompact(){ const compact=window.scrollY>200; controls.classList.toggle('compact',compact); if(!compact&&filtersOpen){ filtersOpen=false; controls.classList.remove('open'); $('#cbToggle').setAttribute('aria-expanded','false'); } }
  $('#cbToggle').addEventListener('click',()=>{ filtersOpen=!filtersOpen; controls.classList.toggle('open',filtersOpen); $('#cbToggle').setAttribute('aria-expanded',String(filtersOpen)); });
  const totop=$('#totop');
  window.addEventListener('scroll',()=>{ totop.classList.toggle('show',window.scrollY>600); updateCompact(); },{passive:true});
  totop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  /* ---------- deep link ---------- */
  function writeHash(){
    const p=new URLSearchParams();
    if(state.mode!=='social') p.set('visao',state.mode);
    if(state.plat!=='all') p.set('plat',state.plat);
    if(state.tag!=='all') p.set('tema',state.tag);
    if(state.ver!=='all') p.set('v',state.ver);
    if(state.q.trim()) p.set('q',state.q.trim());
    if(state.focus) p.set('card',state.focus);
    const h=p.toString(); history.replaceState(null,'',h?'#'+h:location.pathname+location.search);
  }
  function readHash(){
    if(!location.hash) return;
    const p=new URLSearchParams(location.hash.slice(1));
    if(p.get('visao')==='midia'){ state.mode='midia'; $$('.mode button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode==='midia'?'true':'false')); }
    if(p.get('plat')){ state.plat=p.get('plat'); setChip('#fPlat',state.plat); }
    if(p.get('tema')){ state.tag=p.get('tema'); setChip('#fTag',state.tag); }
    if(p.get('v')){ state.ver=p.get('v'); setChip('#fVer',state.ver); }
    if(p.get('q')){ state.q=p.get('q'); search.value=state.q; }
    if(p.get('card')){ const d=G.DATA.find(x=>x.id===p.get('card')); if(d){ state.focus=d.id; state.open.add(d.id); if(!d.aud.includes(state.mode)){ state.mode='midia'; $$('.mode button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode==='midia'?'true':'false')); } } }
  }
  function focusCard(){ if(!state.focus) return; const el=document.getElementById('c-'+state.focus); if(!el) return; setTimeout(()=>{ el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.add('flash'); },120); }

  /* ---------- reportar erro (Netlify Forms) ---------- */
  const modal=$('#reportModal');
  function openReport(d){ $('#rCard').value = d ? `${d.id} — ${d.q}` : 'Geral'; $('#rCardLabel').textContent = d ? d.q : 'Sugestão geral sobre o guia'; $('#rMsg').value=''; $('#rOk').style.display='none'; $('#rForm').style.display='block'; modal.classList.add('show'); setTimeout(()=>$('#rMsg').focus(),50); }
  function closeReport(){ modal.classList.remove('show'); }
  $('#reportClose').addEventListener('click',closeReport); modal.addEventListener('click',e=>{ if(e.target===modal) closeReport(); });
  $('#reportGeneral').addEventListener('click',()=>openReport(null));
  $('#rForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const f=e.target; const data=new URLSearchParams(new FormData(f)).toString();
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Enviando…';
    try{ const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:data}); if(!r.ok) throw new Error(r.status);
      f.style.display='none'; $('#rOk').style.display='block'; }
    catch(err){ toast('Não deu pra enviar agora. Tenta de novo em instantes.'); }
    btn.disabled=false; btn.textContent='Enviar';
  });

  /* ---------- changelog + share geral ---------- */
  $('#log').innerHTML = [...G.CHANGELOG].reverse().map(c=>`<li><time>${fmtDate(c.date)}</time><span>${esc(c.text)}</span></li>`).join('');
  $('#version').textContent = `v${G.META.version} · atualizado em ${fmtDate(G.META.updated)}`;
  $('#shareSite').addEventListener('click', async ()=>{ const text=`Pode impulsionar? Guia rápido do que pode e não pode receber mídia em Meta, Google/YouTube, LinkedIn e TikTok, com fonte oficial: ${SITE}`; if(navigator.share){ try{ await navigator.share({title:'Pode impulsionar?',text,url:SITE}); return; }catch(e){} } await copy(SITE); toast('Link do guia copiado'); });
  $('#shareWa').href='https://wa.me/?text='+encodeURIComponent(`Pode impulsionar? Guia rápido do que pode e não pode receber mídia em Meta, Google/YouTube, LinkedIn e TikTok, com fonte oficial: ${SITE}`);

  /* ---------- PWA ---------- */
  if('serviceWorker' in navigator && location.protocol==='https:'){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }

  readHash(); renderCheck(); render(); updateCompact(); focusCard();
})();
