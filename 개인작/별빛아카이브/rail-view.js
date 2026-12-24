// Translate the guide's shorthand without changing its thresholds or equal priorities.
function railOption(text) {
  return text.replace(/best until 8k then equal/i,'8,000까지 우선, 이후 동순위').replace(/until 100% in combat/i,'(전투 중 100%까지)').replace(/to 200 or more/i,'(200 이상)').replace(/Healing Boost/gi,'치유량 보너스')
    .replace(/crit dmg/gi,'치명타 피해').replace(/\bcrit( rate)?\b/gi,'치명타 확률')
    .replace(/EFF RES/gi,'효과 저항').replace(/EHR/g,'효과 명중').replace(/BREAK( EFFECT)?%/g,'격파 특수효과%')
    .replace(/Defensive Stats/g,'생존 옵션').replace(/효과 명중 to 120%/g,'효과 명중 (120%까지)')
    .replace(/until 30% \(if running Broken Keel\)/i,'(부러진 용골 사용 시 30%까지)')
    .replace(/until desired breakpoint and only if playing Fast Tribbie/i,'고속 트리비 세팅에서만 목표치까지')
    .replace(/breakpoint if you play 134\+ Acheron; with Sparkle, fully ignore 속도/i,'고속 아케론은 134 이상, 스파클과 편성 시 생략')
    .replace(/until breakpoint to make -1 속도 setup work/i,'딜러보다 속도 1 낮게')
    .replace(/until breakpoint OR as much as possible/i,'목표치까지 또는 최대한 높게')
    .replace(/until breakpoint OR if you got nothing else to stack/i,'목표치까지 또는 다른 옵션이 충분할 때')
    .replace(/breakpoint if desired/i,'필요한 경우 목표치까지')
    .replace(/(until (the )?)?(desired )?(breakpoint|속도 build|speed build)/gi,'목표치까지')
    .replace(/until 100% (with buffs|buffed)/i,'버프 포함 100%까지')
    .replace(/until 64% OR skip if no Freeze build/i,'빙결 세팅에서만 64%까지')
    .replace(/until 220% or 250% For Iron Cavalry/i,'220%까지, 철기군은 250%까지')
    .replace(/(until )?30% (if (using )?|with )(Broken )?Keel/i,'부러진 용골 사용 시 30%까지')
    .replace(/until (cap|recommended)/gi,(_,x)=>x.toLowerCase()==='cap'?'상한까지':'권장치까지')
    .replace(/until soft cap/i,'효율이 낮아지기 전까지').replace(/after soft cap/i,'효율이 낮아진 이후')
    .replace(/(until|up to) ([\d%/-]+)/gi,'$2까지').replace(/less than 95/i,'95 미만')
    .replace(/aim for 4k/i,'4,000 목표')
    .replace(/after team buffs/i,'파티 버프 적용 후').replace(/as much as possible/i,'최대한 높게')
    .replace(/if break build/i,'격파 세팅 시').replace(/only if needed for your team/i,'파티에 필요한 경우')
    .replace(/if (desired|needed)/gi,'필요한 경우').replace(/\s+%/g,'%').replace(/>=/g,'≥');
}

function railMaterialIcon(name) {
  const id=Object.hasOwn(railMaterialIconIds,name)?railMaterialIconIds[name]:null;
  return id?guideImage('./별빛아카이브_스타레일/images/materials/'+id+'.webp','','rg-material-icon'):'';
}
function railMaterialTable(title,items) {
  const e=escapeHTML;
  return '<div class="rg-materials"><h3>'+e(title)+'</h3>'+(items?.length?
    '<table><thead><tr><th scope="col">재료</th><th scope="col">필요 수량</th></tr></thead><tbody>'+
    items.map(x=>'<tr><th scope="row"><div class="rg-material-label">'+railMaterialIcon(x.name)+
      '<span>'+e(x.name)+'</span></div></th><td>'+e(Number(x.count).toLocaleString('ko-KR'))+'</td></tr>').join('')+
    '</tbody></table>':'출시 전 미확정')+'</div>';
}
function railMaterialTotals(g) {
  return '<div class="build-pair">'+railMaterialTable('돌파 재료 합계',g.ascensionTotals)+
    railMaterialTable('행적 재료 합계',g.traceTotals)+'</div>';
}

