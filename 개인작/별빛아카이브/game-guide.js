const gameBooks = {'원신':genshinBook,'명조':wuwaBook,'젠레스 존 제로':zzzBook};
// Character rarity is independent of the competitive tier.
function portraitRarity(character, game=currentGame) {
  if (!character) return '';
  if (character.forecast?.watchOnly) return '';
  const name=character.name;
  const normalized=v=>String(v??'').replace(/[\s·•_]/g,'');
  const guide=game==='스타레일' ? (starRailGuides[name] ?? Object.entries(starRailGuides).find(([n])=>normalized(n)===normalized(name))?.[1]) : gameBooks[game]?.characters[name];
  const value=guide?.rarity ?? guide?.rank ?? character.rarity ?? character.forecast?.rarity;
  return value===5||value==='5'||value==='S'?'5':value===4||value==='4'||value==='A'?'4':'';
}
function portraitRarityAttr(character, game=currentGame) {
  const rank=portraitRarity(character,game);
  return rank?' data-portrait-rarity="'+rank+'" title="'+(game==='젠레스 존 제로'?(rank==='5'?'S급':'A급'):rank+'성')+'"':'';
}
const rankBasis = {
  '스타레일':'4.8 출시 초기 · 엘렌/아스트라 야오 참고 평가, 기존 4.7 실전 기록 유지',
  '원신':'원신 7.3 · 기존 캐릭터는 7.2 실전 기록 참고 · 7.3 신규 2명은 편집 기준',
  '명조':'4.0 전반 · 안나 출시 초기 평가 / 기존 3.8 실전 기록 유지',
  '젠레스 존 제로':'3.4 후반 · 카프카 출시 초기 잠정 평가 / 기존 실전 기록 유지'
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
function registerPreviews(){
  for(const [game,entries] of Object.entries(prereleaseTiers)){
    const roster=gameCharacters[game];
    for(const entry of entries){
      let character=roster.find(c=>c.name===entry.name);
      if(character && character.tier!=='미정') continue;
      if(!character){
        character={name:entry.name,tier:'미정',image:entry.portrait.src,path:entry.path,element:entry.element};
        roster.push(character);
      }
      character.forecast=entry;
      characterRoles[game][entry.name]=entry.roles;
    }
  }
}
// Preview status and team composition stay independent of the live ranking.
function forecastTypes(character,compact=false,onlyKeys=null){
  const x=character.forecast, e=escapeHTML;
  if(!x?.typeIcons) return '';
  const rosterInfo=previewGames[currentGame]?.extra?.find(g=>g[0]==='분류 아이콘')?.[1]||[];
  return '<span class="forecast-type-row'+(compact?' forecast-type-compact':'')+'">'+[['path',x.path],['element',x.element]].filter(([k])=>!onlyKeys||onlyKeys.includes(k)).map(([k,label])=>{
    const icon=x.typeIcons[k]||rosterInfo.find(i=>i.name===label||i.name===label+' 속성')?.image;
    const unknown=!label||label==='미정';
    const prefix=k==='path'?(currentGame==='젠레스 존 제로'?'특성 ':currentGame==='스타레일'?'운명의 길 ':'무기 '):(currentGame==='원신'?'원소 ':'속성 ');
    return '<span class="forecast-type-chip">'+(icon?'<span class="forecast-type-icon"><img src="'+e(icon)+'" alt="" loading="lazy"></span>':'')+e(unknown?prefix+'미정':label)+(x.speculativeTypes?.includes(k)?' <small>예상</small>':'')+'</span>';
  }).join('')+'</span>';
}
function forecastParty(character){
  const x=character.forecast,e=escapeHTML;
  if(!x?.party?.length)return x?.partyPending?'<section class="forecast-party" aria-label="예상 파티"><h5>예상 파티 <span>미정</span></h5><p class="forecast-party-note">'+e(x.partyPending)+'</p></section>':'';
  const game=currentGame, roster=gameCharacters[game]||[];
  return '<section class="forecast-party" aria-label="예상 파티"><h5>예상 파티 <span>'+e(x.partyStatus||'초기 테스트')+'</span></h5><div class="forecast-party-grid'+(x.party.length===3?' forecast-party-three':'')+'">'+x.party.map(member=>{
    const c=roster.find(item=>item.name===member.name);
    const photo=c?.image?'<img src="'+e(c.image)+'" alt="" loading="lazy">':'';
    return '<div class="forecast-party-unit'+(c?.name===character.name?' forecast-party-self':'')+'"><span class="forecast-party-avatar mini-avatar"'+(c?portraitRarityAttr(c,game):'')+'>'+photo+'</span><strong>'+e(member.name)+'</strong><small>'+e(member.role)+'</small></div>';
  }).join('')+'</div><p class="forecast-party-note">'+e(x.partyNote||'테스트판 조합이며 정식 출시 후 변경될 수 있습니다.')+'</p></section>';
}
// Announced previews are visible; only unannounced playable rumors are hidden.
function forecastPublicField(character,key){
  return character.forecast?.watchOnly?'':character[key];
}
function forecastPublicTypes(character,compact=false){
  if(!character.forecast)return escapeHTML([character.path,character.element].filter(Boolean).join(' · '));
  return character.forecast.watchOnly?'<span class="forecast-hidden-label">유출 정보 별도</span>':forecastTypes(character,compact);
}
function forecastSpoilerContent(character,detail=false){
  const e=escapeHTML,x=character.forecast;
  const imageSources=x.portrait?[...x.links,{label:'이미지 출처 · '+x.portrait.credit,url:x.portrait.url}]:x.links;
  return '<p class="spoiler-warning">'+(x.officialStory?'공식 세계관 PV 공개 인물입니다. 플레이어블 출시·성능은 미확정이며 스포일러 방지를 위해 이곳에 표시합니다.':x.watchOnly?'아래는 비공식 유출·추측입니다. 플레이어블 출시 자체도 미확정입니다.':'공식 공개 외 세부 스킬·파티·성능은 출시 전 테스트 및 예상 자료이며 변경될 수 있습니다.')+'</p>'+
    '<p class="prerelease-meta">'+e(x.meta)+'</p>'+
    (x.watchOnly&&x.portrait?'<p class="forecast-art-credit">'+e(x.portrait.credit)+'</p>':'')+
    forecastTypes(character)+'<strong>'+e(x.role)+'</strong><p>'+e(x.why)+'</p>'+forecastParty(character)+
    (x.acquisition?'<p class="archive-source-state"><strong>획득 안내</strong> · '+e(x.acquisition)+'</p>':'')+
    (detail && x.previewBuild?.length ? '<div class="prerelease-build">'+x.previewBuild.map(([label,value])=>'<section class="detail-info-card"><h3>'+e(label)+'</h3><p>'+e(value)+'</p></section>').join('')+'</div>':'')+
    '<details class="book-links"><summary>평가 근거와 비교 조건</summary><p>'+e(x.evidence)+'</p>'+
    '<p><strong>출시 후 확인할 내용</strong> · '+e(x.revisit)+'</p>'+guideLinks(imageSources)+'</details>'+
    (!detail?'<button type="button" class="forecast-guide-button" data-character="'+e(character.name)+'">상세 공략 보기</button>':'');
}
function forecastCard(character,detail=false,revealedWatch=false){
  const e=escapeHTML,x=character.forecast;
  const image=detail?'':'<img class="prerelease-portrait'+(x.portrait?'':' rail-preview')+'" src="'+e(character.image)+'" alt="'+e(x.name)+'" loading="lazy">';
  const content=forecastSpoilerContent(character,detail);
  const badge=x.watchOnly?'출시 미확정':x.tier==null?'평가 보류':'예상 '+e(x.tier)+'티어';
  return '<article class="prerelease-card">'+image+
    '<div class="prerelease-card-head"><h4>'+e(detail?'출시 전 전망':x.name)+'</h4>'+
    '<span class="prerelease-badge">'+badge+'</span></div>'+
    (!x.watchOnly||revealedWatch?content:'<details class="forecast-spoiler"><summary><span class="spoiler-tag">유출 정보입니다</span><span class="spoiler-action">클릭해서 확인하기</span></summary><div class="forecast-spoiler-body">'+content+'</div></details>')+
    '</article>';
}
function showPrereleaseTiers(){
  const panel=document.getElementById('prereleaseTierPanel');
  const entries=gameCharacters[currentGame].filter(c=>c.forecast && c.tier==='미정');
  const announced=entries.filter(c=>!c.forecast.watchOnly),watch=entries.filter(c=>c.forecast.watchOnly);
  panel.hidden=!entries.length;
  panel.innerHTML=!entries.length?'':(
    '<section class="prerelease-tiers" aria-labelledby="prerelease-tier-title">'+
    '<h3 id="prerelease-tier-title">출시 전 예상 티어</h3>'+
    '<p class="prerelease-note">공식 캐릭터 소개가 공개된 출시 예정 캐릭터는 이미지와 예상 공략을 바로 표시합니다. 비공식 테스트 정보는 출시 전 변경될 수 있습니다. 공식 플레이어블 소개가 없는 후보는 유출 목록에 별도로 표시하며, 정식 티어는 출시 후 실전 기록으로 결정합니다.</p>'+
    (announced.length?'<div class="prerelease-grid">'+announced.map(c=>forecastCard(c)).join('')+'</div>':'')+
    (watch.length?'<section class="forecast-watch" aria-labelledby="forecast-watch-title"><h4 id="forecast-watch-title" class="watch-heading">추후 등장 · 출시 미확정 관찰 목록</h4><p class="prerelease-note">아직 플레이어블 출시가 확정되지 않은 캐릭터의 정보는 아래에 따로 숨겨두었습니다.</p><details class="forecast-spoiler forecast-watch-spoiler"><summary><span class="spoiler-tag">유출 정보입니다</span><span class="spoiler-action">클릭해서 확인하기</span></summary><div class="forecast-spoiler-body"><div class="prerelease-grid">'+watch.map(c=>forecastCard(c,false,true)).join('')+'</div></div></details></section>':'')+'</section>'
  );
}
function showRankNote(){
  const {conditions,hold,links}=rankings[currentGame];
  document.getElementById("tierEvidence").innerHTML=archiveReviewCard(currentGame,null,"rank");
  const notes=Object.entries(conditions).map(([name,note])=>
    '<li><strong>'+escapeHTML(name)+'</strong> · '+escapeHTML(note)+'</li>').join('');
  document.querySelector('#rankNote').innerHTML=
    '<strong>'+escapeHTML(rankBasis[currentGame])+'</strong> · '+(currentGame==='스타레일'?'2026. 12. 23':currentGame==='명조'?'2026. 12. 22':currentGame==='젠레스 존 제로'?'2027. 01. 01':'2026. 12. 16')+' 기준<br>'+
    '역할과 추천 파티에서의 기여도를 종합한 참고용 티어입니다. 같은 티어 안의 순서는 성능 차이를 의미하지 않습니다.'+
    '<details class="book-links"><summary>캐릭터별 평가 조건</summary><ul>'+notes+'</ul>'+
    (hold?'<p>정규 순위 보류 · '+escapeHTML(hold)+'</p>':'')+'</details>'+
    '<details class="book-links"><summary>티어표 출처</summary>'+guideLinks(links)+'</details>'+
    (currentGame==='젠레스 존 제로' && Date.now() < Date.parse('2027-01-12T04:59:59+09:00') ? '<p class="book-version"><img src="./images/redeem-rewards/zzz-poly.webp" alt="폴리크롬" width="32" height="32" style="vertical-align:middle"> <strong>서프라이즈 배송 중 · 폴리크롬 1,600</strong><br>2027. 1. 1. 11:00 ~ 1. 12. 04:59 (KST) · 인게임 누적 7일 로그인, 로프넷 Lv.5 이상·프롤로그 「토끼와 로프」 완료·이벤트 해금. HoYoLAB 웹 출석과 별도입니다. <a href="https://zenless.hoyoverse.com/ko-kr/news/168539" target="_blank" rel="noopener">공식 안내</a></p>' : '');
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
// These 4-cost pieces preserve the listed Sonata without displacing a useful 3-cost main.
const wuwaFourCostPieces = {
  '불타는 깃털을 펼친 사냥꾼의 그림자': ['6000167','이 화음의 4코스트 장착 후보입니다. 인멸·해방 보너스는 갈브레나의 주력과 맞지 않으므로 코로사우루스를 첫 칸에 두세요.'],
  '마음을 엮은 꿈의 그림자': ['6000192','이 화음에서 4코스트 자리를 채울 때 사용하세요. 다음 딜러에게 공격력 버프를 넘기는 것이 목적이라면 보이드 모스가 첫 칸입니다.'],
  '소리 없이 내려앉은 기도의 눈': ['6000199','응결 서리 지원 세팅에서는 이 에코로 4코스트 주옵션을 챙기고, 다음 응결 딜러를 강화하는 글로모스를 첫 칸에 두세요.'],
  '흐르는 금빛 속 진리의 답': ['6000189','루크의 4코스트 주옵션용입니다. 회절·일반 공격 보너스를 받고 트윈 노바 두 종을 운용하려면 네뷸러스 캐논이 첫 칸입니다.'],
  '추억에 붉게 물든 꽃': ['6000218','이 화음에서 4코스트 주옵션을 챙기는 용도입니다. 공명 해방 주기를 맞추려면 해형살을 첫 칸에 두세요.'],
  '거울 그림자에 번개가 스치는 찰나': ['6000225','전도 지원 세팅은 절식백을 첫 칸에 두고 이 에코로 4코스트 주옵션을 챙기세요. 본인 전도 피해를 올리는 세팅에서는 첫 칸 후보가 됩니다.'],
  '내려앉은 깃털의 노래': ['6000218','수수는 이 에코를 4코스트 자리에 두고, 치료 효과를 올리는 봉정계유를 첫 칸에 두세요. 인멸 강공격 세팅인 양양 · 현령은 천괴중루를 첫 칸에 씁니다.'],
  '빛을 쫓는 별의 고리': ['6000190','실드가 필요하면 스페이스트렉 탐색기를 첫 칸에 두세요. 해방 주기를 앞당기고 싶다면 리액터 허스크를 첫 칸으로 옮겨 공명 효율 10%를 받으세요.']
};
function wuwaEchoEntry(g,id,name=''){
  const catalog=g.extra.find(([label])=>label==='에코')?.[1]||[];
  const record=wuwaMainEchoes[id];
  const image=record?.image||catalog.find(x=>x.image?.endsWith('__'+id+'.webp'))?.image||catalog.find(x=>x.name===name)?.image;
  return record?{...record,image}:null;
}
function renderWuwaMainEchoes(build,g,characterName){
  const e=escapeHTML;
  const seen=new Set();
  const candidates=(build.mainEchoes||[]).filter(x=>!seen.has(x.id)&&seen.add(x.id)).map(x=>({id:String(x.id),name:x.name,...wuwaEchoEntry(g,x.id,x.name)}));
  if(!candidates.length)return '';
  const featured=candidates[0];
  const four=(!candidates.some(x=>x.cost===4)&&featured.cost===3)?wuwaFourCostPieces[build.sets?.[0]?.name]:null;
  const draw=(x,badge,note='',placement='main')=>{
    const photo=guideImage(x.image,'','guide-image');
    const source=x.source?'<a class="wuwa-echo-source" href="'+e(x.source)+'" target="_blank" rel="noopener noreferrer">에코 효과 출처</a>':'';
    return '<article class="guide-cone wuwa-echo-card'+(photo?'':' book-text')+'" data-echo-id="'+e(x.id)+'" data-echo-role="'+placement+'">'+photo+
      '<div><div class="guide-cone-meta"><strong>'+e(x.name)+'</strong></div><div class="rg-tags">'+
      (x.cost?'<span class="rg-tag primary">'+x.cost+'코스트</span>':'')+'<span class="rg-tag">'+e(badge)+'</span></div>'+
      (note?'<p class="wuwa-echo-note">'+e(note)+'</p>':'')+
      '<p>'+e(x.description||'에코 효과는 게임 내 데이터 스테이션에서 확인해 주세요.')+'</p>'+source+'</div></article>';
  };
  // An Echo with a different set is a separate setup, not a replacement preserving that Sonata.
  const alternateSet=characterName==='루실라'&&build.sets?.[0]?.name==='뒤틀린 피안의 꿈';
  const initial=candidates.map((x,i)=>alternateSet&&x.id==='6000052'
    ?draw(x,'다른 화음 · 첫 칸','떠오르는 구름을 섞는 조합에서 사용할 수 있습니다. 뒤틀린 피안의 꿈 3세트 수에는 포함되지 않습니다.')
    :draw(x,i?'첫 칸 대안':'첫 칸 추천')).join('');
  const extra=four?wuwaEchoEntry(g,four[0]):null;
  const piece=extra?draw({...extra,id:four[0]},'4코스트 장착 후보 · 첫 칸 아님',four[1],'piece'):'';
  const flame=characterName==='갈브레나'&&featured.id==='6000120'?wuwaEchoEntry(g,'6000091'):null;
  const early=flame?draw({...flame,id:'6000091'},'초반 대안 · 솟구치는 용암','해당 화음으로 바꿀 때만 첫 칸 대안입니다. 코로사우루스의 에코 어빌리티 피해 보너스는 대체하지 못합니다.'):'';
  return '<div class="wuwa-main-echoes"><h3>주 에코 · 첫 번째 슬롯</h3><p class="wuwa-echo-help">첫 칸에 둔 에코의 어빌리티를 사용합니다. 주 에코가 꼭 4코스트일 필요는 없습니다.</p>'+initial+piece+early+'</div>';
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
    ww?rows(stats.required,x=>line(x.stat,x.condition))+line('실전 세팅',stats.practical)+'<h3>'+(c.name==='안나'?'출시 초기 스탯 참고':'종결 참고 범위')+'</h3><div class="book-numbers">'+rows(stats.endgame,x=>goal(x.stat,x.value))+'</div>'+line('파티와 장비 전제',stats.condition)+line('조정 방법',stats.diagnostic):
    '<h3>60레벨 참고 수치</h3><p>장비 발동 조건과 실전 참고 범위를 구분해 주세요. 범위의 양 끝은 필수 수치와 종결 수치를 뜻하지 않습니다.</p><div class="book-numbers">'+rows(stats,x=>goal(x.stat,x.target||'조건 확인',[x.level,x.condition,x.teamMode].filter(Boolean).join(' · ')))+'</div>';
  const version=gi?d.sourceBuildVersion:ww?src.buildVersion:null;
  const intro=card('먼저 올릴 스탯',badges([scale,d.buildName,d.status,zz?d.rank+'급':null])+
    (zz?line('육성 방향',d.nextUpgrade):'')+targets+
    '<div class="book-version">'+e(currentGame)+' '+e(d.release||meta.version||meta.patch)+' · '+e(d.checkedAt||"2026. 12. 15")+' 수록'+(version?' · 빌드 자료 '+e(version):'')+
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
      renderWuwaMainEchoes(b,g,c.name)+(b.flexSetGroups?.length?setExample(b,g):'')+line('화음 발동 조건',b.conditions)+rows(b.sets,x=>setItem(x))+
      (b.flexSetGroups?.length?'<h3>아래에서 2세트 효과 '+e(b.chooseTwoPieceSets)+'개 선택</h3>'+rows(b.flexSetGroups,group=>rows(group,x=>setItem(x,2))):''),!i));
    return rows(gear.sets,(x,i)=>{
      if(c.name==='이블린' && x.pieces===4 && !x.twoPiece?.length) x={...x,twoPiece:[{name:'딱따구리 일렉트로',id:31000,asset:'zzz/misc/drive-discs/31000-woodpecker-electro.webp',pieces:2,reason:'치명타 확률이 부족할 때 추천합니다.'}]};
      const body=x.components?.length?artifactDetail(x,g)+line('세팅 팁',x.reason):(x.twoPiece?.length?setExample(x,g):'')+setItem(x);
      const extra=x.twoPiece?.length?'<h3>함께 쓸 2세트 후보</h3>'+rows(x.twoPiece,v=>setItem(v,2)):'';
      return i?fold('대체 세팅 · '+mixLabel(x),body+extra):body+extra;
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
      return '<button type="button" class="guide-party-member" data-character="'+e(m.name)+'"'+portraitRarityAttr(unit)+ '>'+icon(unit,'rg-face')+memberCategory(unit)+'<strong>'+e(m.name)+'</strong><small>'+e(m.role||book.characters[m.name]?.role)+'</small></button>';
    });
    const alternatives=ww?rows(slots,slot=>line(slot[0].name,slot[0].why)+
      (slot.length>1?fold(slot[0].name+' 자리 대체 후보',groupedChoices(slot.slice(1),m=>line(m.name,m.why||m.role),m=>characters.find(x=>x.name===m.name))):'')):'';
    const boo=t.bangboo?equipment(t.bangboo,g.extra.find(v=>v[0]==='방부')[1],['방부'],''):'';
    return fold((i+1)+' · '+(t.label||t.name||'파티 예시'),badges([t.basis,t.type,t.status])+
      '<div class="book-team" style="--cols:'+slots.length+'">'+members+'</div>'+line('운용 방법',t.reason)+alternatives+boo+line('편성 조건',t.condition||t.conditions),i===0);
  }));
  const icons=(title,arr)=>arr?.length?'<h3>'+e(title)+'</h3><div class="preview-icons">'+rows(arr,x=>'<div>'+icon(x,'growth-skill-icon')+'<span>'+e(x.name)+'</span></div>')+'</div>':'';
  const skillOrder=trainingTable(c,d);
  const materials=(title,items)=>'<div class="rg-materials"><h3>'+e(title)+'</h3><table><tbody>'+rows(items,x=>'<tr><th scope="row">'+(x.image?guideImage(x.image,'','rg-mini')+' ':'')+e(x.name)+'</th><td>'+Number(x.count).toLocaleString('ko-KR')+'</td></tr>')+'</tbody></table></div>';
  const moves=zz?fold('스킬 유형별 기술명',rows(d.skillIcons,x=>line(x.typeKo,x.moves.map(m=>m.nameKo)))):'';
  const pd=d.patchDetails;
  const effectRows=(items, numbered)=>rows(items,(x,i)=>'<div class="rg-mini-row">'+(x.image?guideImage(x.image,'','rg-mini'):'')+line((numbered?(''+(i+1)+'돌 · '):'')+x.name,x.summary)+'</div>');
  const newGrowth=pd?fold('돌파 특성과 탐사 효과',effectRows(pd.passives,false))+fold('운명의 자리',effectRows(pd.constellations,true))+
    line('돌파 재료 지원',d.patchMaterialsNotice):'';
  const growth=card('스킬과 육성',skillOrder+line('투자 기준',d.skillPriorityDetail)+
    (zz?'<div class="preview-skills">'+rows(c.skills,x=>'<article class="growth-skill"><div class="growth-skill-heading">'+icon(x,'growth-skill-icon')+'<div><small>'+e(x.path)+'</small><strong>'+e(x.name)+'</strong></div></div></article>')+'</div>':skillDescriptions(c))+
    newGrowth+moves+icons(g.bonus,c.bonus)+icons('스킬 트리',c.tree)+
    (d.growth&&!pd?fold('육성 재료',pair(materials('90레벨 돌파',d.growth.ascensionTo90),materials('특성 1개 · 10레벨',d.growth.talentOneTo10))+line('집계 기준',d.growth.note)):'')+
    (c.art||c.card?fold('캐릭터 일러스트 보기',icon({image:c.card},'preview-artwork')+icon({image:c.art},'preview-artwork')):''));
  const patch=d.releaseGear?fold('7.3 신규 장비 더 보기',weapons([d.releaseGear[0]])+setItem(d.releaseGear[1])):'';
  return intro+loadout+teams+(pd?card('파티원 및 대체 후보',rows(pd.partners,x=>line(x[0],x[1]))):'')+growth+patch+'<footer class="build-sources">장비와 파티에 따라 목표 수치는 달라질 수 있습니다.<div>'+guideLinks([...kitSources(c,d),...d.sources,...d.teams.map(t=>t.source).filter(Boolean)])+'</div></footer>';
}

