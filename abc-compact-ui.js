// Compact presentation only; existing handlers and all stored data remain intact.
(function compactABC(){
  if(typeof ACTIVE_PROFILE==='undefined'||ACTIVE_PROFILE!=='reginaldo')return;
  const active=()=>db.training?.current?.programVersion==='reginaldo_abc_upper_v1';
  const root=document.documentElement;
  root.classList.add('reginaldo-neutral-theme');
  const syncClass=()=>root.classList.toggle('abc-upper-layout',active());
  syncClass();
  const st=document.createElement('style');st.textContent=`
    /* Reginaldo's neutral palette, independent of the current plan. */
    :root.reginaldo-neutral-theme{--bg:#F2F4F7;--card:#FFFFFF;--ink:#202B3A;--mute:#5F6C7C;--line:#D7DDE5;--acc:#355B8C;--accink:#FFFFFF;--hot:#A04455;--ok:#E7EEF8;color-scheme:light}
    @media(prefers-color-scheme:dark){
      :root.reginaldo-neutral-theme:not([data-theme="light"]){--bg:#111821;--card:#1B2431;--ink:#E8EDF4;--mute:#ACB8C9;--line:#364355;--acc:#9ABBE9;--accink:#14243A;--hot:#F3A3AF;--ok:#263951;color-scheme:dark}
    }
    :root.reginaldo-neutral-theme[data-theme="dark"]{--bg:#111821;--card:#1B2431;--ink:#E8EDF4;--mute:#ACB8C9;--line:#364355;--acc:#9ABBE9;--accink:#14243A;--hot:#F3A3AF;--ok:#263951;color-scheme:dark}
    .reginaldo-neutral-theme .primary{background:var(--acc);color:var(--accink)}
    .reginaldo-neutral-theme .chk[aria-pressed="false"]{color:var(--mute)}
    .reginaldo-neutral-theme .nav button[aria-pressed="true"]{border-color:var(--acc)}
    .reginaldo-neutral-theme .chk:focus-visible,.reginaldo-neutral-theme button:focus-visible,.reginaldo-neutral-theme input:focus-visible,.reginaldo-neutral-theme select:focus-visible{outline-color:var(--acc)}

    .abc-upper-layout body{font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:15px;line-height:1.35}
    .abc-upper-layout main{max-width:620px;padding:12px 12px 90px}
    .abc-upper-layout h1,.abc-upper-layout h2,.abc-upper-layout h3{font-family:inherit;letter-spacing:-.025em}
    .abc-upper-layout h1{font-size:27px;font-weight:750}.abc-upper-layout h3{font-size:16px;font-weight:650}
    .abc-upper-layout .profile-bar{margin:0 0 3px}.abc-upper-layout #sub{font-size:12px;margin:4px 0 11px}
    .abc-upper-layout .nav{gap:4px;padding:4px;border:1px solid var(--line);border-radius:13px;background:var(--card);margin-bottom:12px}
    .abc-upper-layout .nav button{border:0;border-radius:9px;min-height:42px;font-family:inherit;font-size:13px;padding:8px 3px}
    .abc-upper-layout .nav button[aria-pressed=true]{background:var(--ok);color:var(--acc)}
    .abc-upper-layout #vTreino #weeklyPlanner{display:none!important}
    .abc-upper-layout #planSummary{border-radius:12px;padding:10px 12px;margin-bottom:8px}
    .abc-upper-layout #planSummary b{font-size:14px}
    .abc-upper-layout #tabs.named-workout-tabs:not(.hidden){display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;overflow:visible;margin:0 0 9px;padding:0}
    .abc-upper-layout #tabs.named-workout-tabs button{min-width:0;min-height:62px!important;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:4px;padding:6px 3px!important;font-family:inherit}
    .abc-upper-layout #tabs .workout-letter{height:25px!important;width:25px!important;border-radius:7px;font:700 15px/1 system-ui!important}
    .abc-upper-layout #tabs .workout-tab-copy strong{font-family:inherit;font-size:11px!important;line-height:1.2;white-space:normal}
    .abc-upper-layout #tabs .workout-tab-copy small{display:none}
    .abc-upper-layout .abc-session{padding:10px 12px;margin:0 0 9px;background:var(--card);border:1px solid var(--line);border-radius:12px}
    .abc-upper-layout .abc-session-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
    .abc-upper-layout .abc-session-top b{font-size:15px}.abc-upper-layout .abc-session-top strong{font-size:13px;color:var(--acc);white-space:nowrap}
    .abc-upper-layout .abc-session small{display:block;color:var(--mute);font-size:11px;margin:5px 0}
    .abc-upper-layout .abc-track{height:5px;border-radius:8px;background:var(--line);overflow:hidden}
    .abc-upper-layout .abc-track i{height:100%;display:block;background:var(--acc)}
    .abc-upper-layout #list>.ex.collapsible-exercise{padding:10px 11px;margin:0 0 8px;border-radius:12px;border-width:1px}
    .abc-upper-layout #list>.collapsible-exercise .ex-h{gap:6px;align-items:center}
    .abc-upper-layout #list>.collapsible-exercise .ex-h h3{font-size:16px;line-height:1.25;flex:1}
    .abc-upper-layout #list>.collapsible-exercise .tgt{font-size:12px}
    .abc-upper-layout #list>.collapsible-exercise .muscle-map,
    .abc-upper-layout #list>.collapsible-exercise .ex-art,
    .abc-upper-layout #list>.collapsible-exercise .real-photo-box,
    .abc-upper-layout #list>.collapsible-exercise .catalog-photo-fallback,
    .abc-upper-layout #list>.collapsible-exercise .how,
    .abc-upper-layout #list>.collapsible-exercise img{display:none!important}
    .abc-upper-layout #list>.collapsible-exercise .last-load{font-size:12px;margin:4px 0}
    .abc-upper-layout .abc-execution{display:inline-flex;align-items:center;min-height:32px;font-size:12px;color:var(--acc);font-weight:600;text-decoration:none;margin:0 0 4px}
    .abc-upper-layout #list>.collapsible-exercise .abc-muscle-label{display:flex!important;flex-wrap:wrap;gap:5px;margin:5px 0 7px;align-items:center}
    .abc-upper-layout .abc-muscle-primary,.abc-upper-layout .abc-muscle-secondary{font:650 11px/1.35 system-ui,sans-serif;border-radius:5px;padding:3px 7px}
    .abc-upper-layout .abc-muscle-primary{color:var(--acc);background:var(--ok);border:1px solid var(--line)}
    .abc-upper-layout .abc-muscle-secondary{color:var(--mute);background:var(--bg);border:1px solid var(--line)}
    .abc-upper-layout .abc-execution:focus-visible{outline:2px solid var(--acc)}
    .abc-upper-layout #list .set{gap:5px;margin-top:5px}
    .abc-upper-layout #list .set.has-rir{grid-template-columns:20px minmax(0,1fr) minmax(0,1fr) minmax(42px,55px) 44px}
    .abc-upper-layout #list .set input,.abc-upper-layout #list .set select{font-family:inherit}
    .abc-upper-layout #list .set .chk{width:44px;height:44px}
    .abc-upper-layout #list .collapse-toggle{width:40px;height:40px;flex-basis:40px}
    .abc-upper-layout #list .session-ex-actions{margin:0 0 5px}
    .abc-upper-layout #list .progression-hint{font-size:12px;padding:5px 7px;margin:4px 0}
    .abc-upper-layout #list .ideal-reps-reference{font-size:11px}
    .abc-upper-layout #finish{font:650 16px system-ui;padding:14px;border-radius:12px}
    .abc-upper-layout #vComida .ex,.abc-upper-layout #vProg .ex{border-radius:12px;border-width:1px}
    @media(max-width:360px){.abc-upper-layout #list>.collapsible-exercise .ex-h h3{font-size:14px}.abc-upper-layout #list>.collapsible-exercise .tgt{font-size:11px}}
  `;document.head.appendChild(st);
  const updateThemeColor=()=>{const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=getComputedStyle(root).getPropertyValue('--bg').trim();};
  updateThemeColor();
  if(typeof matchMedia==='function'){const media=matchMedia('(prefers-color-scheme: dark)');if(media.addEventListener)media.addEventListener('change',updateThemeColor);else if(media.addListener)media.addListener(updateThemeColor);}
  if(typeof MutationObserver==='function')new MutationObserver(updateThemeColor).observe(root,{attributes:true,attributeFilter:['data-theme']});
  const muscleLabel=function muscleLabel(name,item){
 const n=String(name||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/pull[\s_-]*over/.test(n))return ['Peito','Costas'];
 if(/crucifixo invertido|face pull|rear delt|reverse pec/.test(n))return ['Ombro posterior','Costas'];
 if(/supino|chest press|pec deck|crucifixo|crossover/.test(n))return ['Peito'];
 if(/puxada|remada|barra fixa|pulldown|pullup|encolhimento/.test(n))return ['Costas'];
 if(/rosca|biceps/.test(n))return ['Bíceps'];
 if(/triceps|mergulho|dip/.test(n))return ['Tríceps'];
 if(/elevacao lateral/.test(n))return ['Ombro lateral'];
 if(/desenvolvimento|shoulder press|elevacao frontal/.test(n))return ['Ombros'];
 if(/leg press|agachamento/.test(n))return ['Quadríceps','Glúteos'];
 if(/extensora/.test(n))return ['Quadríceps'];
 if(/stiff|romeno/.test(n))return ['Posterior de coxa','Glúteos'];
 if(/flexora/.test(n))return ['Posterior de coxa'];
 if(/panturrilha/.test(n))return ['Panturrilhas'];
 if(/abdominal|prancha|crunch/.test(n))return ['Abdômen'];
 if(/abdutora|hip thrust/.test(n))return ['Glúteos'];
 if(/adutora/.test(n))return ['Adutores'];
 return item?.group?[item.group]:['Grupo não identificado'];
};
  function decorate(){
    syncClass();if(!active())return;
    const planner=document.getElementById('weeklyPlanner');if(planner)planner.remove();
    const sub=document.getElementById('sub');if(sub)sub.textContent='Seu ritmo · sem dias fixos';
    const list=document.getElementById('list'),finish=document.getElementById('finish');
    if(!list||!finish||finish.classList.contains('hidden'))return;
    const cards=[...list.querySelectorAll(':scope > .ex.collapsible-exercise')].filter(c=>c.querySelector('.set'));
    if(!cards.length)return;
    const rows=cards.flatMap(c=>[...c.querySelectorAll('.set')]);
    const done=rows.filter(r=>r.querySelector('.chk')?.getAttribute('aria-pressed')==='true').length;
    const finished=cards.filter(c=>[...c.querySelectorAll('.chk')].every(b=>b.getAttribute('aria-pressed')==='true')).length;
    let summary=list.querySelector(':scope > .abc-session');
    if(!summary){
      summary=document.createElement('div');summary.className='abc-session';
      summary.innerHTML='<div class="abc-session-top"><b></b><strong></strong></div><small></small><div class="abc-track" role="progressbar" aria-label="Séries concluídas" aria-valuemin="0"><i></i></div>';
      list.prepend(summary);
    }
    summary.querySelector('b').textContent='Treino '+day+' · '+(db.training.current.days[day]?.name||'');
    summary.querySelector('strong').textContent=done+' / '+rows.length+' séries';
    summary.querySelector('small').textContent=finished+' de '+cards.length+' exercícios concluídos · sequência livre';
    const track=summary.querySelector('.abc-track');track.setAttribute('aria-valuemax',String(rows.length));track.setAttribute('aria-valuenow',String(done));track.firstElementChild.style.width=(100*done/Math.max(1,rows.length))+'%';
    for(const card of cards){
      const name=card.querySelector('.ex-h h3')?.textContent?.trim();if(!name)continue;
      const head=card.querySelector(':scope > .ex-h');
      let label=card.querySelector(':scope > .abc-muscle-label');
      if(!label&&head){label=document.createElement('div');label.className='abc-muscle-label';head.insertAdjacentElement('afterend',label);}
      if(label){const groups=muscleLabel(name,window.ExerciseCatalog?.byName?.(name));label.replaceChildren();groups.forEach((g,i)=>{const chip=document.createElement('span');chip.className=i?'abc-muscle-secondary':'abc-muscle-primary';chip.textContent=g;label.appendChild(chip);});}
      if(card.querySelector(':scope > .abc-execution'))continue;
      const existing=card.querySelector('.how a[href]');
      const a=document.createElement('a');a.className='abc-execution';a.textContent='Ver execução ↗';a.href=existing?.href||'https://www.youtube.com/results?search_query='+encodeURIComponent(name+' execução correta');a.target='_blank';a.rel='noopener noreferrer';
      const hint=card.querySelector(':scope > .last-load')||card.querySelector(':scope > .ex-h');
      if(hint)hint.insertAdjacentElement('afterend',a);
    }
    // Move secondary readiness/catalog below logging without rebuilding their controls.
    for(const selector of ['.muscle-stress-card','.session-catalog-banner']){
      const el=list.querySelector(':scope > '+selector);if(el)list.appendChild(el);
    }
  }
  window.ExerciseCatalog?.ready?.then(()=>requestAnimationFrame(decorate));
  if(typeof renderTabs==='function'){const base=renderTabs;renderTabs=function(){const r=base.apply(this,arguments);decorate();requestAnimationFrame(decorate);return r;};}
  if(typeof renderList==='function'){const base=renderList;renderList=function(){const r=base.apply(this,arguments);decorate();requestAnimationFrame(decorate);return r;};}
})();
