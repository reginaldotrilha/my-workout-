// Evidence-only local history repair. No user data embedded; original local database backed up before changes.
(function(){try{const result=(function repair(db,storage,key,profile,clock){
 if(profile!=='reginaldo'||!Array.isArray(db?.logs))return {status:'skipped'};
 const clone=x=>JSON.parse(JSON.stringify(x));
 const equal=(a,b)=>{if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object')return false;if(Array.isArray(a)!==Array.isArray(b))return false;const ka=Object.keys(a).sort(),kb=Object.keys(b).sort();return ka.length===kb.length&&ka.every((k,i)=>k===kb[i]&&equal(a[k],b[k]));};
 const logs=clone(db.logs), ordered=logs.slice().sort((a,b)=>a.t-b.t);
 let orders=0,rows=0;
 const early=(()=>{try{return JSON.parse(storage.getItem('treino_v1_backup_pre_food_library_v1')||'{}').logs||[]}catch(e){return []}})();
 for(const l of ordered){
  if(!l.exById||!l.ex)continue;
  if(!l.exerciseOrder?.some(Boolean)){
   // Restore only from independently retained initial history/snapshot, never from current plan.
   const old=early.find(x=>x.t===l.t&&x.day===l.day&&equal(x.ex,l.ex));
   const snapshot=ordered.find(x=>x.t>=l.t&&x.planId===l.planId&&x.planSnapshot?.id===l.planId&&x.planSnapshot?.days?.[l.day]?.ex?.length)?.planSnapshot;
   const candidate=snapshot?.days?.[l.day]?.ex?.map(x=>x.id)||[];
   const keys=Object.keys(l.ex);
   if(candidate.length&&candidate.length===keys.length&&new Set(candidate).size===candidate.length&&candidate.every((id,i)=>id&&Array.isArray(l.ex[String(i)])&&equal(l.ex[String(i)],l.exById[id]))&&
    ((old&&Object.keys(old.exById||{}).length===candidate.length&&candidate.every(id=>equal(old.exById[id],l.exById[id])))||(!old&&snapshot?.startedAt<=l.t&&snapshot?.id==='plan_initial'&&snapshot?.name==='Plano ABCD'))){
    l.exerciseOrder=candidate;orders++;
   }
  }
  if(!l.exerciseOrder?.some(Boolean))continue;
  for(const [i,id] of l.exerciseOrder.entries()){
   if(!id||l.exerciseOrder.filter(x=>x===id).length!==1)continue;
   const own=l.ex[String(i)], stored=l.exById[id];
   if(!Array.isArray(own)||!own.length||!Array.isArray(stored)||!stored.length||equal(own,stored))continue;
   const other=l.exerciseOrder.flatMap((x,j)=>x&&x!==id&&Array.isArray(l.ex[String(j)])?l.ex[String(j)]:[]);
   const matches=(a,s)=>a.some(x=>equal(x,s));
   // Require every original series value present, and every contaminant exactly duplicated in another identified exercise.
   if(own.every(s=>matches(stored,s))&&stored.every(s=>matches(own,s)||matches(other,s))&&stored.some(s=>!matches(own,s))){
    l.exById[id]=clone(own);rows++;
   }
  }
 }
 if(!orders&&!rows)return {status:'unchanged',orders,rows};
 const raw=storage.getItem(key);if(raw===null)return {status:'missing-backup'};
 const bk=key+'_backup_before_history_integrity_'+clock;
 storage.setItem(bk,raw);if(storage.getItem(bk)!==raw)return {status:'backup-failed'};
 const updated={...db,logs,u:clock},serial=JSON.stringify(updated);
 storage.setItem(key,serial);if(storage.getItem(key)!==serial)return {status:'write-failed'};
 Object.assign(db,updated);return {status:'repaired',orders,rows};
})(db,localStorage,KEY,typeof ACTIVE_PROFILE==='undefined'?null:ACTIVE_PROFILE,Date.now());window.historyIntegrityReport=result;if(result.status==='repaired'&&typeof push==='function')push();}catch(e){console.warn('History integrity repair skipped',e);}})();
