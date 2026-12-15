// Detailed Star Rail guide. Keep the original Silver Wolf layout available.
function railGuide(d, b) {
  const e = escapeHTML;
  const line = buildLine;
  const card = (title, body) => '<section class="detail-info-card build-card rail-section"><h2>'+e(title)+'</h2>'+body+'</section>';
  const fold = (title, body, open=false) => '<details class="rail-fold"'+(open?' open':'')+'><summary>'+e(title)+'</summary>'+body+'</details>';
  const pair = (a,b) => '<div class="build-pair">'+a+b+'</div>';
  const row = (img,title,desc,tag) => '<div class="build-gear">'+guideImage(img,'','build-icon')+
    '<div>'+(tag?'<small>'+e(tag)+'</small>':'')+line(title,desc||' ')+'</div></div>';
  const st = d.statTargets;
  const slots = '<div class="build-slots">'+st.mainStats.map(x=>row(x.image,x.slot,x.value)).join('')+'</div>';
  const stats = card('부위별 추천 주옵션',slots+line('부옵션 우선순위',st.subStats));
  const equipment = pair(card('추천 광추',d.lightCones.map((x,i)=>row(x.image,x.name,x.description,
    [x.signature?'전용 광추':i?'대체 광추':'추천 광추',x.rarity?'★'+x.rarity:'',x.acquisition].filter(Boolean).join(' · '))).join('')),
    card('추천 유물 및 장신구',[...d.relics.map(x=>row(x.image,x.name,x.description,'터널 유물')),
      ...d.planars.map(x=>row(x.image,x.name,x.description,'차원 장신구'))].join('')+line('세팅 팁',b.note)));
  const teams = card('추천 파티 조합',d.teams.map((t,i)=>fold(t.name||t.members.map(m=>m.name).join(' · '),
    line('조합 특징',t.description)+line('운용 순서',t.rotation)+line('편성 조건',t.condition)+
    '<div class="rail-members">'+t.members.map(m=>row(m.image,m.name,m.description,m.role)).join('')+'</div>',!i)).join('')+line('편성 팁',b.partners));
  const skills = list=>list.map(x=>row(x.icon,x.name,x.description,[x.type||x.unlock||x.label,x.mode,x.level?'Lv. '+x.level:''].filter(Boolean).join(' · '))).join('');
  const combat = card('스킬',skills(d.skills))+card('추가 능력',skills(d.bonusAbilities)+
    (d.more.length?fold('기타 스킬 및 행적 이미지',skills(d.more)):''));
  const g=d.growth;
  const mats = items => (items||[]).map(x=>x.name+' × '+Number(x.count).toLocaleString('ko-KR')).join('  ·  ');
  const growth = card('육성 정보',line('행적 우선순위',g.priority)+line('추가 능력 개방',g.traceOrder)+line('투자 순서',g.howToInvest)+
    pair(line('돌파 재료 합계',mats(g.ascensionTotals)||'출시 전 미확정'),line('행적 재료 합계',mats(g.traceTotals)||'출시 전 미확정'))+
    line('집계 기준',g.scope)+(g.ascensionStages?.length?fold('단계별 돌파 재료',g.ascensionStages.map(x=>line(x.stage+'단계 · Lv. '+x.levelBefore+' → '+x.levelAfter,mats(x.materials))).join('')):line('단계별 돌파 재료','출시 전 미확정'))+
    fold('먼저 모을 재료와 획득처',g.farmingFirst.map(x=>line(x.name,x.where.join(' · '))).join('')));
  return stats+equipment+teams+growth+combat;
}

function detailedTargets(d,b) {
  const s=d.statTargets;
  return buildTargets({...b, playable:s.playable, endgameTarget:s.endgameTarget,
    planar:s.setConditionFor||b.planar, gearActivation:s.setCondition,
    kitActivation:s.abilityCondition, assumptions:s.conditions, nextUpgrade:s.nextUpgrade});
}
