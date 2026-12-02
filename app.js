/* Pode impulsionar?: app (manual editorial) */
(function(){
  const G = window.GUIA;
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const SITE = G.META.site;
  const PLAT = {Meta:{c:"var(--meta)",l:"Meta"}, Google:{c:"var(--google)",l:"Google / YouTube"}, LinkedIn:{c:"var(--linkedin)",l:"LinkedIn"}, TikTok:{c:"var(--tiktok)",l:"TikTok"}};
  const ORDER = ["Meta","Google","LinkedIn","TikTok"];
  const STAMP = {ok:"Pode", no:"Não pode", dep:"Depende"};

  const state = {mode:"social", plat:"all", tag:"all", ver:"all", q:"", focus:null};
  const list=$('#list'), search=$('#search'), searchM=$('#searchM'), countEl=$('#count'), emptyEl=$('#empty');

  const norm = s => (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  const esc = s => String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const strip = s => String(s).replace(/<[^>]+>/g,"");
  const fmtDate = iso => { const [y,m,d]=iso.split('-'); return `${d}/${m}/${y}`; };
  const cardUrl = id => `${SITE}/#card=${id}`;
  const numOf = {}; G.DATA.forEach((d,i)=>numOf[d.id]=String(i+1).padStart(2,'0'));

  /* tema */
  function applyTheme(t){ document.documentElement.setAttribute('data-theme',t); try{localStorage.setItem('tema',t)}catch(e){} }
  (function(){ let t=null; try{t=localStorage.getItem('tema')}catch(e){} if(!t) t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'; applyTheme(t); })();
  $('#themeBtn').addEventListener('click',()=>applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));

  /* toast / copy */
  let toastT; function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),1700); }
  async function copy(text){ try{ await navigator.clipboard.writeText(text); }catch(e){ const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy')}catch(_){} ta.remove(); } }

  /* checklist */
  function renderCheck(){
    const c=G.CHECK[state.mode];
    $('#checkTitle').textContent=c.title;
    $('#checkWho').textContent= state.mode==='social' ? 'Visão: conteúdo / social' : 'Visão: mídia';
    $('#checkList').innerHTML=c.items.map(i=>`<li>${esc(i)}</li>`).join('');
    $('#checkNote').textContent=c.note;
  }

  /* contagens no índice */
  function counts(){
    const vis=G.DATA.filter(d=>d.aud.includes(state.mode));
    $('#nAll').textContent=vis.length;
    ORDER.forEach(p=>{ $('#n'+p).textContent=vis.filter(d=>d.p===p).length; });
  }

  /* busca com pontuação */
  function score(d,term){
    if(!term) return 0;
    const q=norm(d.q), a=norm(d.a), rest=norm([d.social,d.midia,d.tags.join(' '),d.p,(d.specs?d.specs.items.join(' '):'')].join(' '));
    let s=0; for(const w of term.split(/\s+/).filter(Boolean)){ if(q.includes(w)) s+=5; if(a.includes(w)) s+=2; if(rest.includes(w)) s+=1; }
    if(q.includes(term)) s+=8; return s;
  }

  function entryHtml(d,i,best){
    const links=[{u:d.src,l:d.srcLabel}].concat(d.more||[]);
    const srcHtml=links.map(x=>`<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.l)}</a>`).join(' · ');
    let prat='';
    if(state.mode==='social' && d.social) prat=`<dl class="prat"><dt>Social</dt><dd>${esc(d.social)}</dd></dl>`;
    else if(state.mode==='midia'){ prat=`<dl class="prat"><dt>Mídia</dt><dd>${esc(d.midia)}</dd>${d.social?`<dt>Social</dt><dd>${esc(d.social)}</dd>`:''}</dl>`; }
    const specs=d.specs?`<div class="specs"><div class="t">${esc(d.specs.title)}</div><ul>${d.specs.items.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`:'';
    const fonte=d.fonte==='pratica'?`<span class="fonte-pratica">experiência nas contas</span>`:`<span class="fonte-doc">doc oficial</span>`;
    return `
    <article class="entry" id="c-${d.id}" style="--i:${Math.min(i,24)}" data-id="${d.id}">
      <div class="num">${numOf[d.id]}</div>
      <div>
        ${best?`<div class="best">★ Melhor resposta pra sua busca</div>`:''}
        <div class="plat"><span class="dot" style="background:${PLAT[d.p].c}"></span>${PLAT[d.p].l}</div>
        <div class="head"><h3 class="q">${esc(d.q)}</h3><span class="stamp ${d.v}">${STAMP[d.v]}</span></div>
        <p class="a">${d.a}</p>
        ${prat}${specs}
        <div class="meta"><span>verificado ${fmtDate(d.verified)}</span><span>·</span>${fonte}<span>·</span><span class="src">fonte: ${srcHtml}</span></div>
        <div class="acts">
          <button type="button" data-act="link" data-id="${d.id}">copiar link</button>
          <button type="button" data-act="wa" data-id="${d.id}">mandar no WhatsApp</button>
          <button type="button" data-act="copy" data-id="${d.id}">copiar resposta</button>
          <button type="button" data-act="report" data-id="${d.id}">achou erro?</button>
        </div>
      </div>
    </article>`;
  }

  function render(){
    const term=norm(state.q.trim());
    let items=G.DATA.filter(d=>d.aud.includes(state.mode) && (state.plat==='all'||d.p===state.plat) && (state.tag==='all'||d.tags.includes(state.tag)) && (state.ver==='all'||d.v===state.ver))
      .map(d=>({d,s:score(d,term)}));
    if(term){ items=items.filter(x=>x.s>0).sort((a,b)=>b.s-a.s); }
    const best = term && items.length ? items[0].d.id : null;

    let html='';
    if(!term && state.plat==='all'){
      let i=0;
      for(const p of ORDER){
        const grp=items.filter(x=>x.d.p===p); if(!grp.length) continue;
        html+=`<div class="plat-h"><span class="dot" style="background:${PLAT[p].c}"></span><h3>${PLAT[p].l}</h3><span class="mono">${grp.length} ${grp.length===1?'pergunta':'perguntas'}</span></div>`;
        html+=grp.map(x=>entryHtml(x.d,i++,false)).join('');
      }
    } else {
      html=items.map((x,i)=>entryHtml(x.d,i,x.d.id===best)).join('');
    }
    list.innerHTML=html;

    const total=G.DATA.filter(d=>d.aud.includes(state.mode)).length;
    countEl.innerHTML=`<span><b>${items.length}</b> de ${total}</span>${term?`<span>busca: “${esc(state.q.trim())}”</span>`:''}`;
    emptyEl.style.display=items.length?'none':'block';
    const dirty=state.plat!=='all'||state.tag!=='all'||state.ver!=='all'||state.q.trim()!=='';
    $('#reset').classList.toggle('show',dirty);
    $('#clearSearch').style.display=state.q?'block':'none';
    writeHash();
  }

  /* ações */
  list.addEventListener('click', async e=>{
    const btn=e.target.closest('[data-act]'); if(!btn) return;
    const d=G.DATA.find(x=>x.id===btn.dataset.id); if(!d) return;
    const plain=`${numOf[d.id]} · ${d.q}\n${STAMP[d.v].toUpperCase()}. ${strip(d.a)}\nFonte oficial: ${d.src}\n${cardUrl(d.id)}`;
    if(btn.dataset.act==='link'){ await copy(cardUrl(d.id)); toast('link copiado'); }
    if(btn.dataset.act==='copy'){ await copy(plain); toast('resposta copiada'); }
    if(btn.dataset.act==='wa'){ window.open('https://wa.me/?text='+encodeURIComponent(plain),'_blank','noopener'); }
    if(btn.dataset.act==='report'){ openReport(d); }
  });

  /* filtros */
  function pressGroup(container, val, attr){ container.querySelectorAll('button['+attr+']').forEach(b=>b.setAttribute('aria-pressed', b.getAttribute(attr)===val?'true':'false')); }
  $('#toc').addEventListener('click',e=>{ const b=e.target.closest('button[data-plat]'); if(!b) return; state.plat=b.dataset.plat; pressGroup($('#toc'),state.plat,'data-plat'); render(); document.getElementById('perguntas').scrollIntoView({behavior:'smooth',block:'start'}); });
  $('#fTag').addEventListener('click',e=>{ const b=e.target.closest('button[data-f]'); if(!b) return; state.tag=b.dataset.f; pressGroup($('#fTag'),state.tag,'data-f'); render(); });
  $('#fVer').addEventListener('click',e=>{ const b=e.target.closest('button[data-f]'); if(!b) return; state.ver=b.dataset.f; pressGroup($('#fVer'),state.ver,'data-f'); render(); });
  $$('.view button').forEach(b=>b.addEventListener('click',()=>{ $$('.view button').forEach(x=>x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); state.mode=b.dataset.mode; renderCheck(); counts(); render(); }));

  function setQ(v){ state.q=v; if(search.value!==v) search.value=v; if(searchM.value!==v) searchM.value=v; render(); }
  search.addEventListener('input',()=>setQ(search.value));
  searchM.addEventListener('input',()=>setQ(searchM.value));
  $('#clearSearch').addEventListener('click',()=>{ setQ(''); search.focus(); });
  document.addEventListener('keydown',e=>{ if(e.key==='/' && !e.target.closest('input,textarea')){ e.preventDefault(); (innerWidth<=900?searchM:search).focus(); } if(e.key==='Escape'){ if(e.target===search||e.target===searchM){ setQ(''); } closeReport(); } });
  function resetAll(){ state.plat='all'; state.tag='all'; state.ver='all'; pressGroup($('#toc'),'all','data-plat'); pressGroup($('#fTag'),'all','data-f'); pressGroup($('#fVer'),'all','data-f'); setQ(''); }
  $('#reset').addEventListener('click',resetAll); $('#emptyReset').addEventListener('click',resetAll);
  $('#mtoggle').addEventListener('click',()=>{ const a=$('#index'); const open=!a.classList.contains('open'); a.classList.toggle('open',open); $('#mtoggle').setAttribute('aria-expanded',String(open)); $('#mtoggle').textContent=open?'Fechar índice':'Índice e filtros'; });

  /* deep link */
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
    if(p.get('visao')==='midia'){ state.mode='midia'; $$('.view button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode==='midia'?'true':'false')); }
    if(p.get('plat')){ state.plat=p.get('plat'); pressGroup($('#toc'),state.plat,'data-plat'); }
    if(p.get('tema')){ state.tag=p.get('tema'); pressGroup($('#fTag'),state.tag,'data-f'); }
    if(p.get('v')){ state.ver=p.get('v'); pressGroup($('#fVer'),state.ver,'data-f'); }
    if(p.get('q')){ state.q=p.get('q'); search.value=state.q; searchM.value=state.q; }
    if(p.get('card')){ const d=G.DATA.find(x=>x.id===p.get('card')); if(d){ state.focus=d.id; if(!d.aud.includes(state.mode)){ state.mode='midia'; $$('.view button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode==='midia'?'true':'false')); } } }
  }
  function focusCard(){ if(!state.focus) return; const el=document.getElementById('c-'+state.focus); if(!el) return; setTimeout(()=>{ el.scrollIntoView({behavior:'smooth',block:'start'}); el.classList.add('flash'); },150); }

  /* reportar */
  const modal=$('#reportModal');
  function openReport(d){ $('#rCard').value=d?`${d.id}: ${d.q}`:'Geral'; $('#rCardLabel').textContent=d?`${numOf[d.id]} · ${d.q}`:'Sugestão geral (correção ou boa prática)'; $('#rMsg').value=''; $('#rOk').style.display='none'; $('#rForm').style.display='block'; modal.classList.add('show'); setTimeout(()=>$('#rMsg').focus(),50); }
  function closeReport(){ modal.classList.remove('show'); }
  $('#reportClose').addEventListener('click',closeReport); modal.addEventListener('click',e=>{ if(e.target===modal) closeReport(); });
  $('#reportGeneral').addEventListener('click',()=>openReport(null));
  $('#rForm').addEventListener('submit', async e=>{
    e.preventDefault(); const f=e.target; const data=new URLSearchParams(new FormData(f)).toString();
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Enviando…';
    try{ const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:data}); if(!r.ok) throw new Error(r.status); f.style.display='none'; $('#rOk').style.display='block'; }
    catch(err){ toast('não deu pra enviar agora, tenta de novo'); }
    btn.disabled=false; btn.textContent='Enviar';
  });

  /* pergunte */
  $('#askForm').addEventListener('submit', async e=>{
    e.preventDefault(); const f=e.target; const data=new URLSearchParams(new FormData(f)).toString();
    const btn=f.querySelector('button[type=submit]'); btn.disabled=true; btn.textContent='Enviando…';
    try{ const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:data}); if(!r.ok) throw new Error(r.status); f.classList.add('sent'); toast('pergunta enviada'); }
    catch(err){ toast('não deu pra enviar agora, tenta de novo'); }
    btn.disabled=false; btn.textContent='Enviar pergunta';
  });

  /* boas práticas, changelog, share */
  $('#bp').innerHTML=G.BOAS.map(g=>`<div class="g"><h3>${esc(g.grupo)}</h3><dl>${g.itens.map(i=>`<dt>${esc(i.t)}</dt><dd>${esc(i.d)}</dd>`).join('')}</dl></div>`).join('');
  $('#log').innerHTML=[...G.CHANGELOG].reverse().map(c=>`<li><time>${fmtDate(c.date)}</time><span>${esc(c.text)}</span></li>`).join('');
  $('#version').textContent=`versão ${G.META.version} · atualizado em ${fmtDate(G.META.updated)}`;
  const shareText=`Pode impulsionar? O que pode e não pode receber mídia em Meta, Google/YouTube, LinkedIn e TikTok, com fonte oficial: ${SITE}`;
  $('#shareSite').addEventListener('click', async ()=>{ if(navigator.share){ try{ await navigator.share({title:'Pode impulsionar?',text:shareText,url:SITE}); return; }catch(e){} } await copy(SITE); toast('link do guia copiado'); });
  $('#shareWa').href='https://wa.me/?text='+encodeURIComponent(shareText);

  const totop=$('#totop'); window.addEventListener('scroll',()=>totop.classList.toggle('show',scrollY>700),{passive:true}); totop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
  if('serviceWorker' in navigator && location.protocol==='https:'){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }

  readHash(); renderCheck(); counts(); render(); focusCard();
})();
