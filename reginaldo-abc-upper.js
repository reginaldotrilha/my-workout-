// Reginaldo-only ABC migration; verified local backup before write.
(function(){try{
 const status=(function migrateABC(db,PLAN,storage,KEY,profile,clock){
  if(profile!=='reginaldo')return 'other-profile';
  const old=db?.training?.current,version='reginaldo_abc_upper_v1';
  if(!old||old.programVersion===version)return 'unchanged';
  // Only supersede the known priority plan, never an unrelated custom plan.
  if(!/^reginaldo_abcde_priority_v[45]$/.test(old.programVersion||''))return 'unsupported-plan';
  const drafts=db.draft||{},clone=x=>JSON.parse(JSON.stringify(x));
  if(Object.values(drafts).some(d=>Object.values(d||{}).some(rows=>Array.isArray(rows)&&rows.some(s=>s?.ok))))return 'pending-session';
  const flex=JSON.parse(storage.getItem('treino_workout_flex_v1')||'{}');
  const extra=JSON.parse(storage.getItem('treino_session_extra_sets_v1')||'{}');
  if(Object.entries(flex.sessions||{}).some(([k,s])=>k.startsWith(old.id+':')&&(Object.keys(s?.subs||{}).length||s?.extras?.length))||
     Object.entries(extra.sessions||{}).some(([k,s])=>k.startsWith(old.id+':')&&Object.keys(s||{}).length))return 'pending-session';
  const ex=(id,name,sets,reps)=>({id,name,sets,target:sets+'×'+reps,type:'weight_reps',catalogId:id});
  const next={id:'plan_reginaldo_abc_upper_20261202',name:'ABC · Prioridade Superior',goal:'Recomposição corporal + hipertrofia de peito, costas e bíceps',startedAt:clock,reviewWeeks:12,programVersion:version,schedule:{mode:'sequence'},days:{
    A:{name:'Peito',muscles:'Peito • Ombros • Tríceps',ex:[
      ex('bench_press_barbell','Supino reto com barra',3,'6-10'),ex('incline_dumbbell_press','Supino inclinado com halteres',3,'8-12'),ex('chest_fly','Crucifixo na polia ou peck deck',2,'10-15'),ex('lateral_raise','Elevação lateral',3,'12-15'),ex('triceps_rope_pushdown','Tríceps na polia (corda)',2,'10-15'),ex('seated_calf_raise','Panturrilha sentada',2,'12-20'),ex('cable_crunch','Abdominal na polia',2,'12-20')]},
    B:{name:'Costas & Bíceps',muscles:'Costas • Bíceps • Ombro posterior',ex:[
      ex('lat_pulldown','Barra fixa ou puxada frontal',3,'8-12'),ex('machine_seated_row','Remada sentada na máquina',3,'8-12'),ex('one_arm_dumbbell_row','Remada unilateral com halter',2,'10-12'),ex('ez_bar_curl','Rosca direta com barra EZ',3,'8-12'),ex('incline_dumbbell_curl','Rosca inclinada com halteres',2,'10-12'),ex('rear_delt_fly','Crucifixo invertido',2,'12-15')]},
    C:{name:'Pernas + Superior',muscles:'Pernas • Peito • Costas • Bíceps',ex:[
      ex('leg_press','Leg press',3,'8-12'),ex('romanian_deadlift','Stiff (levantamento terra romeno)',3,'8-12'),ex('leg_extension','Cadeira extensora',2,'10-15'),ex('leg_curl','Mesa flexora',2,'10-15'),ex('machine_chest_press','Chest press na máquina',3,'8-12'),ex('lat_pulldown','Puxada alta com pegada neutra',3,'8-12'),ex('hammer_curl','Rosca martelo',2,'10-15')]}
  }};
  const archive={...clone(old),endedAt:clock,draftSnapshot:clone(drafts)};
  const nextDraft={},used=new Set();
  // Same-day ID match first; then uniquely identifiable moved exercises. Never use index as identity.
  const entries=[];
  for(const [d,def] of Object.entries(old.days||{}))for(const [i,x] of (def.ex||[]).entries()){
    const rows=drafts[d]?.[i];if(x?.id&&Array.isArray(rows))entries.push({d,id:x.id,i,rows});
  }
  for(const [d,def] of Object.entries(next.days))for(const [i,x] of def.ex.entries()){
    const e=entries.find(e=>e.d===d&&e.id===x.id&&!used.has(e));
    if(e){(nextDraft[d]||={})[i]=clone(e.rows.slice(0,x.sets));used.add(e);}
  }
  for(const [d,def] of Object.entries(next.days))for(const [i,x] of def.ex.entries()){
    if(nextDraft[d]?.[i])continue;
    const matches=entries.filter(e=>e.id===x.id&&!used.has(e));
    if(matches.length===1){const e=matches[0];(nextDraft[d]||={})[i]=clone(e.rows.slice(0,x.sets));used.add(e);}
  }
  const raw=storage.getItem(KEY);
  if(raw===null)return 'missing-backup-source';
  const bk=KEY+'_backup_before_abc_upper_'+clock;
  if(storage.getItem(bk)===null)storage.setItem(bk,raw);
  if(storage.getItem(bk)!==raw)return 'backup-failed';
  // Preserve all logs, measurements, nutrition, preferences and other root data verbatim.
  const updated={...db,training:{...db.training,current:next,archived:[...(db.training.archived||[]),archive]},draft:nextDraft,u:clock};
  const serialized=JSON.stringify(updated);
  storage.setItem(KEY,serialized);
  if(storage.getItem(KEY)!==serialized)return 'write-verification-failed';
  Object.assign(db,updated);
  for(const d of Object.keys(PLAN))delete PLAN[d];
  for(const [d,def] of Object.entries(next.days))PLAN[d]={n:def.name,ex:def.ex.map(x=>[x.name,x.target,x.sets,x.id])};
  return 'migrated';
})(db,PLAN,localStorage,KEY,typeof ACTIVE_PROFILE==='undefined'?null:ACTIVE_PROFILE,Date.now());
 window.abcUpperMigrationStatus=status;
 if(status==='migrated'&&typeof push==='function')push();
}catch(e){console.warn('ABC migration skipped',e);window.abcUpperMigrationStatus='error';}})();