function railMaterialDetails(g) {
  const details=(title,body)=>'<details class="rail-fold"><summary>'+escapeHTML(title)+'</summary>'+body+'</details>';
  const stages=(g.ascensionStages||[]).map(x=>railMaterialTable(x.stage+'단계 · Lv. '+x.levelBefore+' → '+x.levelAfter,x.materials)).join('');
  const locations=(g.farmingFirst||[]).map(x=>'<div class="rg-farming-row">'+railMaterialIcon(x.name)+
    buildLine(x.name,railText(x.where.join(' · ')))+'</div>').join('');
  return railMaterialTotals(g)+buildLine('집계 기준',railText(g.scope))+
    (stages?details('단계별 돌파 재료','<div class="build-pair">'+stages+'</div>'):buildLine('단계별 돌파 재료','출시 전 미확정'))+
    ((g.traceStages||[]).length?details('스킬별 레벨업 재료',g.traceStages.map(group=>details(group.label,group.rows.map(row=>railMaterialTable(row.label,row.materials)).join(''))).join('')):'')+
    ((g.traceNodes||[]).length?details('추가 능력 및 스탯 행적 개방 재료','<div class="build-pair">'+g.traceNodes.map(row=>railMaterialTable(row.label,row.materials)).join('')+'</div>'):'')+
    (locations?details('먼저 모을 재료와 획득처',locations):'');
}

function railGuide(d, b) {
  const e=escapeHTML, line=(title,v)=>buildLine(title,railText(v));
  const img=(src,cls='rg-icon')=>guideImage(src,'',cls);
  const tag=(v,style='')=>v?'<span class="rg-tag '+style+'">'+e(v)+'</span>':'';
  const card=(title,body)=>'<section class="detail-info-card build-card rail-section"><h2>'+e(title)+'</h2>'+body+'</section>';
  const fold=(title,body,open=false)=>'<details class="rail-fold"'+(open?' open':'')+'><summary>'+e(title)+'</summary>'+body+'</details>';
  const pair=(a,c)=>'<div class="build-pair">'+a+c+'</div>';
  const st=d.statTargets;
  const slots=st.mainStats.map(x=>({...x,value:railOption(x.value)}));
  const choices=railOption(railText(st.subStats)).split(/\] or \[/i);
  const stats=card('부위별 추천 주옵션',choices.map((set,i)=>optionBoard(i?[]:slots,set.replace(/^\[|\]$/g,''),i?'또는':'')).join(''));
  const cones=renderGuideCones(d.lightCones);
  const sets=(items,planar)=>items.map(x=>{
    const sample=x.name==='공격력·속도 2+2';
    const names=sample?['들이삭과 동행하는 거너','가상공간을 누비는 메신저']:x.name.split(' + ');
    const parts=planar?['차원구체','연결매듭']:['머리','팔','몸통','다리'];
    const mix=names.length>1?mixBoard(names.map(name=>({name,pieces:2,image:relicIndex.get(gearKey(name+' 세트'))})),sample?'2 + 2 조합 예시':'2 + 2 추천 조합'):'';
    const figures=names.map(name=>{
      const icon=relicIndex.get(gearKey(name+' 세트'))||x.image;
      const pieces=parts.map(slot=>{
        const url=relicIndex.get(gearKey(name+' '+slot));
        return url?'<div>'+img(url)+'<small>'+e(slot)+'</small></div>':'';
      }).join('');
      return '<div class="rg-set">'+img(icon)+'<strong>'+e(name)+'</strong>'+(names.length>1?tag('2세트'):'')+'</div>'+
        (pieces?'<div class="rg-pieces">'+pieces+'</div>':'');
    }).join('');
    return '<article class="rg-relic">'+mix+(mix?fold('두 세트의 부위별 이미지',figures):figures)+'<p>'+e(railText(x.description))+'</p></article>';
  }).join('');
  const equipment=pair(card('추천 광추',cones),card('추천 유물 및 장신구','<h3>터널 유물</h3>'+sets(d.relics,false)+
    '<h3>차원 장신구</h3>'+sets(d.planars,true)+line('세팅 팁',b.note)));
  const teams=card('추천 파티 조합',d.teams.map((t,i)=>{
    const body='<div class="rg-party">'+t.members.map(m=>'<div'+portraitRarityAttr(m,'스타레일')+'>'+img(m.image || characters.find(c=>c.name===m.name)?.image,'rg-face')+memberCategory(characters.find(c=>c.name===m.name))+'<strong>'+e(m.name)+'</strong><small>'+e(m.role)+'</small></div>').join('')+
      '</div>'+pair(line('조합 특징',t.description),line('운용 순서',t.rotation))+
      '<dl class="rg-roles">'+t.members.map(m=>'<div><dt>'+e(m.name)+'</dt><dd>'+e(railText(m.description))+'</dd></div>').join('')+'</dl>'+line('편성 조건',t.condition);
    return d.teams.length===1?body:fold(t.name||'조합 '+(i+1),body,!i);
  }).join('')+line('편성 팁',b.partners));
  const skills=list=>list.map(x=>'<article class="rg-item">'+img(x.icon,'rg-skill')+'<div><div class="rg-tags">'+
    tag(x.type||x.unlock||x.label,'primary')+tag(x.mode)+tag(x.level?'Lv. '+x.level:'')+'</div><strong>'+e(x.name)+'</strong>'+
    (x.description?'<p>'+e(railText(x.description))+'</p>':'')+'</div></article>').join('');
  const combat=card('스킬',skills(d.skills))+card('추가 능력',skills(d.bonusAbilities)+
    (d.more.length?fold('기타 스킬 및 행적 이미지',skills(d.more)):''));
  const g=d.growth;
  const growth=card('육성 정보',trainingTable(d)+line('육성 기준',g.priority)+line('추가 능력 개방',g.traceOrder)+line('투자 순서',g.howToInvest)+railMaterialDetails(g));
  return stats+equipment+teams+growth+combat+(d.eidolons?.length?card('성혼 효과',skills(d.eidolons)):'');
}