// Existing artifact files are keyed by Korean set name. Newer sets use their numeric game IDs.
function artifactPieces(set,pool){
  const extra=[15036,15037,15040,15042,15043,15044,15045,15046,15047].includes(+set.id);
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
function characterGuideOverview(c, guide){
  if(currentGame==='원신') return guideProse(guide.notes);
  if(currentGame==='명조') return guideProse(guide.scaling?.guide);
  return currentGame==='젠레스 존 제로'&&typeof gameHelp[currentGame][c.name]==='string'?gameHelp[currentGame][c.name]:'';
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
      format(body.slice(0,cut))+(more.length?'<details><summary>세부 효과 보기</summary>'+format(more)+'</details>':'')+(x.levels?levelTable(x.levels,false,'genshin'):'')+'</article>';
  }).join('')+'</div>';
}
function kitSources(c,d){
  const id=gameHelp[currentGame][c.name]?.source;
  if(!id)return [];
  if(currentGame==='원신')return [{label:'한국어 특성 자료 · genshin-db',url:'https://github.com/theBowja/genshin-db/blob/main/src/data/Korean/talents/'+id.replaceAll('-','')+'.json'},{label:'성유물 이미지 · Genshin Optimizer',url:'https://github.com/frzyc/genshin-optimizer/tree/main/libs/gi/assets/src/gen/artifacts'}];
  if(currentGame!=='명조')return [];
  if(id==='anna-4.0')return [{label:'한국어 출시판 스킬 자료',url:'https://wikidock.com/wuwa/ko/characters/1213'}];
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
    const main=gear.builds[0].mainEchoes[0];
    const echo=main?wuwaEchoEntry(g,main.id,main.name):null;
    const note=echo?' · 주 에코 '+echo.name+' ('+echo.cost+'코스트)':'';
    return gear.statLayouts.map(l=>optionBoard(l.mainStats.map(x=>({
      slot:x.cost+'코스트',image,glyph:'echo',badge:String(x.cost),value:x.option
    })),l.substatPriority,'에코 코스트 '+l.costLayout+' · '+set.name+note,echo?.image)).join('');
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
  })),priority,'성유물 · '+mixLabel(first));
}

