// Text and evidence audited on 2026-12-28. Ranking snapshots are dated separately.
const archiveGuideReview = {
  '스타레일': {
    check: '한 턴 차이로 필살기가 늦는다면 먼저 에너지 회복과 아군의 행동 순서를 확인하세요. 공략에 표시된 수치가 유물·행적 발동 조건인지, 전투 중 버프를 포함한 참고치인지 구분하면 유물을 잘못 갈아끼우는 일을 줄일 수 있습니다.',
    compare: '혼돈의 기억은 클리어 라운드, 허구 이야기는 다수전 점수, 종말의 환영은 보스·격파 대응을 따로 봅니다. 이상 중재전 기록은 일반 종합 티어와 섞지 않습니다.',
    example: '달리아는 반디처럼 격파가 주력인 파티에서 강합니다. 계속 적이 새로 나오는 허구 이야기에선 약점과 디버프 유지 조건이 달라, 격파 종말전의 강점을 모든 모드에 그대로 적용하지 않습니다. 12월 28일 갱신된 4.8 종말의 환영에서는 적이 받는 일반 공격 피해 25%, 환락 피해 15% 증가 효과가 있으므로 이 환경의 기록을 다른 시즌 순위로 일반화하지 않습니다.',
    links:[{label:'편집·실전 표본 | Prydwen 달리아 운용 및 모드별 기록',url:'https://www.prydwen.gg/star-rail/characters/the-dahlia'},{label:'공식 | 4.8 종말의 환영 시즌 효과',url:'https://www.hoyolab.com/article/47911800'}]
  },
  '원신': {
    check: '입자를 적게 주는 보스에서 같은 교대 순서를 두 번 반복해 원소폭발이 제때 돌아오는지 보세요. 밀린다면 치명타보다 원소 충전 효율이나 입자를 주는 파티원이 먼저입니다. 성유물 효과나 파티 버프로 올라가는 치확은 전투 중 수치에 합쳐 보세요.',
    compare: '나선 비경 12층이 주 기준입니다. 상·하반 적과 기믹은 달라 따로 읽고, 지맥 제압전 기록은 보조 자료로만 봅니다.',
    example: '7.3 나선 비경 12층 1회차 자료(12월 28일 확인)는 상반 56,734팀과 하반 62,938팀, 합계 119,672팀입니다. 아나스타샤 22,875회(19.11%), 다니카 11,920회(9.96%) 등장했습니다. 전체 관측 팀 대비 등장률이며 보유율이나 보유자 사용률과는 다릅니다. 두 캐릭터의 0티어는 이 통계로 계산한 순위가 아닌 별빛 아카이브 편집 등급입니다.',
    links:[{label:'실전 표본 | AstraVoy 7.3 나선 12층 (12월 28일 확인)',url:'https://astravoy.net/ko/genshin/endgame-meta?mode=spiral-abyss&view=rankings'},{label:'공식 | 7.3 업데이트',url:'https://genshin.hoyoverse.com/ko/news/detail/168359'}]
  },
  '명조': {
    check: '첫 번째 칸은 직접 쓸 주 에코의 스킬, 나머지 칸은 화음 이펙트와 주옵을 보고 고르세요. 해방이 매번 늦으면 공명 효율을, 반주 전에 교대가 꼬이면 협주 에너지를 확인하세요. 두 에너지는 역할이 다릅니다.',
    compare: '역경의 탑을 중심으로 보고, 매트릭스와 바닷속 폐허의 강점은 따로 적습니다. 전용 무기나 특정 화음·교대 타이밍을 전제로 한 성적은 명함 비전무 결과와 그대로 비교하지 않습니다.',
    example: '가게더는 공개된 전투 기록입니다. 집계 대상 밖 유저의 채용률까지 추정할 수는 없습니다. 무기와 공명 체인 조건이 다른 외부 티어표는 등급을 평균 내지 않고 모드별 강점을 비교하는 데 씁니다.',
    links:[{label:'실전 표본 | 가게더 공개 전투 기록',url:'https://gagether.wiki/ko/games/wuwa/combat?view=stats'},{label:'공식 | 4.0 점검 공지 (일본어·한국과 같은 표준시)',url:'https://wutheringwaves.kurogames.com/jp/main/news/detail/5928'}]
  },
  '젠레스 존 제로': {
    check: '이상 파티에서 상태 이상이 너무 늦게 걸리면 이상 장악력과 공격 순서를, 발동은 빠른데 피해가 낮으면 이상 마스터리 등 피해에 관여하는 옵션을 보세요. 일반 공격력·치명타를 올리기 전 공략에서 해당 에이전트의 주 계수를 먼저 확인하세요.',
    compare: '시유 방어전 격변은 클리어 시간, 위험한 강습전 일반 시련은 해당 보스 점수로 비교합니다. 두 수치를 한 점수로 환산하지 않습니다.',
    example: '시네마·잠재력·특정 파트너가 필요한 경우는 조건을 따로 읽으세요. 보유자 수나 같은 난도의 표본 수를 확인할 수 없다면 낮은 사용률로 판단하지 않습니다.',
    links:[{label:'공식 | 3.4 콘텐츠와 기간',url:'https://zenless.hoyoverse.com/en-us/news/167559'},{label:'편집 | Prydwen 시유·강습 기준',url:'https://www.prydwen.gg/zenless/tier-list'}]
  },
  '실버 팰리스': {
    check: '주력 캐릭터의 스탯을 올리기 전에 제압으로 적을 무력화하고 지원 효과를 건 뒤 주력기를 넣어 보세요. 무력화 전에 주력기를 소모하거나 버프가 먼저 끝나면 장비를 바꾸기보다 교대 순서를 점검하는 편이 좋습니다.',
    compare:'획득처와 재료는 한국 서버 1.0 기준입니다. 동기·장비 세트·깨달음은 서로 다른 장비이며, 파밍 경로도 별도로 확인하세요. 12월 24일 패치에서 구시아 천성 2와 코델리아·덜커덩 팀장의 그로기 발동, 퍼소·렉스·알프·신시아 2세 등 스킬 오류가 수정됐습니다. 패치 전 영상과 실제 효과가 다를 수 있으니 주의하세요.',
    example:'상시 5성 선택권을 쓰기 전에 14일 추론 보상을 확인하세요. 신시아 2세와 한낮의 꿈을 출석으로 받을 계획이라면 같은 항목을 선택하기 전에 중복이 필요한지 먼저 확인하세요.',
    links:[{label:'공식 | 상시 5성 캐릭터·동기 선택 안내',url:'https://silverpalace.elementagames.com/ko-kr/newsDetail?id=378'},{label:'공략 | 실버니아 힐베르트 호텔 보상',url:'https://silvernia.dev/guides/hilbert-hotel/'},{label:'공식 | 12월 24일 캐릭터 스킬 오류 수정',url:'https://silverpalace.elementagames.com/ko-kr/newsDetail?id=390'}]
  },
  '쁘띠플래닛': {
    check:'요리는 조리 도구와 재료의 수량·등급부터 확인하세요. 상위 요리 카드는 별도 조합법이 아니라 기본 요리를 만들 때 확률로 나오는 경우가 있습니다. 생물은 장소를 먼저 맞춘 다음 시간·계절·날씨를 함께 확인하세요.',
    compare:'재료 이름을 띄어쓰기로 여러 개 검색할 수 있습니다. 재료 분류로 찾은 조합은 카드에 따로 표시되므로, 원하는 요리인지 확인한 뒤 만드세요.',
    example:'높은 등급이 위에 보인다는 건 그 항목을 얻기 쉽다는 뜻이 아닙니다. 요리 등급과 확률은 별개이고, 확률표는 요리 레벨과 조리 횟수 조건을 맞춰 읽어야 합니다.',
    links:[{label:'공식 | 쁘띠플래닛 시작 안내',url:'https://www.hoyolab.com/article/47616708'},{label:'도감 | Gameta 조리법 및 재료',url:'https://gameta.gg/petit-planet/ko/recipes/'}]
  }
};
const archiveSourceTypes = [
  ['공식 공지·인게임','출시 일정, 스킬 효과와 획득 조건을 확인합니다. 공지가 캐릭터 순위를 매긴 것은 아닙니다.'],
  ['실전 기록','해당 시즌·난도에 공개된 기록입니다. 등장률은 표본의 전체 팀이 분모이고, 보유자 사용률은 보유자가 분모입니다. 공개 보유자 수가 없으면 둘을 바꿔 쓰지 않습니다.'],
  ['계산·체험','같은 파티, 돌파, 장비, 전투 조건끼리 비교할 때 참고합니다. 출시 전 테스트는 정식 서버의 결과가 아닙니다.'],
  ['편집 판단','역할별로 추천하되 같은 티어 안에 순위를 매기지 않습니다. 성능을 비교할 근거가 부족할 때는 예상이나 검증 대기로 구분합니다.']
];
function archiveReviewCard(game, subject, mode='detail'){
  const info=archiveGuideReview[game], e=escapeHTML;
  if(!info)return '';
  const rankNote=subject&&typeof rankings!=='undefined'?rankings[game]?.conditions?.[subject]:'';
  const rank=mode==='rank';
  const detail=mode==='detail';
  const heading=rank?'티어표를 읽는 법':detail?'내 세팅에서 먼저 확인할 것':'도감과 공략을 읽는 법';
  const provenance=rank?'<dl class="archive-evidence-legend">'+archiveSourceTypes.map(([k,v])=>'<div><dt>'+e(k)+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl>':'';
  return '<details class="archive-review"'+(rank?' id="rating-evidence"':'')+'><summary>'+e(heading)+'</summary><div class="archive-review-body">'+
    (rank?'':'<p>'+e(info.check)+'</p>')+
    (rankNote?'<p><strong>이 캐릭터의 티어 적용 조건:</strong> '+e(rankNote)+'</p>':'')+
    (!detail?'<p>'+e(info.compare)+'</p><p>'+e(info.example)+'</p>':'')+
    (rank?'<p><small>평가 방식과 참고 자료를 2026. 12. 28에 확인했습니다. 티어의 적용 패치·기준일은 전체 티어표에서 확인할 수 있습니다.</small></p>':'')+
    provenance+(!detail?'<div class="archive-review-links">'+guideLinks(info.links)+'</div>':'')+'</div></details>';
}
