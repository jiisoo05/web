const gameBooks = {'원신':genshinBook,'명조':wuwaBook,'젠레스 존 제로':zzzBook};
const rankBasis = {
  '스타레일':'4.7 · 혼돈의 기억, 허구 이야기, 종말의 환영',
  '원신':'7.2 · 나선 비경 12층의 역할별 기여도와 편성 편의성',
  '명조':'3.8 · 역경의 탑 고난도, 역할별 기여도',
  '젠레스 존 제로':'3.4 전반 · 시유 방어전 격변 구간과 위험한 강습전 일반 시련'
};
function applyGameRankings(){
  for(const [game,roster] of Object.entries(gameCharacters)){
    const order=new Map(rankings[game].rows.map(([name,tier,path,element],i)=>[name,{tier,path,element,i}]));
    for(const c of roster){
      const row=order.get(c.name);
      c.tier=row?.tier??'미정';
      if(row){ c.path=row.path; c.element=row.element; }
    }
    roster.sort((a,b)=>(order.get(a.name)?.i??999)-(order.get(b.name)?.i??999));
  }
}
function guideLinks(rows){
  const used=new Set();
  return rows.map(s=>{
    const url=typeof s==='string'?s:s.url;
    if(!/^https:\/\//.test(url)||used.has(url))return '';
    used.add(url);
    return '<a target="_blank" rel="noopener noreferrer" href="'+escapeHTML(url)+'">'+escapeHTML(s.label||new URL(url).hostname.replace(/^www\./,''))+' ↗</a>';
  }).join('');
}
function showRankNote(){
  document.querySelector('#rankNote').innerHTML='<strong>'+rankBasis[currentGame]+'</strong> · 2026. 12. 15 기준<br>여러 공략과 실전 자료를 종합한 참고용 티어입니다. 같은 티어 안의 순서는 성능 차이를 의미하지 않습니다.<details class="book-links"><summary>티어표 출처</summary>'+guideLinks(rankings[currentGame].links)+'</details>';
}
function guideProse(value){
  if(!value)return '';
  const text=localizeBuild(Array.isArray(value)?value.join(' · '):String(value));
  return railText(text.replaceAll('낫다.', '낫습니다.').replaceAll('적다.', '적습니다.').replaceAll('교대다.', '교대입니다.').replaceAll('빌드다.', '빌드입니다.').replaceAll('비례야.', '비례합니다.').replaceAll('어렵다.', '어렵습니다.').replaceAll('우선순위다.', '우선순위입니다.').replaceAll('전용 선택.', '전용 선택지입니다.').replace(/이야\./g,'입니다.').replace(/아니야\./g,'아닙니다.')
    .replace(/(먼저|예외|사례)야\./g,'$1입니다.').replace(/(있|않|적|맞|좋|높|잡|넘|같|많|없|낮|괜찮|받|좁|넓)[어아]\./g,'$1습니다.')
    .replace(/(해|써|줘|돼|봐|춰|겨|려|져|워|켜|꿔|가|커|라|어|아)\./g,'$1요.')
    .replace(/(먼저|순위|대체|딜러|서포터|버퍼|가이드|무기|법구|후보|예시|선택지|용도|지점|대안|이점|손해|효율적|참고값|예|전용 선택)다?\.(?=\s|$)/g,'$1입니다.')
    .replace(/(담당|지원|고려|검토|보조|충족|테스트|활용|보완|우선 투자)\./g,'$1합니다.')
    .replaceAll('짠다.','짭니다.').replaceAll('암흑를','암흑을'));
}
function renderGameGuide(c,d){
  const g=previewGames[currentGame], book=gameBooks[currentGame];
  const gi=book===genshinBook, ww=book===wuwaBook, zz=book===zzzBook;
  const e=v=>escapeHTML(v??''), prose=v=>e(guideProse(v));
  const icon=(x,cls='rg-icon')=>guideImage(x?.image,'',cls);
  const chip=v=>v?'<span class="rg-tag primary">'+e(v)+'</span>':'';
  const line=(key,v)=>v&&(!Array.isArray(v)||v.length)?buildLine(key,guideProse(v)):'';
  const card=(title,body)=>body?'<section class="detail-info-card build-card rail-section book-card"><h2>'+e(title)+'</h2>'+body+'</section>':'';
  const fold=(label,body,open=false)=>body?'<details class="rail-fold"'+(open?' open':'')+'><summary>'+e(label)+'</summary>'+body+'</details>':'';
  const pair=(a,b)=>'<div class="build-pair">'+a+b+'</div>';
  const rows=(items,fn)=>(items||[]).map(fn).join('');
  const badges=arr=>'<div class="rg-tags">'+arr.filter(Boolean).map(v=>/^★ [45]$/.test(v)?'<span class="guide-rarity" data-stars="'+v.slice(-1)+'">'+v+'</span>':chip(v)).join('')+'</div>';
  const src=d.sources[0]||{}, meta=book.metadata;
  const scale=ww?d.scaling.key.split('/').map(x=>({ATK:'공격력',DEF:'방어력',ER:'공명 효율',HP:'HP'})[x]||x).join(' · '):gi?d.scaling.join(' · '):d.scaling;
  const stats=d.statTargets;
  const goal=(name,value,note)=>'<div><strong>'+e(name)+'</strong><p>'+prose(value)+'</p>'+(note?'<small>'+prose(note)+'</small>':'')+'</div>';
  const targets=gi?
    '<div class="rg-goals">'+goal('우선 확인',stats.minimum)+goal('실전 세팅',stats.comfortable)+'</div>'+line('종결 참고',stats.endgame)+
    rows(stats.conditionalValues,x=>line([x.stat,x.kind].filter(Boolean).join(' · '),[x.value,x.condition].filter(Boolean)))+line('적용 조건',stats.notes||stats.critRule):
    ww?rows(stats.required,x=>line(x.stat,x.condition))+line('실전 세팅',stats.practical)+'<h3>종결 참고 범위</h3><div class="book-numbers">'+rows(stats.endgame,x=>goal(x.stat,x.value))+'</div>'+line('파티와 장비 전제',stats.condition)+line('조정 방법',stats.diagnostic):
    '<h3>60레벨 참고 수치</h3><p>장비 발동 조건과 실전 참고 범위를 구분해 주세요. 범위의 양 끝은 필수 수치와 종결 수치를 뜻하지 않습니다.</p><div class="book-numbers">'+rows(stats,x=>goal(x.stat,x.target||'조건 확인',[x.level,x.condition,x.teamMode].filter(Boolean).join(' · ')))+'</div>';
  const version=gi?d.sourceBuildVersion:ww?src.buildVersion:null;
  const intro=card('먼저 올릴 스탯',badges([scale,d.buildName,d.status,zz?d.rank+'급':null])+
    line('육성 방향',gi?d.notes:ww?d.scaling.guide:d.nextUpgrade)+targets+
    '<div class="book-version">'+e(currentGame)+' '+e(meta.version||meta.patch)+' · 2026. 12. 15 수록'+(version?' · 빌드 자료 '+e(version):'')+
    (src.reviewVersion?' · 검토 버전 '+e(src.reviewVersion):'')+(d.recommendationsUpdated?' · 추천 기준일 '+e(new Date(d.recommendationsUpdated).toLocaleDateString('ko-KR')):'')+'</div>');
  function equipment(x,pool,tags,desc,extra=''){
    const item=pool.find(i=>x.id&&i.code&&Number(x.id)===Number(i.code))||pool.find(i=>i.name===x.name)||(gi&&pool===g.sets?artifactPieces(x,pool)[0]:null);
    return '<article class="guide-cone'+(item?'':' book-text')+'">'+icon(item,'guide-image')+'<div><div class="guide-cone-meta"><strong>'+e(x.name)+'</strong></div>'+badges(tags)+(desc?'<p>'+prose(desc)+'</p>':'')+extra+'</div></article>';
  }
  const weapons=list=>rows(list,x=>equipment(x,g.weapons,[
      x.rank?x.rank+'급':x.rarity?'★ '+x.rarity:null,ww?x.recommendation:x.type,x.substat||x.secondaryStat||x.mainStat,
      ww&&x.refinement?'비교 단계 '+x.refinement:x.refinement,x.obtain||x.access||x.acquisition],x.reason||x.why));
  function weaponPanel(list){
    const show=x=>x.signature||x.type==='전용 후보'||x.recommendation?.startsWith('전용');
    const featured=list.filter((x,i)=>i<3||show(x));
    const rest=list.filter(x=>!featured.includes(x));
    return weapons(featured)+fold('다른 후보 '+rest.length+'개',weapons(rest));
  }
  const setItem=(x,n)=>equipment(x,g.sets,[(n||x.pieces)?(n||x.pieces)+'세트':'',...(x.triggers||[])],x.why||x.reason,
    gi?'<div class="book-parts">'+rows(artifactPieces(x,g.sets),v=>'<div>'+icon(v)+'<small>'+e(v.path)+'</small></div>')+'</div>':'');
  function gearPanel(gear){
    if(ww)return rows(gear.builds,(b,i)=>fold(b.category||'세팅 '+(i+1),
      line('발동 조건',b.conditions)+rows(b.sets,x=>setItem(x))+
      (b.flexSetGroups?.length?'<h3>아래에서 2세트 효과 '+e(b.chooseTwoPieceSets)+'개 선택</h3>'+rows(b.flexSetGroups,group=>rows(group,x=>setItem(x,2))):'')+
      (b.mainEchoes.length?'<h3>주 에코 후보</h3>'+rows(b.mainEchoes,x=>equipment(x,g.extra.find(v=>v[0]==='에코')[1],[],x.why)):''),!i));
    return rows(gear.sets,(x,i)=>{
      const body=x.components?.length?line('2세트 조합',x.reason)+rows(x.components,v=>setItem(v,2)):setItem(x);
      const extra=x.twoPiece?.length?'<h3>함께 쓸 2세트 후보</h3>'+rows(x.twoPiece,v=>setItem(v,2)):'';
      return i?fold('대체 세팅 · '+x.name,body+extra):body+extra;
    });
  }
  const mainStats=gear=>gameOptionBoard(gear,g);
  const gearLabel=ww?'화음 이펙트와 주 에코':gi?'성유물':'드라이브 디스크';
  const loadout=card('부위별 추천 주옵션',mainStats(d.gear))+
    pair(card('추천 '+g.weapon,line('전용 장비',d.signature||d.signatureStatus)+weaponPanel(d.weapons)),card(gearLabel,gearPanel(d.gear)))+
    card('다른 육성 방식',rows(d.buildVariants,v=>fold(v.name,mainStats(v.gear)+pair('<div>'+weaponPanel(v.weapons)+'</div>','<div>'+gearPanel(v.gear)+'</div>'))));
  const teams=card('추천 파티 조합',rows(d.teams,(t,i)=>{
    const slots=ww?t.slots:gi?t.members.map(name=>[{name}]):t.members.map(m=>[m]);
    const members=rows(slots,slot=>{
      const m=slot[0],unit=characters.find(x=>x.name===m.name);
      return '<button type="button" class="guide-party-member" data-character="'+e(m.name)+'">'+icon(unit,'rg-face')+memberCategory(unit)+'<strong>'+e(m.name)+'</strong><small>'+e(m.role||book.characters[m.name]?.role)+'</small></button>';
    });
    const alternatives=ww?rows(slots,slot=>line(slot[0].name,slot[0].why)+
      (slot.length>1?fold(slot[0].name+' 자리 대체 후보',groupedChoices(slot.slice(1),m=>line(m.name,m.why||m.role),m=>characters.find(x=>x.name===m.name))):'')):'';
    const boo=t.bangboo?equipment(t.bangboo,g.extra.find(v=>v[0]==='방부')[1],['방부'],''):'';
    return fold((i+1)+' · '+(t.label||t.name||'파티 예시'),badges([t.basis,t.type,t.status])+
      '<div class="book-team" style="--cols:'+slots.length+'">'+members+'</div>'+line('운용 방법',t.reason)+alternatives+boo+line('편성 조건',t.condition||t.conditions),i===0);
  }));
  const icons=(title,arr)=>arr?.length?'<h3>'+e(title)+'</h3><div class="preview-icons">'+rows(arr,x=>'<div>'+icon(x,'growth-skill-icon')+'<span>'+e(x.name)+'</span></div>')+'</div>':'';
  const skillOrder=trainingTable(c,d);
  const materials=(title,items)=>'<div class="rg-materials"><h3>'+e(title)+'</h3><table><tbody>'+rows(items,x=>'<tr><th scope="row">'+e(x.name)+'</th><td>'+Number(x.count).toLocaleString('ko-KR')+'</td></tr>')+'</tbody></table></div>';
  const moves=zz?fold('스킬 유형별 기술명',rows(d.skillIcons,x=>line(x.typeKo,x.moves.map(m=>m.nameKo)))):'';
  const growth=card('스킬과 육성',skillOrder+line('투자 기준',d.skillPriorityDetail)+
    (zz?'<div class="preview-skills">'+rows(c.skills,x=>'<article class="growth-skill"><div class="growth-skill-heading">'+icon(x,'growth-skill-icon')+'<div><small>'+e(x.path)+'</small><strong>'+e(x.name)+'</strong></div></div></article>')+'</div>':skillDescriptions(c))+
    moves+icons(g.bonus,c.bonus)+icons('스킬 트리',c.tree)+
    (d.growth?fold('육성 재료',pair(materials('90레벨 돌파',d.growth.ascensionTo90),materials('특성 1개 · 10레벨',d.growth.talentOneTo10))+line('집계 기준',d.growth.note)):'')+
    (c.art||c.card?fold('캐릭터 일러스트 보기',icon({image:c.card},'preview-artwork')+icon({image:c.art},'preview-artwork')):''));
  return intro+loadout+teams+growth+'<footer class="build-sources">장비와 파티에 따라 목표 수치는 달라질 수 있습니다.<div>'+guideLinks([...kitSources(c,d),...d.sources,...d.teams.map(t=>t.source).filter(Boolean)])+'</div></footer>';
}

// Existing artifact files are keyed by Korean set name. Newer sets use their numeric game IDs.
function artifactPieces(set,pool){
  const extra=[15036,15037,15040,15042,15043,15044,15046,15047].includes(+set.id);
  return ['생명의 꽃','죽음의 깃털','시간의 모래','공간의 성배','이성의 왕관'].map((slot,i)=>{
    const local=pool.find(x=>x.name===set.name && x.path===slot);
    if(local)return local;
    if(extra)return {name:set.name,path:slot,image:'./images/artifacts/UI_RelicIcon_'+Number(set.id)+'_'+[4,2,5,1,3][i]+'.png'};
  }).filter(Boolean);
}
function localizeBuild(s){
  return s.replace(/\(until ([\d.]+%?)(?: (in statscreen|in combat|공격력))?\)/gi,(_,n,scope)=>{
    const amount=n.endsWith('%')?n:Number(n).toLocaleString('ko-KR');
    const where=scope==='in statscreen'?'능력치 화면 기준 ':scope==='in combat'?'전투 중 ':'';
    return '('+where+(n.endsWith('%')?'':'공격력 ')+amount+'까지)';
  });
}
function aboutAgent(c){
  const help=gameHelp[currentGame][c.name];
  return currentGame==='젠레스 존 제로'?help:'';
}
function skillDescriptions(c){
  const data=gameHelp[currentGame][c.name];
  if(!data?.skills)return '';
  const e=escapeHTML;
  const normalize=x=>x.replace(/\?$/,'_');
  return '<div class="kit-list">'+c.skills.map((x,i)=>{
    const entry=data.skills[i];
    if(!entry || normalize(entry[0])!==normalize(x.name))return '';
    const name=x.name.match(/^스킬 \d+$/)?'요리의 달인':x.name==='동굴 속 선인_'?'동굴 속 선인?':x.name;
    const body=entry[1].split('\n').filter(Boolean);
    const format=lines=>lines.map(line=>line.length<26&&!/[.!?:]$/.test(line)&&!line.startsWith('·')?'<h4>'+e(line)+'</h4>':'<p>'+e(line)+'</p>').join('');
    let cut=body.findIndex(line=>line.length>=26||/[.!?]$/.test(line))+1;
    if(!cut||cut>=body.length-1&&entry[1].length<270)cut=body.length;
    const more=body.slice(cut);
    const duplicate=c.skills.some((other,j)=>j!==i&&other.name===x.name);
    const label=duplicate?' · '+(c.skills.slice(0,i).some(y=>y.name===x.name)?'두 번째 형태':'첫 번째 형태'):'';
    return '<article class="kit-card"><div class="kit-heading">'+guideImage(x.image,'','growth-skill-icon')+'<div><small>'+e(x.path+label)+'</small><strong>'+e(name)+'</strong></div></div>'+
      format(body.slice(0,cut))+(more.length?'<details><summary>세부 효과 보기</summary>'+format(more)+'</details>':'')+'</article>';
  }).join('')+'</div>';
}
function kitSources(c,d){
  const id=gameHelp[currentGame][c.name]?.source;
  if(!id)return [];
  if(currentGame==='원신')return [{label:'한국어 특성 자료 · genshin-db',url:'https://github.com/theBowja/genshin-db/blob/main/src/data/Korean/talents/'+id.replaceAll('-','')+'.json'},{label:'성유물 이미지 · Genshin Optimizer',url:'https://github.com/frzyc/genshin-optimizer/tree/main/libs/gi/assets/src/gen/artifacts'}];
  return id==='prydwen'?[{label:'스킬 운용 · Prydwen',url:'https://www.prydwen.gg/wuthering-waves/characters/'+d.slug}]:[{label:'한국어 스킬 자료 · WuwaMetric / Encore',url:'https://github.com/WuwaMetric/WuwaMetric-Data/blob/main/ko-kr/character/'+id+'.json'}];
}

// 부위별 장비 이미지와 능력치 표시. 게임마다 다른 부위 순서와 동순위를 유지합니다.
const optionGlyphs = {
  echo:'M12 2 3 7v10l9 5 9-5V7ZM5 12h3l2-5 3 10 2-7 2 2h2',
  heart:'M12 21 3 12C-2 4 8 0 12 7c4-7 14-3 9 5Z',
  sword:'M8 14 18 4l4-1-1 5-10 10M5 12l8 8M8 17l-5 5',
  shield:'M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z M12 7v9',
  crit:'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M10 12h4m-2-2v4',
  burst:'m13 2-2 7-7-5 4 8-6 3 8 1-1 6 6-7 7 2-4-6 4-6-8 4Z',
  heal:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  energy:'M20 8A9 9 0 1 0 21 14M20 3v5h-5M13 7l-4 6h5l-3 5',
  mastery:'M12 2Q2 13 12 19 22 13 12 2Zm0 17Q3 22 2 10l5 2m10 0 5-2q-1 12-10 9',
  impact:'M14 2 4 14h7l-1 8 10-13h-7Z',
  pierce:'M3 21 20 4m-8 1 9-2-2 9M4 10l10 10m-5-13 8 8',
  anomaly:'M2 13h4l3-9 5 16 4-12 2 5h2',
  focus:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 12l3 3 6-7',
  star:'M12 2Q13 11 22 12 13 13 12 22 11 13 2 12 11 11 12 2Z',
  flower:'M12 8C4-6-2 11 8 12c-13 7 3 15 4 4 7 13 15-3 4-4C29 5 13-3 12 8Zm0 0a4 4 0 1 0 .1 0',
  plume:'M3 21 16 8M6 18Q4 4 21 3q0 12-6 12h-3l-1 3Z',
  sand:'M5 3h14M5 21h14M7 3c0 11 10 7 10 18M17 3c0 11-10 7-10 18',
  cup:'M5 3h14l-1 7a6 6 0 0 1-12 0Zm7 13v5m-5 0h10',
  crown:'M3 6l5 5 4-8 4 8 5-5-2 11H5ZM6 21h12'
};
function optionGlyph(kind) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+optionGlyphs[kind]+'"/></svg>';
}
function optionSymbol(label) {
  if(previewGames[currentGame])return guideImage(suppliedIcon(label), "", "supplied");
  const game=previewGames[currentGame];
  const element=game?.extra.find(([name])=>name==='분류 아이콘')?.[1].find(x=>{
    const key=x.name.replace(/ 속성$/,'');
    return label.startsWith(key+' 피해')||label.startsWith(key+' 원소 피해');
  });
  let src=element?.image;
  if(!game) {
    const type=label.match(/^(물리|바람|번개|양자|얼음|허수|화염) 피해/)?.[1];
    const key=Object.keys(statOptionIcons).find(k=>label.startsWith(k));
    const file=type?type+'속성피해증가 아이콘':label.startsWith('에너지')?'에너지회복효율아이콘':'';
    src=file?'./별빛아카이브_스타레일/images/stats/'+file+'.webp':statOptionIcons[key];
  }
  if(src)return guideImage(src,'',game?'os-element':'os-stat');
  const match=[
    [/치명타 피해|크리티컬 피해/,'burst'],[/치명타|크리티컬|치확/,'crit'],
    [/치유|치료/,'heal'],[/에너지|충전|공명 효율/,'energy'],[/이상/,'anomaly'],[/관통/,'pierce'],
    [/원소 마스터리/,'mastery'],[/충격|격파/,'impact'],[/명중/,'focus'],[/방어|저항|생존/,'shield'],
    [/HP|체력/,'heart'],[/공격|피해/,'sword']
  ].find(([re])=>re.test(label));
  return optionGlyph(match?.[1]||'star');
}
function optionGroups(value) {
  return [value].flat().filter(Boolean).map(v=>localizeBuild(String(v)).replace(/\(도달까지 ([\d,]+%?)\)/g,'($1까지)').replace(/치명타 확률 \/ 피해/g,'치명타 확률 / 치명타 피해').replace(/\s+%/g,'%'));
}
function optionBoard(slots,priority,legend='',portrait='') {
  const e=escapeHTML;
  const option=v=>'<span class="os-option">'+optionSymbol(v)+'<span>'+e(v)+'</span></span>';
  const parts=s=>previewGames[currentGame]?splitOptions(s.replace('강공격 피해% 공격력','강공격 피해% · 공격력')).map(p=>p.separator?'<span class="os-sign">'+e(p.separator)+'</span>':option(p.label)).join(''):s.split(/(\s+(?:[=≥\/]|>{1,3})\s+|\/(?=방어력|고정 공격력|HP))/).map((v,i)=>i%2?'<span class="os-sign">'+e(v.trim())+'</span>':option(v)).join('');
  const columns=slots.map(x=>{
    const provided=suppliedIcon(x.slot,true);
    const image=provided?guideImage(provided,'','supplied'):x.image?guideImage(x.image,'','os-art'):optionGlyph(x.glyph||'star');
    return '<div class="os-cell"><strong>'+e(x.slot)+'</strong><div class="os-picture">'+image+
      (!provided&&x.badge?'<b>'+e(x.badge)+'</b>':'')+'</div><div class="os-options">'+
      optionGroups(x.value).map(v=>'<div>'+parts(v)+'</div>').join('')+'</div></div>';
  }).join('');
  const ranks=optionGroups(priority).flatMap(s=>s.split(/\s+>{1,3}\s+/)).map((v,i)=>
    '<span class="os-chip"><b>'+(i+1)+'</b>'+parts(v)+'</span>').join('');
  return (legend?'<div class="os-legend">'+guideImage(portrait,'','os-echo')+e(legend)+'</div>':'')+
    (slots.length?'<div class="os-grid" style="--slots:'+slots.length+'">'+columns+'</div>':'')+
    (ranks?'<div class="os-priority"><strong>부옵션 우선순위</strong>'+ranks+'</div>':'');
}
function gameOptionBoard(gear,g) {
  if(gear.statLayouts) {
    const set=gear.builds[0].sets[0];
    const image=g.sets.find(t=>t.name===set.name)?.image;
    const echoes=g.extra.find(([name])=>name==='에코')[1];
    const main=gear.builds[0].mainEchoes[0];
    const portrait=echoes.find(x=>x.name===main?.name)?.image;
    const note=portrait?' · 주 에코 예시 '+main.name:'';
    return gear.statLayouts.map(l=>optionBoard(l.mainStats.map(x=>({
      slot:x.cost+'코스트',image,glyph:'echo',badge:String(x.cost),value:x.option
    })),l.substatPriority,'에코 코스트 '+l.costLayout+' · '+set.name+note,portrait)).join('');
  }
  const priority=gear.subStats||gear.substats;
  const first=gear.sets[0];
  if(currentGame==='젠레스 존 제로'){
    const image=g.sets.find(t=>t.name===first.name)?.image;
    return optionBoard(['HP 고정','공격력 고정','방어력 고정',...Object.values(gear.mainStats)].map((value,i)=>({
      slot:(i+1)+'번 디스크',value,image,badge:String(i+1)
    })),priority,'드라이브 디스크 · '+first.name+'');
  }
  const labels=['생명의 꽃','죽음의 깃털','시간의 모래','공간의 성배','이성의 왕관'];
  const pieces=first.components?[]:artifactPieces(first,g.sets);
  return optionBoard(labels.map((slot,i)=>({
    slot,image:pieces.find(t=>t.path===slot)?.image,glyph:['flower','plume','sand','cup','crown'][i],
    value:['HP 고정','공격력 고정'][i]||gear.mainStats[slot]
  })),priority,'성유물 · '+first.name);
}