// 이름이 없는 효과 조합은 서로 다른 세트로 예시를 구성합니다.
const pairOptions={
  'HP +20% 2세트':['견고한 천암','감로빛 꽃바다'],
  '공격력 +18% 2세트':['검투사의 피날레','추억의 시메나와'],
  '원마 +80 2세트':['도금된 꿈','대지를 유랑하는 악단'],
  '원충 +20% 2세트':['절연의 기치','달을 엮는 밤노래'],
  '치유 보너스 2세트':['사랑받는 소녀','바다에 물든 거대 조개'],
  '얼음 피해 보너스 2세트':['얼음바람 속에서 길잃은 용사'],
  '바람 피해 보너스 2세트':['청록색 그림자'],
  '번개 같은 분노 효과의 다른 세트':['검투사의 피날레'],
  '얼음바람 속에서 길잃은 용사 효과의 다른 세트':['검투사의 피날레'],
  '옛 왕실의 의식 효과의 다른 세트':['얼음바람 속에서 길잃은 용사'],
  '황금 극단 효과의 다른 세트':['풍요로운 꿈의 껍데기'],
  '숲의 기억 효과의 다른 세트':['검투사의 피날레']
};
const twoSetEffects={"그림자 속 산산조각 난 꿈":"공격력 +18%","절연의 기치":"원소 충전 효율 +20%","바람이 시작되는 날":"공격력 +18%","얼음바람 속에서 길잃은 용사":"얼음 원소 피해 보너스 +15%","하늘의 은총":"원소 충전 효율 +20%","숲의 기억":"풀 원소 피해 보너스 +15%","황금 극단":"원소전투 스킬로 주는 피해 +20%","교관":"원소 마스터리 +80pt","사랑받는 소녀":"치유 효과  +15%","검투사의 피날레":"공격력 +18%","풍요로운 꿈의 껍데기":"방어력 +30%","도금된 꿈":"원소 마스터리 +80pt","님프의 꿈":"물 원소 피해 보너스 +15%","핏빛 증표":"공격력 +18%","날아오르는 유성":"보호막 강화 효과 +35%","바다에 물든 거대 조개":"치유 보너스 +15%","옛 왕실의 의식":"원소폭발로 주는 피해 +20%","메아리숲의 야화":"공격력 +18%","견고한 천암":"HP +20%","추억의 시메나와":"공격력 +18%","청록색 그림자":"바람 원소 피해 보너스 +15%","잿더미성 용사의 두루마리":"밤혼 발산 시 원소 에너지 6pt 회복","번개 같은 분노":"번개 원소 피해 보너스 +15%","달을 엮는 밤노래":"원소 충전 효율 +20%","대지를 유랑하는 악단":"원소 마스터리 +80pt","감로빛 꽃바다":"HP +20%"};
function artifactPair(x){
  const used=new Set(x.components.filter(s=>s.id).map(s=>s.name));
  return x.components.map(part=>{
    const choices=pairOptions[part.name]||pairOptions[part.name.replace(' 효과의 다른 세트','')];
    const name=choices?.find(n=>!used.has(n))||part.name;
    used.add(name);
    return {name,id:name==='달을 엮는 밤노래'?15042:part.id,pieces:2,effect:twoSetEffects[name]};
  });
}
function mixLabel(x){
  return x.components?.length?artifactPair(x).map(s=>s.name+' 2').join(' + '):x.name;
}
function mixBoard(items,caption){
  const e=escapeHTML;
  return '<div class="mix-overview"><strong>'+e(caption)+'</strong><div class="mix-row">'+items.map(x=>
    '<div class="mix-unit">'+guideImage(x.image,x.name,'mix-image')+'<span class="mix-count">'+e(String(x.pieces))+'세트</span><strong>'+e(x.name)+'</strong>'+
    (x.effect?'<small>'+e(x.effect)+'</small>':'')+'</div>').join('<span class="mix-plus" aria-hidden="true">+</span>')+'</div></div>';
}
function setExample(set,game){
  const gi=!!set.components?.length;
  const extra=set.flexSetGroups;
  const items=gi?artifactPair(set):extra?[...set.sets,...extra.map(group=>group[0]).slice(0,set.chooseTwoPieceSets)]:[set,...set.twoPiece.slice(0,1)];
  const example=!gi||set.components.some(s=>!s.id);
  return mixBoard(items.map(x=>({...x,image:gi?artifactPieces(x,game.sets)[0]?.image:game.sets.find(s=>s.name===x.name)?.image,
    effect:x.effect||x.effectFocus?.join(' · ')})),items.map(x=>x.pieces).join(' + ')+(example?' 조합 예시':' 추천 조합'));
}
function artifactDetail(x,game){
  return setExample(x,game)+'<details class="rail-fold mix-parts"><summary>두 세트의 부위별 이미지</summary>'+
    artifactPair(x).map(s=>'<h4>'+escapeHTML(s.name)+'</h4><div class="book-parts">'+artifactPieces(s,game.sets).map(v=>
    '<div>'+guideImage(v.image,s.name+' '+v.path,'rg-icon')+'<small>'+escapeHTML(v.path)+'</small></div>').join('')+'</div>').join('')+'</details>';
}

