// 2026-12-16 한국 서버 정식 출시. 7.2 공략 원본은 유지합니다.
(() => {
  const game=previewGames['원신'];
  const img=id=>'./images/gi73/'+id+'.png';
  const ids=["mora","crown_of_insight","blazing_lionfang","shivada_jade_sliver","fairy_wormwood","chimeric_core","shivada_jade_fragment","shattered_stability_anchor","symbiotic_chimeric_nucleus","shivada_jade_chunk","prime_chimeric_nexus","shivada_jade_gemstone","teachings_of_charity","guide_to_charity","philosophies_of_charity","effulgent_illusions_crown","vajrada_amethyst_sliver","flockingweed","ethereal_glimmershard","vajrada_amethyst_fragment","damaged_flint","ethereal_crystal","vajrada_amethyst_chunk","ethereal_crystalscale_stone","vajrada_amethyst_gemstone","teachings_of_glory","guide_to_glory","philosophies_of_glory","twisted_withered_branch"];
  const materials=['모라','지식의 왕관','라이언의 열정','서늘한 빙옥 가루','요정쑥','키메라의 기초 코어','서늘한 빙옥 조각','부서진 닻','키메라의 이중 코어','서늘한 빙옥 덩이','키메라의 다중 코어','서늘한 빙옥','「자애」의 가르침','「자애」의 인도','「자애」의 철학','빛나는 환상의 왕관','승리의 자수정 가루','복슬풀','환상의 요정 가루','승리의 자수정 조각','부서진 부싯돌','환상의 요정 조각','승리의 자수정 덩이','환상의 요정 결정','승리의 자수정','「영광」의 가르침','「영광」의 인도','「영광」의 철학','뒤틀린 가지'];
  function growth(start) {
    const rows=(indexes,counts)=>indexes.map((n,i)=>{
      const k=n<0?-n-1:start+n;
      return {name:materials[k],image:img(ids[k]),count:counts[i]};
    });
    return {
      ascensionTo90:rows([0,3,6,8,1,4,2,5,7,-1],[1,9,9,6,168,46,18,30,36,420000]),
      talentOneTo10:rows([9,10,11,2,5,7,12,-2,-1],[3,21,38,6,22,31,6,1,1652500]),
      note:'돌파 비용에는 캐릭터 경험치와 레벨업 모라가 포함되지 않습니다.'
    };
  }
  const sourceA='https://gamewith.net/genshin-impact/article/show/25145';
  const sourceD='https://gamewith.net/genshin-impact/article/show/76473';
  const team={label:'별 초전도 · 아나스타샤 출전',members:['아나스타샤','다니카','야에 미코','오데트'],
    reason:'오데트로 지원 효과를 준비하고 야에 미코의 살생앵을 설치한 뒤, 다니카로 번개 닻을 소환합니다. 아나스타샤의 원소전투 스킬을 길게 눌러 공격하세요. 청결이 가득 차면 다니카로 교체해 보호막을 얻고 원소폭발을 사용합니다.',
    condition:'야에 미코는 1돌파를 기준으로 한 예시입니다. 해당 자리에는 미탸도 고려하실 수 있습니다.'};
  const atk='공격력%',er='원소 충전 효율';
  const stats=(sand,crown)=>({'시간의 모래':sand,'공간의 성배':atk,'이성의 왕관':crown});
  const entries=[
    {
      name:'아나스타샤',rarity:5,slug:'anastasya',id:10000149,element:'얼음',path:'활',roles:[mainRole,subRole],role:'메인 딜러 · 서브 딜러',buildName:'별 초전도 · 출전형',growth:growth(3),
      notes:'얼음과 번개를 조합해 별 초전도를, 얼음과 바람을 조합해 별 확산을 활용할 수 있습니다. 출전해서 공격할 때는 스킬을 길게 누르고, 다른 딜러를 지원할 때는 짧게 누르세요.',
      statTargets:{minimum:'공격력과 치명타 옵션을 먼저 챙겨 주세요.',comfortable:'오데트와 함께 출전해 입자를 직접 받는다면 원소 충전 효율 100~120%를 출발점으로 삼으세요.',endgame:'창세의 유물 효과가 켜진 상태에서 치명타 확률이 넘치면 치명타 피해로 바꿔 주세요.'},
      weapons:[{name:'은빛 백야',key:'silverdawn',rarity:5,type:'전용 무기',reason:'스킬이나 원소폭발을 쓰면 공격력과 별빛 반응 치명타 피해가 증가합니다. 대기 중에도 별빛 반응으로 효과를 연장하고 에너지를 회복할 수 있습니다.'},{name:'극지의 별',rarity:5,type:'대체 무기',reason:'공격력과 치명타 확률을 보완할 수 있습니다. 성유물의 치명타 확률 보너스까지 합산해 주세요.'}],
      gear:{sets:[{name:'창세의 유물',pieces:4,reason:'2세트로 공격력이 18% 증가합니다. 일반 공격·스킬·원소폭발로 성화를 얻으면 얼음 피해의 치명타 확률이 20% 오르고, 별빛 반응 피해에는 20%가 더해집니다. 출전 중 3초마다 성화가 하나씩 사라지니 공격을 이어 가세요.'}],mainStats:stats(atk,'치명타 확률 / 치명타 피해'),subStats:'치명타 피해 / 치명타 확률 > 공격력% > 원소 충전 효율'},
      teams:[team,{label:'별 확산 · 대기형',members:['베스나','아나스타샤','오데트','보댜니차'],reason:'아나스타샤의 스킬을 짧게 누른 뒤 원소폭발로 파티의 별빛 반응 피해를 높이고 베스나로 교체해 공격합니다.'}],
      skillPriority:'원소전투 스킬 > 원소폭발 > 일반 공격',
      moves:[['활 사격','활로 연속 사격합니다. 출전형에서는 가호를 먼저 얻고 강화 공격을 이어 가세요.'],['별의 심판','짧게 누르면 자애의 가호를 얻어 대기 중에도 왕관으로 공격합니다. 길게 누르면 영광의 가호를 받아 직접 창으로 공격할 수 있습니다.'],['신세계 · 여명의 빛','자애 상태에서는 신세계로 왕관의 시간을 멈추고 파티의 별빛 반응 피해를 높입니다. 영광 상태에서는 여명의 빛으로 동료를 최대 세 명까지 봉인합니다. 봉인이 풀린 뒤 특수 스킬을 사용하세요.']],
      guide:sourceA
    },
    {
      name:'다니카',rarity:5,slug:'danica',id:10000147,element:'번개',path:'양손검',roles:[supportRole,subRole,sustainRole,mainRole],role:'서포터 · 보호막 · 번개 딜러',buildName:'별 초전도 · 호위자',growth:growth(16),
      notes:'번개 닻의 협동 공격과 보호막으로 얼음 딜러를 지원합니다. 직접 전투를 이어 갈 때는 소탕자 형태를 선택할 수 있습니다.',
      statTargets:{minimum:'원소폭발이 돌아올 만큼 원소 충전 효율을 챙겨 주세요.',comfortable:'지원형은 원소 충전 효율 140~200%를 기준으로 파티의 입자 공급에 맞춰 조절해 주세요.',endgame:'공격력 100마다 별 초전도의 기본 피해가 0.7% 증가합니다. 이 효과는 공격력 2,000에서 최대 14%에 도달합니다.'},
      weapons:[{name:'봄의 파도',key:'torrents_of_spring',rarity:5,type:'전용 무기',reason:'번개 공격이 적중하면 출전 캐릭터의 별 초전도 피해가 증가합니다. 별 초전도를 발동하면 공격력과 지원 효과가 추가로 오릅니다.'},{name:'페보니우스 대검',rarity:4,type:'대체 무기',reason:'원소폭발을 제때 쓰기 어려울 때 추천합니다. 출전 중 치명타를 낼 수 있도록 치명타 확률도 챙겨 주세요.'}],
      gear:{sets:[{name:'견고한 천암',pieces:4,reason:'번개 닻으로 대기 중에도 원소전투 스킬을 적중시켜 파티 공격력과 보호막 강화 효과를 유지합니다.'},{name:'옛 왕실의 의식',pieces:4,reason:'원소폭발 사용 후 파티 공격력을 높입니다. 다른 파티원이 이미 착용하고 있다면 중복을 피하세요.'}],mainStats:stats(atk+' / '+er,atk),subStats:'원소 충전 효율 > 공격력% > 치명타 확률 / 치명타 피해 > 원소 마스터리'},
      teams:[team],skillPriority:'원소폭발 > 원소전투 스킬 > 일반 공격',
      moves:[['양손검 연격','양손검으로 최대 4단까지 공격합니다. 번개 닻을 소환한 상태에서는 일반 공격이 번개 피해로 바뀌고 강공격과 낙하 공격은 사용할 수 없습니다.'],['청소용 닻','대기 중에는 출전 캐릭터의 얼음·번개 공격에 맞춰 1.5초마다 한 번씩 협동 공격을 할 수 있습니다. 청결이 가득 찬 뒤 교체 출전하면 호위 보호막을 얻습니다. 직접 공격 중이라면 소탕의 의지로 공격을 이어 가세요.'],['하녀 형태별 효과','호위자 형태에서는 파티의 공격력을 높일 수 있습니다. 주력 딜러로 교체하기 전에 사용해 주세요.']],
      levels:['번개 닻이 없는 상태의 일반 공격 기준입니다.',[["1단","63.5%","68.7%","73.8%","81.2%","86.4%","92.3%","100.4%","108.5%","116.7%","125.5%"],["2단","58.1%","62.8%","67.5%","74.3%","79%","84.4%","91.9%","99.3%","106.7%","114.8%"],["3단","37.9%×2","41%×2","44%×2","48.5%×2","51.5%×2","55.1%×2","59.9%×2","64.8%×2","69.6%×2","74.9%×2"],["4단","92.8%","100.4%","107.9%","118.7%","126.3%","134.9%","146.8%","158.7%","170.5%","183.5%"],["강공격 연속","62.5%","67.6%","72.7%","80%","85.1%","90.9%","98.9%","106.9%","114.9%","123.6%"],["강공격 종결","113%","122%","132%","145%","154%","164%","179%","193%","208%","224%"],["낙하 중","74.6%","80.7%","86.7%","95.4%","101.5%","108.4%","118%","127.5%","137%","147.4%"],["저공","149%","161%","173%","191%","203%","217%","236%","255%","274%","295%"],["고공","186%","201%","217%","238%","253%","271%","295%","318%","342%","368%"]],sourceD],guide:sourceD
    }
  ];

  const releaseGear=[
    {name:'라이언의 열정',key:'blazing_lionfang',rarity:4,type:'이벤트 무기 · 양손검',reason:'대기 시간을 채우면 공격력이 오르고 전투 중 교체 등장 시 범위 피해를 줍니다. 「바람의 노래와 꽃의 이름」 이벤트 교환 장비입니다.'},
    {name:'옥빛 하늘 노래',pieces:4,reason:'2세트는 원소 충전 효율을 20% 높이고 4세트는 원소전투 스킬과 원소폭발 피해를 25% 높입니다.'}
  ];
  for (const d of entries) {
    d.release='7.3';
    d.checkedAt='2026. 12. 16';
    d.scaling=['공격력'];
    d.status='★ 5 · 출시 초기';
    d.sources=[
      {label:'공식 7.3 패치',url:'https://genshin.hoyoverse.com/en/news/detail/168359'},
      {label:'특성과 재료 · BitTopup',url:'https://wiki.bittopup.com/ko/genshin/characters/'+d.id},
      {label:'장비와 조합 · GameWith',url:d.guide},
      {label:'별빛 반응 편성 · HoYoLAB',url:'https://www.hoyolab.com/article/47801642'},
      {label:'재료와 이미지 · Paimon.moe',url:'https://github.com/MadeBaruna/paimon-moe'}
    ];
    d.skillPriorityDetail='위 추천 세팅 기준입니다. '+(d.levels?'일반 공격 외의':'각 스킬의')+' 레벨별 배율은 정식 출시 수치를 확인한 뒤 추가하겠습니다.';
    const skills=d.moves.map(([name],i)=>({name,path:['일반 공격','원소전투 스킬','원소폭발'][i],levels:i===0?d.levels:null}));
    game.characters.push({name:d.name,element:d.element,path:d.path,image:img(d.slug),rarity:5,skills});
    for(const role of d.roles)genshinGroups[role].push(d.name);
    genshinBook.characters[d.name]=d;
    gameHelp['원신'][d.name]={skills:d.moves};
    for(const w of d.weapons)if(w.key)game.weapons.push({name:w.name,image:img(w.key)});
    d.releaseGear=releaseGear;
  }
  game.weapons.push({name:releaseGear[0].name,image:img(releaseGear[0].key)});
})();

