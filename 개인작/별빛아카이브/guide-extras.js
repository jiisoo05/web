// Load one game's reference data on first use, including when opened from disk.
const extras = new Map();
function registerExtra(key, encoded) {
  const bytes = Uint8Array.from(atob(encoded), v => v.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  new Response(stream).json().then(extras.get(key).resolve,extras.get(key).reject);
}
function loadExtra(key) {
  if (!extras.has(key)) {
    const job = {};
    extras.set(key,job);
    job.ready = new Promise((resolve, reject) => {
      job.resolve = resolve;
      job.reject = error=>{extras.delete(key);reject(error);};
      const loader = document.createElement('script');
      loader.src = './data/extra-' + key + '.js' + (['genshin','wuwa','zzz'].includes(key) ? '?v=20261222-review' : '');
      loader.onerror = job.reject;
      document.head.append(loader);
    });
  }
  return extras.get(key).ready;
}

// 원신 정식 출시 상세 자료도 기존 성장 재료 카드의 데이터 형식으로 변환합니다.
const genshin73Farming = [
  [/^「자애」/, '스네즈나야 숙달 비경의 묵상 보상입니다. 월·목·일에 열리고, 낮은 등급 책을 합성해 상위 책으로 바꿀 수 있습니다.',104367],
  [/^「영광」/, '스네즈나야 숙달 비경의 공관 보상입니다. 수·토·일에 열리고, 낮은 등급 책을 합성해 상위 책으로 바꿀 수 있습니다.',104373],
  [/^요정쑥$/, '스네즈나야 테플로 오아시스부터 채집하세요. 속세의 주전자에서도 재배할 수 있습니다.',101273],
  [/^복슬풀$/, '스네즈나야 서리 마루부터 채집하세요. 속세의 주전자에서도 재배할 수 있습니다.',101276],
  [/^부서진 닻$/, '필드 보스 고래 닻잡이 Lv.30 이상 보상입니다. 캐릭터 돌파에 총 46개가 필요합니다.',113093],
  [/^부서진 부싯돌$/, '필드 보스 불가사리 키메라 Lv.30 이상 보상입니다. 캐릭터 돌파에 총 46개가 필요합니다.',113097],
  [/^빛나는 환상의 왕관$/, '주간 보스 메타트론 Lv.70 이상 보상입니다. 같은 보스의 다른 재료가 나왔다면 합성대 전환에서 이상한 꿈의 용매를 사용할 수 있습니다.',113095],
  [/^뒤틀린 가지$/, '주간 보스 도토레 Lv.70 이상 보상입니다. 같은 보스의 다른 재료가 나왔다면 합성대 전환에서 이상한 꿈의 용매를 사용할 수 있습니다.',113088]
];
function genshinPatchMaterialInfo(d, records) {
  const pd=d?.patchDetails;
  if(!pd?.ascensionStages?.length||!pd?.talentStages?.length||!d.growth) return null;
  const known=[...d.growth.ascensionTo90,...d.growth.talentOneTo10];
  const common=new Map();
  let currencies=[];
  for(const rec of Object.values(records)) for(const group of rec.materials||[]){
    if(!currencies.length&&group.title==='모라와 캐릭터 경험치 책') currencies=group.rows;
    for(const item of group.rows||[]) if(item.note&&!common.has(item.name)) common.set(item.name,item.note);
  }
  const noteFor=(name,kind)=>{
    if(common.has(name)&&!/^「/.test(name))return common.get(name);
    if(/^「/.test(name))return '특성 소재 비경에서 획득하거나 합성대에서 상위 등급으로 합성할 수 있습니다.';
    if(kind==='boss')return '필드 보스 토벌 보상입니다. 재료의 게임 내 획득 경로를 확인해 주세요.';
    if(kind==='weekly')return '주간 보스 도전 보상입니다. 재료의 게임 내 획득 경로를 확인해 주세요.';
    return '캐릭터 돌파 및 특성 강화에 필요한 재료입니다. 게임 내 재료 상세의 획득 경로를 확인해 주세요.';
  };
  const bossName=known.find(x=>d.growth.ascensionTo90.includes(x)&&x.count===46)?.name;
  const weeklyName=d.growth.talentOneTo10.find(x=>x.count===6&&!/^「/.test(x.name)&&!d.growth.ascensionTo90.some(y=>y.name===x.name))?.name;
  const row=(name,count)=>{
    const route=genshin73Farming.find(([pattern])=>pattern.test(name));
    return {name,count,icon:known.find(x=>x.name===name)?.image,
      note:route?.[1]||noteFor(name,name===bossName?'boss':name===weeklyName?'weekly':''),
      source:route?'https://wiki.bittopup.com/ko/genshin/materials/'+route[2]:null};
  };
  const sum=(stages,mult=1)=>{
    const total=new Map([['모라',0]]);
    for(const stage of stages){
      total.set('모라',total.get('모라')+stage.mora*mult);
      for(const item of stage.items)total.set(item.name,(total.get(item.name)||0)+item.count*mult);
    }
    return Array.from(total,([name,count])=>row(name,count));
  };
  const asc=sum(pd.ascensionStages), talent=sum(pd.talentStages), allTalents=sum(pd.talentStages,3);
  const levelMora=1672530, heroWit=419;
  const grand=new Map();
  for(const item of [...asc,...allTalents])grand.set(item.name,(grand.get(item.name)||0)+item.count);
  grand.set('모라',grand.get('모라')+levelMora);
  const fullRows=Array.from(grand,([name,count])=>({...row(name,count),approximate:name==='모라'}));
  const expRow={name:'영웅의 경험',count:heroWit,approximate:true,icon:'./images/gi73/heros_wit.png',note:'1권당 경험치 20,000을 얻습니다. 보유량에 따라 다른 경험치 책과 섞어 사용하세요.'};
  fullRows.splice(1,0,expRow);
  const currencyRows=currencies.map(x=>x.name==='모라'?{...row('모라',grand.get('모라')),approximate:true,note:'90레벨 및 특성 3개 Lv.10 기준의 전체 모라입니다. 돌파·특성 강화 5,377,500모라와 레벨업 약 1,672,530모라를 합산했습니다.'}:
    x.name==='영웅의 경험'?expRow:{...x});
  return {
    scope:'돌파 모라는 캐릭터 레벨업 모라와 별도입니다. 경험치 책은 보유량과 현재 경험치에 따라 섞어 쓰면 됩니다.',
    materials:[
      {title:'캐릭터 돌파 합계 · 레벨 상한 90',rows:asc},
      {title:'특성 1개 1→10 합계',rows:talent},
      {title:'일반 공격·전투 스킬·원소폭발 1→10 합계',rows:allTalents,note:'명함의 일반 공격·원소전투 스킬·원소폭발 3종을 모두 1→10으로 올리는 합계입니다.'},
      {title:'모라와 캐릭터 경험치 책',rows:currencyRows.length?currencyRows:[{...fullRows[0]},expRow],note:'캐릭터 레벨업에 쓰는 재화는 돌파 비용과 별도입니다. 경험치 책 조합에 따라 실제 레벨업 비용은 조금 달라질 수 있습니다.',
        combined:{title:'캐릭터 90레벨 + 특성 3개 전체 합계',rows:fullRows,note:'보유 재료와 보상을 차감하기 전의 총량이며, 무기·성유물 육성은 제외합니다.'}}
    ],
    stages:[
      ...pd.ascensionStages.map((x,i)=>({title:'캐릭터 돌파 · '+(i?pd.ascensionStages[i-1].cap:20)+' → '+x.cap,rows:sum([x])})),
      ...pd.talentStages.map(x=>({title:'특성 1개 · '+(x.level-1)+' → '+x.level,rows:sum([x])}))
    ]
  };
}
function growthMaterialSection(info,icons,preview=false) {
  const txt = v => Array.isArray(v) ? v.map(txt).filter(Boolean).join(' · ') :
    typeof v==='object' && v ? txt(v.name || v.label || v.text) : String(v??'');
  const e = v => escapeHTML(txt(v));
  const rows=(list,fn)=>(list||[]).map(fn).join('');
  const para=v=>txt(v)?'<p>'+e(txt(v).replace(/Bangboo/g,'방부'))+'</p>':'';
  const fold=(label,body,open=false)=>body?'<details'+(open?' open':'')+'><summary>'+e(label)+'</summary>'+body+'</details>':'';
  const pic=path=>guideImage(icons[path]||path,'','ex-img');
  const materials=m=>'<div class="ex-costs">'+para(m.note)+'<div class="ex-grid">'+rows(m.rows,x=>{
    const count=x.count==null||x.count===''?'':'<strong>'+(x.approximate?'약 ':'')+'× '+e(Number(x.count).toLocaleString('ko-KR'))+'</strong>';
    return '<div class="ex-material">'+pic(x.icon)+'<div>'+e(x.name)+count+fold('용도 및 획득 정보',para(x.note)+(x.source?guideLinks([{label:'획득처 확인 · 한국어 게임 데이터',url:x.source}]):''))+'</div></div>';
  })+'</div>'+(m.combined?fold(m.combined.title,materials(m.combined)):'')+'</div>';
  const costs=rows(info.materials,(x,i)=>fold(x.title,materials(x),i===0&&!preview))+
    fold('단계별 필요 재료',rows(info.stages,x=>fold(x.title,materials(x))));
  return '<section class="detail-info-card build-card rail-section ex-guide"><h2>'+e(preview?'사전 공개 · 성장 재료와 재화':'성장 재료와 재화')+'</h2>'+para(info.scope)+costs+'</section>';
}

function showExtraFailure(content) {
  if(!content?.isConnected || content.querySelector('.archive-extras-failed'))return;
  const message=document.createElement('p');
  message.className='archive-extras-failed archive-source-state';
  message.textContent='추가 육성·스킬 자료를 불러오지 못했습니다. 현재 공략을 닫았다가 다시 열면 다시 불러옵니다.';
  content.append(message);
}

async function addGuideExtras(page, character) {
  const game = currentGame;
  const key = {'스타레일':'hsr','젠레스 존 제로':'zzz','명조':'wuwa','원신':'genshin'}[game];
  const content = page.querySelector('.detail-content');
  if (!key || !content) return;
  const data=await loadExtra(key).catch(()=>null);
  if(!data){showExtraFailure(content);return;}
  const [records, icons] = data;
  if (!content.isConnected || currentGame !== game) return;
  const info = records[character.name];
  if (!info) {
    // 기존 압축 공략에 아직 등록되지 않은 출시 캐릭터에만 적용합니다.
    const patch=key==='genshin'?genshinPatchMaterialInfo(gameBooks[game]?.characters[character.name],records):null;
    if(patch){
      const footer=content.querySelector(':scope > .build-sources');
      (footer||content).insertAdjacentHTML(footer?'beforebegin':'beforeend',growthMaterialSection(patch,icons));
    }
    return;
  }
  if(!character.guide){
    const levels=await getSkillLevels().catch(()=>null);
    if(!content.isConnected || currentGame!==game)return;
    if(levels) addSkillTables(content,character,key,levels[key],info);
  }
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
  const pic = path => guideImage(icons[path]||(
    path?.endsWith('/파도의내던진한여름.webp')?'./별빛아카이브_스타레일/images/lightcones/파도에 내던진 한여름.webp':path
  ),'','ex-img');
  const resolve = m=>characters.find(x=>x.name===m.name||x.name===byId.get(String(m.id)));
  const person = m => {
    const name = units.has(m.name)?m.name:byId.get(String(m.id));
    const title = '<strong>'+e(m.name)+'</strong>';
    return name && units.has(name) ? '<button class="ex-unit" type="button" data-character="'+e(name)+'"'+portraitRarityAttr(resolve(m),game)+'>'+pic(units.get(name))+title+'</button>' : title;
  };
  const lineup = members => '<div class="ex-row">'+rows(members,person)+'</div>';
  const evidence = m => sub([m.evidence,m.basis,m.provenance,m.confidence,m.verification,m.status]);
  const conditions = m => para(m.conditions||m.condition||m.requirements,'편성 조건');
  const groups = list => rows(list, group => {
    const mates = rows(group.recommended,m=>{
      const changes = (group.alternatives||[]).filter(a=>a.replaces.some(r=>r.id!=null&&String(r.id)===String(m.id)||r.name===m.name));
      const options = groupedChoices(changes,z=>'<article class="ex-alt">'+person(z)+sub(z.role)+para(z.why)+
        para(z.preserves,'유지되는 효과')+para(z.tradeoff,'교체 시 차이')+conditions(z)+evidence(z)+'</article>',resolve);
      return '<div class="ex-mate">'+memberCategory(resolve(m))+person(m)+sub(m.role)+para(m.why)+conditions(m)+evidence(m)+
        fold(m.name+' 대체 후보 · '+changes.length,options)+'</div>';
    });
    return '<article class="ex-slot"><h4>'+e(group.label)+'</h4>'+mates+para(group.notes)+'</article>';
  });
  const options = rows(party.separateLineups,(x,i)=>fold((i+1)+' · '+(x.label||'편성 예시'),
    groupedChoices(x.members||[],m=>person(m)+sub(m.role)+para(m.why),resolve)+para(x.why||x.note||x.reason||x.context)+conditions(x)+para(x.tradeoff,'교체 시 차이')+
    evidence(x)+rows(x.add||x.recommended,m=>para(m.why,m.name))+groups(x.groups)));
  const preview = /4\.8|사전 공개/.test(party.patchState||info.state||'');
  const teamBody = sub([party.patchState,team.label==='기준 편성' ? team.label : '비교 기준 · '+team.label])+lineup(team.members)+evidence(team)+
    para(party.summary)+conditions(team)+para(party.notes)+groups(party.groups)+
    fold('대체 조합과 운용 방법 · '+party.separateLineups.length,options);
  const section = (name,body) => '<section class="detail-info-card build-card rail-section ex-guide"><h2>'+e(name)+'</h2>'+body+'</section>';
  // 은랑 LV.999는 전용 파티 편성 안내를 사용합니다.
  if (!(key === 'hsr' && String(info.id) === '1506')) {
    const partySection = [...content.querySelectorAll('h2')].find(h=>h.textContent.trim()==='추천 파티 조합')?.parentElement;
    (partySection||content).insertAdjacentHTML('beforeend',
      '<div class="ex-guide"><h3 class="guide-subtitle">'+(preview?'사전 공개 · ':'')+'파티원 및 대체 캐릭터 설명</h3>'+teamBody+'</div>');
  }
  const artifactMixes=new Map();
  if(key==='genshin'){
    const d=gameBooks[game].characters[character.name];
    for(const build of [d,...(d.buildVariants||[])])for(const x of build.gear.sets)if(x.components?.length)artifactMixes.set(x.name,x);
  }
  const entries = list => rows(list,x=>x.type?.startsWith('성유물')&&artifactMixes.has(x.name)?artifactDetail(artifactMixes.get(x.name),previewGames[game])+para(x.text):'<article class="ex-entry">'+pic(x.icon)+'<div>'+
    sub(x.type?.startsWith('성유물') && x.name.includes(' 2 + ') ? '성유물 · 2세트 조합' : x.type)+'<strong>'+e(x.name)+'</strong>'+para(x.text,x.effect)+para(x.reason,'추천 이유')+sub(x.note)+
    (x.parts?.length?'<div class="ex-grid">'+rows(x.parts,t=>'<div class="ex-material">'+pic(t.icon)+'<div>'+sub(t.type)+e(t.name)+'</div></div>')+'</div>':'')+'</div></article>');
  const gear = {hsr:'광추',zzz:'W-엔진',genshin:'무기와 성유물',wuwa:'무기'}[key];
  const reference = fold('스킬별 효과 · '+info.skills.length,(key==='zzz'?sub('같은 유형의 기술은 아이콘을 공유합니다.'):'')+entries(info.skills),false)+
    fold(gear+' 설명 · '+info.equipment.length,entries(info.equipment));
  const sources = guideLinks([...(info.sources||[]),...(party.sources||[]),...(team.sources||[]),team.source,
    ...party.separateLineups.flatMap(t=>t.sources||[t.source]),
    ...party.groups.flatMap(g=>g.alternatives.flatMap(a=>a.sources||[]))].filter(Boolean));
  const html = growthMaterialSection(info,icons,preview)+
    (character.guide?'':section('스킬과 장비 해설',reference+fold('추가 자료 출처','<div class="build-sources">'+sources+'</div>')));
  const footer = content.querySelector(':scope > .build-sources');
  (footer||content).insertAdjacentHTML(footer?'beforebegin':'beforeend',html);
}

let levelCache;
function getSkillLevels(){
  if(!levelCache){
    const bytes=Uint8Array.from(atob(levelPayload),c=>c.charCodeAt(0));
    levelCache=new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
  }
  return levelCache;
}
// Each game keeps its own upgrade categories and rank ties.
function trainingTable(c,d) {
  const hsr=currentGame==='스타레일', z=currentGame==='젠레스 존 제로', w=currentGame==='명조';
  const cols=hsr?c.skills.filter((s,i)=>c.skills.findIndex(t=>t.type===s.type)===i&&['일반 공격','전투 스킬','필살기','특성','환락 스킬','기억 정령 스킬','기억 정령 특성'].includes(s.type)).map(s=>[s.type,s.icon]):
    c.skills.filter(s=>z|| (w?['기본 공격','공명 스킬','공명 회로','공명 해방','변주 스킬']:['일반 공격','원소전투 스킬','원소폭발']).includes(s.path)).map(s=>[s.path,s.image]);
  const clean=v=>v.replace(/\s+/g,'').replace(/(?:Memo|M\.)전투스킬/g,'기억정령스킬').replace(/(?:Memo|M\.)특성/g,'기억정령특성').replace(/기억정령특성·스킬/g,'기억정령특성·기억정령스킬');
  const cases={'천야 • 블레이드':'특성=전투 스킬>필살기>일반 공격','엘렌':'일반 공격=특성>필살기=전투 스킬','토오사카린':'전투 스킬','히메코 • 노바':'필살기','길가메시':'필살기'};
  const order=hsr?(cases[c.name]||c.growth.priority):d.skillPriority;
  const orders=w?order:z?[{order}]:order.split(/ or /).map((s,i,a)=>({context:a.length>1?(i?'딜러형':'치유형'):'',order:s.split(/>+=?|→/)}));
  const e=escapeHTML;
  const head=cols.map(([n,src])=>'<th scope="col">'+guideImage(src,'','growth-skill-icon')+'<span>'+e(n)+'</span></th>').join('');
  const row=(title,fn)=>'<tr><th scope="row">'+e(title)+'</th>'+cols.map(([n])=>'<td>'+fn(n)+'</td>').join('')+'</tr>';
  const body=orders.map(({context,order})=>row(orders.length>1?context:'우선순위',name=>{
    const i=order.findIndex(s=>{let v=clean(s);if(name==='특성'||name==='전투 스킬')v=v.replace(/기억정령(특성|전투스킬)/g,'');return v.includes(clean(name))});
    return i<0?'상황별':i+1;
  })).join('')+row('강화 상한',n=>z?(n==='핵심 스킬'?'F':'Lv.12'):hsr&&n==='일반 공격'?'Lv.6':'Lv.10');
  return '<h3 class="guide-subtitle">'+(hsr?'행적':'스킬')+' 우선순위</h3><div class="growth-table-wrap"><table class="growth-table training"><thead><tr><th scope="col">'+(hsr?'행적':'스킬')+'</th>'+head+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}
function levelTable(record,core,key) {
  if(!record)return '';
  const [note,rows,source,levels]=record, e=escapeHTML;
  const sources={hsr:'Mar-7th/StarRailRes',genshin:'theBowja/genshin-db',wuwa:'WuwaMetric/WuwaMetric-Data',zzz:'Genshin-Optimizer/zzz-hakushin-data'};
  const header=rows.map(r=>'<th scope="col">'+e(r[0])+'</th>').join('');
  const values=rows[0].slice(1).map((_,i)=>'<tr><th scope="row">'+(core?['기본','A','B','C','D','E','F'][i]:'Lv.'+(levels?.[i]??i+1))+'</th>'+rows.map(r=>'<td>'+e(r[i+1])+'</td>').join('')+'</tr>').join('');
  return '<details class="growth-values scale-table"><summary>레벨별 수치 확인</summary>'+(note?'<p>'+e(key==='hsr'&&!source?railText(note):note)+'</p>':'')+'<div class="growth-table-wrap" tabindex="0"><table class="growth-table"><thead><tr><th scope="col">'+(core?'단계':'레벨')+'</th>'+header+'</tr></thead><tbody>'+values+'</tbody></table></div><a target="_blank" rel="noopener noreferrer" href="'+e(source||"https://github.com/"+sources[key])+'">수치 출처 · '+e(source?new URL(source).hostname:sources[key])+'</a></details>';
}
function addSkillTables(content,c,key,levels,info) {
  if(c.guide)return;
  const data=levels[c.name];
  if(!data)return;
  const h=key==='hsr',z=key==='zzz';
  const skills=h?railDetails[c.name].skills:c.skills;
  const cards=content.querySelectorAll(h?'.rg-item':z?'.preview-skills .growth-skill':'.kit-card');
  cards.forEach((card,i)=>{
    const s=skills[i];if(!s)return;
    const name=z?s.path:(key==='wuwa'||h)?s.name+'@'+i:s.name;
    const move=z?info.skills.filter(m=>m.type===s.path):[];
    const text=move.map(m=>'<p><b>'+escapeHTML(m.name)+'</b> '+escapeHTML(m.text)+'</p>').join('');
    const table=levelTable(data[name],s.path==='핵심 스킬',key);
    (h?card.lastElementChild:card).insertAdjacentHTML('beforeend',text+table);
  });
  if(!Object.keys(data).length)content.querySelector('.training')?.parentElement.insertAdjacentHTML('afterend','<p class="scale-note">레벨별 수치는 아직 확인되지 않았습니다.</p>');
}
function memberCategory(unit) {
  const path=unit?.path;
  if(!path)return '';
  const icon=currentGame==='스타레일'?starlightAssets.games[path+' 아이콘']:previewGames[currentGame].extra.find(x=>x[0]==='분류 아이콘')?.[1].find(x=>x.name===path)?.image;
  return '<span class="member-kind">'+guideImage(icon,'','guide-path-icon')+escapeHTML(path)+'</span>';
}
function groupedChoices(items,render,resolve) {
  const groups=new Map();
  for(const m of items){
    const unit=resolve(m),path=unit?.path||'기타';
    if(!groups.has(path))groups.set(path,{unit,items:[]});
    groups.get(path).items.push(m);
  }
  return [...groups.values()].map(g=>'<div class="guide-party-group"><h4>'+memberCategory(g.unit)+'</h4>'+g.items.map(render).join('')+'</div>').join('');
}
function suppliedIcon(label,slot=false){
  const k={'원신':'genshin','명조':'wuwa','젠레스 존 제로':'zzz'}[currentGame];
  if(!k)return '';
  const norm=v=>v.normalize('NFKC').toLowerCase().replace(/\([^)]*\)|[\s%]|고정/g,'');
  const table=buildIcons[k][slot?'slots':'stats'];
  return optionFiles[table[norm(label)]]||'';
}


function splitOptions(raw) {
  if (Array.isArray(raw)) return raw.flatMap(splitOptions);
  // Preserve existing text/comparators and parenthesized thresholds, including "3,000".
  raw = String(raw ?? '').replace(/치명타 확률\s*\/\s*피해/g,'치명타 확률 / 치명타 피해');
  const parts = []; let depth = 0, start = 0;
  for (let i=0;i<raw.length;i++) {
    const c=raw[i];
    if (c==='(' || c==='（') depth++;
    else if (c===')' || c==='）') depth=Math.max(0,depth-1);
    if (!depth && '/≥>=→·ㆍ≤≒'.includes(c)) {
      const part=raw.slice(start,i).trim();
      if (part) parts.push({label:part});
      parts.push({separator:c});
      start=i+1;
    }
  }
  const last=raw.slice(start).trim();
  if (last) parts.push({label:last});
  return parts;
}
