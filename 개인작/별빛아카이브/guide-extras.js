// Load one game's reference data on first use, including when opened from disk.
const extras = new Map();
function registerExtra(key, encoded) {
  const bytes = Uint8Array.from(atob(encoded), v => v.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  extras.get(key).resolve(new Response(stream).json());
}
function loadExtra(key) {
  if (!extras.has(key)) {
    const job = {};
    extras.set(key,job);
    job.ready = new Promise((resolve, reject) => {
      job.resolve = resolve;
      const loader = document.createElement('script');
      loader.src = './data/extra-' + key + '.js';
      loader.onerror = reject;
      document.head.append(loader);
    });
  }
  return extras.get(key).ready;
}

async function addGuideExtras(page, character) {
  const game = currentGame;
  const key = {'스타레일':'hsr','젠레스 존 제로':'zzz','명조':'wuwa','원신':'genshin'}[game];
  const content = page.querySelector('.detail-content');
  if (!key || !content) return;
  const [records, icons] = await loadExtra(key);
  if (!content.isConnected || currentGame !== game) return;
  const info = records[character.name];
  if (!info) return;
  const party = info.party, team = party.referenceTeam;
  const units = new Map(characters.map(c => [c.name,c.image]));
  const byId = new Map(Object.values(records).map(c=>[String(c.id),c.name]));
  const txt = v => Array.isArray(v) ? v.map(txt).filter(Boolean).join(' · ') :
    typeof v==='object' && v ? txt(v.name || v.label || v.text) : String(v??'');
  const e = v => escapeHTML(txt(v));
  const rows = (list,fn) => (list||[]).map(fn).join('');
  const para = (v,label='') => txt(v) ? '<p>'+(label?'<b>'+e(label)+'</b> ':'')+e(txt(v).replace(/Bangboo/g,'방부'))+'</p>' : '';
  const sub = v => txt(v) ? '<small>'+e(v)+'</small>' : '';
  const fold = (label,body,open=false) => body ? '<details'+(open?' open':'')+'><summary>'+e(label)+'</summary>'+body+'</details>' : '';
  const pic = path => guideImage(icons[path]||path,'','ex-img');
  const person = m => {
    const name = units.has(m.name)?m.name:byId.get(String(m.id));
    const title = '<strong>'+e(m.name)+'</strong>';
    return name && units.has(name) ? '<button class="ex-unit" type="button" data-character="'+e(name)+'">'+pic(units.get(name))+title+'</button>' : title;
  };
  const lineup = members => '<div class="ex-row">'+rows(members,person)+'</div>';
  const evidence = m => sub([m.evidence,m.basis,m.provenance,m.confidence,m.verification,m.status]);
  const conditions = m => para(m.conditions||m.condition||m.requirements,'편성 조건');
  const groups = list => rows(list, group => {
    const mates = rows(group.recommended,m=>{
      const changes = (group.alternatives||[]).filter(a=>a.replaces.some(r=>r.id!=null&&String(r.id)===String(m.id)||r.name===m.name));
      const options = rows(changes,z=>'<article class="ex-alt">'+person(z)+sub(z.role)+para(z.why)+
        para(z.preserves,'유지되는 효과')+para(z.tradeoff,'교체 시 차이')+conditions(z)+evidence(z)+'</article>');
      return '<div class="ex-mate">'+person(m)+sub(m.role)+para(m.why)+conditions(m)+evidence(m)+
        fold(m.name+' 대체 후보 · '+changes.length,options)+'</div>';
    });
    return '<article class="ex-slot"><h4>'+e(group.label)+'</h4>'+mates+para(group.notes)+'</article>';
  });
  const options = rows(party.separateLineups,(x,i)=>fold((i+1)+' · '+(x.label||'편성 예시'),
    lineup(x.members)+para(x.why||x.note||x.reason||x.context)+conditions(x)+para(x.tradeoff,'교체 시 차이')+
    evidence(x)+rows(x.add||x.recommended||x.members,m=>para(m.why,m.name))+groups(x.groups)));
  const preview = /4\.8|사전 공개/.test(party.patchState||info.state||'');
  const teamBody = sub([party.patchState,team.label==='기준 편성' ? team.label : '비교 기준 · '+team.label])+lineup(team.members)+evidence(team)+
    para(party.summary)+conditions(team)+para(party.notes)+groups(party.groups)+
    fold('다른 팀 편성 · '+party.separateLineups.length,options);
  const section = (name,body) => '<section class="detail-info-card build-card rail-section ex-guide"><h2>'+e(name)+'</h2>'+body+'</section>';
  // 은랑 LV.999는 전용 파티 편성 안내를 사용합니다.
  if (!(key === 'hsr' && String(info.id) === '1506')) {
    const partySection = [...content.querySelectorAll('h2')].find(h=>h.textContent.trim()==='추천 파티 조합')?.parentElement;
    (partySection||content).insertAdjacentHTML(partySection?'afterend':'beforeend',
      section(preview?'사전 공개 · 파티원과 대체 후보':'파티원과 대체 후보',teamBody));
  }
  const materials = m => '<div class="ex-costs">'+para(m.note)+'<div class="ex-grid">'+rows(m.rows,x=>{
    const count = x.count==null||x.count===''?'':'<strong>× '+e(Number(x.count).toLocaleString('ko-KR'))+'</strong>';
    return '<div class="ex-material">'+pic(x.icon)+'<div>'+e(x.name)+count+fold('용도 및 획득 정보',para(x.note))+'</div></div>';
  })+'</div></div>';
  const costs = rows(info.materials,(x,i)=>fold(x.title,materials(x),i===0&&!preview))+
    fold('단계별 필요 재료',rows(info.stages,x=>fold(x.title,materials(x))));
  const entries = list => rows(list,x=>'<article class="ex-entry">'+pic(x.icon)+'<div>'+
    sub(x.type?.startsWith('성유물') && x.name.includes(' 2 + ') ? '성유물 · 2세트 조합' : x.type)+'<strong>'+e(x.name)+'</strong>'+para(x.text,x.effect)+para(x.reason,'추천 이유')+sub(x.note)+
    (x.parts?.length?'<div class="ex-grid">'+rows(x.parts,t=>'<div class="ex-material">'+pic(t.icon)+'<div>'+sub(t.type)+e(t.name)+'</div></div>')+'</div>':'')+'</div></article>');
  const gear = {hsr:'광추',zzz:'W-엔진',genshin:'무기와 성유물',wuwa:'무기'}[key];
  const reference = fold('스킬별 효과 · '+info.skills.length,(key==='zzz'?sub('같은 유형의 기술은 아이콘을 공유합니다.'):'')+entries(info.skills),key==='zzz')+
    fold(gear+' 설명 · '+info.equipment.length,entries(info.equipment));
  const sources = guideLinks([...(info.sources||[]),...(party.sources||[]),...(team.sources||[]),team.source,
    ...party.separateLineups.flatMap(t=>t.sources||[t.source]),
    ...party.groups.flatMap(g=>g.alternatives.flatMap(a=>a.sources||[]))].filter(Boolean));
  const html = section(preview?'사전 공개 · 성장 재료와 재화':'성장 재료와 재화',para(info.scope)+costs)+
    section('스킬과 장비 해설',reference+fold('추가 자료 출처','<div class="build-sources">'+sources+'</div>'));
  const footer = content.querySelector(':scope > .build-sources');
  (footer||content).insertAdjacentHTML(footer?'beforebegin':'beforeend',html);
}