// kLinQin/wuwa · static/icons/sonatas, 화음 이펙트 ID 기준
const additionalSonatas={"영광이 깃든 바람":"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","솟구치는 용암":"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","끊임없는 잔향":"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","오색찬란한 거품":"UklGRnoHAABXRUJQVlA4WAoAAAAQAAAASwAASwAAQUxQSI8CAAABBrnZNimSI5bymA2FchAzq5/LYjM4SmE9Mctnd2FCODDFdTDT1X/Vgl1/RDhwJMlpiug7MHuB+IRY0UN1fzia7lGCnI6G96s55j1++pMUdSD59FHl7QzJ6x8lDqBB4t3FJi5PqZbARdTJUzqIsDmIOnkZjA8cRIzp4cI2Ejt6lK1z9k7zVfzErDLq/RRPwZ7J/Z/eeN/gNtzWpmMSzz2Yh+jBe8wHuEPFeSFynAvHR8XzbPFEzM6VbQtMIqxiq6grMFFJBBhTt+SHm8D8KF3bwKorJNuGRGrQVtBLbc3SYEu9Pj1Wkqa28VmpFdft7RBSKBzUKa7nPhpJNLQtQMzPWjFphyRqbYdgvbXT9timEHYWHuZJ23PTXnkyWlHqwLa/HlNArV/C9r0TI4V4JdQQYIPGQ1CpHsFFycPG+j84DckyDVxvvIGVQzZ705hkHEK2mjR2/ITRTmNP9LYwbyqGutlvSCgpKtv1SI9Pi0DltRMUo44gez2gP6ZijlM8N/kME0N9W/7oHS5gYCB809jAf6AEtt6+phiSxdi3oGvKwCJctZ/nDQTZylBXzO4NBsBaWO4N+D2rcN5K/reilgoI84nhXqppByQO14VOfo+3CWUWJp9Mzx64A9hN9Zlo7kNtfVbLD1Dg8qxGJF4JrW08UJWyeEsZjhLp8cxtz8ueuf3eBWwT+i4QW4hCsus7SpybZeMcEHlHr/7S3l+wNiQr7LuDN8mg3yHoSzJcqHfz5fhmENFTSPh/y0COM1NEhMM3FutwbkvRSrB9+/H5JuXTb8Z0+1bmYe2E23CGqbap1y7QE3n1M+7dxQs85jx00vO/pKj9ieTzJ50TcxsGD4ej6d7+QexzOho+HJxYzUMAAFZQOCDEBAAA8BYAnQEqTABMAD7RVqNMqCSjIizZm7kAGglsAxgD8AM8AgQD8AJnQB3430nnF2jt0XjPRbtw/MB542m3bzm4MEYI8nuocHNKDNV8ej4VmrO7cXtg+TGBaCesPFvDkv8omwfHY+8v9Dbd157T1P9JTYfILFMXG2WqG9zSQQYXtgl2/DXYcEOqnRG4yjsBg0xLaLnRLzB9OjW4qSCSsLFVzHdGvvre65mDRqPz5exbqAn73gn5oEBI/sr4bQqKkyEAAP7yf/w//iGc1a069Nt+CmhbGfE2Ol7oFDqriGU4IY+BTuY2ZofX+HgPuluN6Dqrw3ZmzZ7et0q1RQ80NzZ7ysWrcEcvy58fA3LkMzFw2KcuDpqUaxVlL+bJT6+q253T//qTSJQjRr6Wqg8J9SeVttd5xhoipYPwgkc9kgnQ8dUfa5SOCjha//Cn+z/+IZ2UPsovol4uLQ8HkQdmicSiOgU4sht54x9MG/cOLFG14f52X0Ay+KSoekobxjHMpYUyj3TOYcXhNfjGi9QBK++JRYlzb5nKhM6hKLXDiJeTHjG/7ymWeIDzyJYqbnR3hkGUzF3e95XEHw10Cy90oD1FVpPzuxz+AMRWTO0zqquWCr/YQ7RlsN0MByRRMB+61SbihWz+gLy9+rQG7v0Skv+mgV5+kHd9rZ8USrROWOJKEO9L0VWn1rDUrgByNxHFFGIjiChKci6q0wmgGtIPRnC7d/mGDrc8/kWnQ33S4phgXf4P0xIqhYn851ugs6MkVFfopQVqVMh3ReRN/sX6yKv8qGJ/2EP9o0OkvP25i85nzwFQWqWz64DJNB9p+f6t3rIb//WUyKdwbzwIAvmfufV1d9Jdekn1onREWt9T2risaITWtcpGRgqUXxIr6xvRyWPLEj9NkifOPdKPP159fgt/hfRwwevpd1FmMKx74k9cd3HPCm+A4hVs2MYAb8kC/VWD+sgoDi3BM3MhuwglNtzpcXI+b53j+1PXCiOL9UBtuJJjCpJ66CcnQ246x5UAsNV8N1BivAwKgnLTiG+na0t6BhsxIQbxA73UmM6UizPhDQxYV4Px6/oD+kKP4/tIhss4Aw7H1Ym+lPvEuuruCzmcoyfQBZgjABbEdHgy3noY4VCYL0nSX6XcTF7XutqmhCfYoBwQLGpk5jH3qjaPDKop06P2Tuub+yG49zRew4gnwe8uMEMNpUc7FnioMW/98MN+a53r4bpQC8kkWf4KcXAaguiEJSUv8iFBTzBTF9boqJ1csfN3jk92u6/Uyihl/SMmmwqncyjFhb7JRmnpazDUf06qcksS7R/5GkkrQgjh6R26hWOdnHEXuvCTW2rrR9mgd7rx7oIE7voWMSNDnqhB8dvPk9kgW3RxvXD4Y1MELISGB/X11h88MaVbZT0alUBxi+JwhE4NUsy3DXGqOvMXvFXiDSefyj2XX/b/jg8L+nj9HSfiSRTmnw6FTVb/Zl/Y/+Tb67k3gaP10bTtaA3IsgnCpdaFoDlLOz3GM1eCkX1EauHIpU6fX3+M7r87t08KVKfX8hNStwu5snE9xjG/lw4a2/sRslGVMFJfyE7JGXEcIHJHntLc+P4BVQR+tmVAz3fd57w72DJzkdiv+7QmRPwHyAA=","하늘의 합주곡":"UklGRpwGAABXRUJQVlA4WAoAAAAQAAAASwAASwAAQUxQSHECAAABoCNtmyLJSSOXTrGSBu8w9kRZ7YsZBusoYtYtlvkAZIlbNWcQqyKUEe9v5J+Zf/61sXZETEB4Rt84+PDqev23yN/r9dUPDzaWs3FyZZ5nqZ7n+crpZW8xxvjWAxDjuy/GGKOncQI7kWn0NIpIH5Fp9DL8Ig5Efhk8XPoWshzATuS7i902HtMDqJInG532Z3oBFTLvdzmYXUDFfNDhXSlD1hMyEXnXbCVl+klJVkarVMJDZVqZ7KalpF2DS4+h5P3JxbZvWY5817SHhi802Wv5XsMb2vdVMY6iexOBTMYYayYNF9SJJlWjqJhRFhFaimPN1AGqRMFkqngLEBHEHhB7QETeLD0wgQbp9qCwgUIVNHRWZFM7MQAQb6faNWkGkEqwgLZrWvIHdaIkZegmZtAwZEcLyRuOsi9FBRRAXGpQki+zW0+LW9mZQoEa3OhnFtUupOkf5Sn4dyZPzex/J4CL3/3Q6e/stzrscoAK9IqzJljcDYWsex01KLeyT5eBwZfZUcoEqABs+qajbLBYZBqy4A6MgnpNER+oNte0EzdkYgjZqbbhA1VMtU0tPFCkD7nYojwIxTfd5GZvluKkLHqKFaMHilZjTdRYAlqsGjX8oY01IYTvMxFogZK19n1o3NOkSXqh7bWEb7X2Tmjfhubz03Km821hNyUThyntBsvVUlbBdlXCA6VVsH63RD9K7wb7g3nO/M7zQei5XwF2ULEf+m48qQBMoOLJRuh98bsqoMd3F4PD4Zes/y9DcDp6GIPbGMepzzTG6CnGVx/a3Xs5Rk/65um1lFJdSuna6eWw2OHow6vr9Swyr9dXPzwawjM6AFZQOCAEBAAA0BUAnQEqTABMAD7RWqVNqCSjIi9RWxEAGglqAMIGINpcDlcu3jeG9Hm3d56HTh96Q/2+C+f1rtrrsd8+VUEH5CKqUah5M815Y7+AxZORm8vrtayGAqPn4tTA3KiwDtw2bgDqiM0R8z2OlV5yP6LEeqVrNCqM0rvjou6EqQsQcVU+8m7F3YbnlyeA9uCSRpxVpp/FTCcW5Q+9oOWoZYXMzx3R4abeh7JVbLPNg/Pnr1mzfEXOAA+AAP7bri/gdhMeccP/WesLRA6FEQnTh881MfVywA52zAMoxGGM/qcOHEpaP/0oCteqrh5WDx9SACeGDUUexbo4WBqnbyr4sw7S/8kokaXHWkId8MM8rQXX1rb9JU8vH86PA1OMx/IukSyvRfjL3FKpE4IQ2S3tc5X2coxFNU4M0zYdIX+Q///18L/9gA//9fEJFyQON+2ymbOjOzwAFhML1zWsxwm0XB+F0H6vVsqSCBiza7g64WEehrQteE0IWf3gF3oV+03QEudANl9LypaNP39HuPx1BCUcQqzXoTcxznmom/WeF97QD6ij1sxG7Dy+VK4GAZDZG9bME30EJaKDtT0Ca9GarB5uc4CeURkf/m6avx509zBW7G8zptAK28oZg/57KzTxCGVs3Old3yTMR8jJW/b1o2y4/OccOBuj4dywnyMnP9y2DWN4baHIrImIEv+zYj/iUGYvzP1qlt15bU1F2OalV9DSOAC1E6Nyf2g4kDfr1QhAjaYIuNS2gPoJFypSFVlTMOUKqFjCRbNXzDrat8mNMLbxC66GypjC3Ca2RO+dq+vU+LE2yy1Itx5vccAoHA8EBa3/e3tEdGtqLSCA/tA9TWOhz7KMxGPJeVH2idGz4S8dCT9MvLxjc2ZWSc13w8tBPyUMBzS1fTYPt5DtHy2ox/vqV7mgBT8AoODkKLM6XwFhp71S5LRT5/WbNfiacW3ZWPEER3nJaQAm1nexnnHYrG5Kv/jL+Sk1DIpAN1K31bSzrjgc/+UjObbDda59+rRXa7ITqkQ73iCrnM3t1oSkeywhUc5B5hdFOskHgi9Yw9oCoDtdUmu9YRw++uDpCssSYqkzYL4xf+VNcecHgFRb6G3t9r6JPpxXpnth8AJv/4xKVbpAzZMnfyX9rPwUKaoE9s6jRlGICiEakRz6KYHfuWkBWccTxl3M7FNuCKMkSgr1jZ6Pz812bML9G4jrQ+/OlNCprX3LW7hQv3sxu/bKdrQgBUjb6oMAmFSshhO7lvGJZfkj2x2YCKIPkxXuk4bocQ44ZVi6jRYvZRHWSGqrUdN+KzfiLU5GyoxAPqZwQTwar9nncoroiGJmfDCv8WSVe2+wGFWxpHsvSlH7QM4k/5PDZ+58YAA=","울려퍼지는 뇌음":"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","빛을 쫓는 별의 고리":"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","빛을 삼키는 해":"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","영원의 광채":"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"};
for(const [name,data] of Object.entries(additionalSonatas))previewGames["명조"].sets.push({name,image:"data:image/webp;base64,"+data});