// Add the requested exercise once, after a verified local backup.
(function(){try{
 const status=(function addPullover(db,PLAN,storage,KEY,profile,clock){
  if(profile!=='reginaldo')return 'other-profile';
  const p=db?.training?.current;
  if(p?.programVersion!=='reginaldo_abc_upper_v1'||!Array.isArray(p.days?.A?.ex))return 'unsupported-plan';
  if(p.pulloverAdded20261203||p.days.A.ex.some(x=>x.id==='dumbbell_pullover'||/pull[\s_-]*over/i.test(x.name||'')))return 'unchanged';
  const drafts=db.draft||{};
  if(Object.values(drafts).some(d=>Object.values(d||{}).some(rows=>Array.isArray(rows)&&rows.some(s=>s?.ok))))return 'pending-session';
  const flex=JSON.parse(storage.getItem('treino_workout_flex_v1')||'{}');
  const extra=JSON.parse(storage.getItem('treino_session_extra_sets_v1')||'{}');
  const key=p.id+':A',f=flex.sessions?.[key];
  if(Object.keys(f?.subs||{}).length||f?.extras?.length||Object.keys(extra.sessions?.[key]||{}).length)return 'pending-session';
  // Append rather than shift any existing draft or session indexes.
  const oldExercises=p.days.A.ex;
  if(Object.keys(drafts.A||{}).some(k=>!/^\d+$/.test(k)||Number(k)>=oldExercises.length))return 'pending-session';
  const exercise={id:'dumbbell_pullover',name:'Pullover com halter',target:'2×10-15',sets:2,type:'weight_reps',catalogId:'dumbbell_pullover'};
  const raw=storage.getItem(KEY);if(raw===null)return 'missing-backup-source';
  const backupKey=KEY+'_backup_before_pullover_'+clock;
  if(storage.getItem(backupKey)===null)storage.setItem(backupKey,raw);
  if(storage.getItem(backupKey)!==raw)return 'backup-failed';
  const next={...p,pulloverAdded20261203:true,days:{...p.days,A:{...p.days.A,ex:[...oldExercises,exercise]}}};
  const updated={...db,training:{...db.training,current:next},u:clock};
  const serialized=JSON.stringify(updated);
  storage.setItem(KEY,serialized);if(storage.getItem(KEY)!==serialized)return 'write-verification-failed';
  Object.assign(db,updated);
  PLAN.A={n:next.days.A.name,ex:next.days.A.ex.map(x=>[x.name,x.target,Number(x.sets)||1,x.id])};
  return 'added';
})(db,PLAN,localStorage,KEY,typeof ACTIVE_PROFILE==='undefined'?null:ACTIVE_PROFILE,Date.now());
 window.pulloverMigrationStatus=status;
 if(status==='pending-session')window.abcUpperMigrationStatus='pending-session';
 if(status==='added'&&typeof push==='function')push();
}catch(e){console.warn('Pullover addition skipped',e);window.pulloverMigrationStatus='error';}})();