function detailedTargets(d,b) {
  const s=d.statTargets;
  const highlight=v=>escapeHTML(railText(v)||'').replace(/[\d][\d,.~–-]*\d%?\+?|[0-9]%?\+?/g,'<b>$&</b>');
  return '<section class="detail-info-card build-card rail-section"><h2>스탯 목표</h2><div class="rg-goals">'+
    '<div><strong>실전 시작 기준</strong><p>'+highlight(s.playable)+'</p></div><div><strong>종결 목표 예시</strong><p>'+highlight(s.endgameTarget)+'</p></div></div>'+
    buildLine((s.setConditionFor||b.planar)+' 발동 조건',railText(s.setCondition))+buildLine('캐릭터 효과',railText(s.abilityCondition))+
    buildLine('세팅 전제',railText(s.conditions))+buildLine('다음 투자 순서',railText(s.nextUpgrade))+'</section>';
}

// Share Silver Wolf's image, rarity and title layout across all Rail guides.
function renderGuideCones(cones) {
  return '<div class="guide-cones">'+cones.map((x,index)=>{
    const free=['헤르타 상점','망각의 정원 상점','이벤트'].includes(x.acquisition);
    const label=x.signature?'전용 광추':index?'대체 광추':'우선 추천';
    const source=x.acquisition?(free?'무과금 · ':'')+x.acquisition:'';
    const title=x.rarity?'<span class="guide-rarity" data-stars="'+Number(x.rarity)+'">★ '+Number(x.rarity)+'</span>':'';
    const meta=[label,source].filter(Boolean).map(t=>'<small>'+escapeHTML(t)+'</small>').join('');
    return '<article class="guide-cone">'+guideImage(x.image||coneIndex.get(gearKey(x.name)),x.name)+
      '<div><div class="guide-cone-meta">'+title+'<strong>'+escapeHTML(x.name)+'</strong>'+meta+
      '</div><p>'+escapeHTML(railText(x.description))+'</p></div></article>';
  }).join('')+'</div>';
}
