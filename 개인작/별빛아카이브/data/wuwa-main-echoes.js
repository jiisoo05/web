// Main Echo abilities are distinct from Sonata set effects and verified against Korean game text.
const wuwaMainEchoes = {
  "6000043": {
    "name": "폭주의 고릴라",
    "cost": 4,
    "description": "변신 후 추격까지 맞히면 15초간 기류 피해와 강공격 피해가 각각 12% 오릅니다. 악몽 버전은 추격을 맞힐 필요가 없습니다.",
    "source": "https://wuwabase.com/database/echoes/feilian-beringal/"
  },
  "6000044": {
    "name": "반디의 군세",
    "cost": 4,
    "description": "최대 세 번 내리찍으며 명중할 때마다 응결 피해와 공명 스킬 피해가 4%씩 오릅니다. 마지막 타격이 적을 얼립니다.",
    "source": "https://wuwabase.com/database/echoes/lampylumen-myriad/"
  },
  "6000048": {
    "name": "조립식 로봇",
    "cost": 4,
    "description": "발동 후 15초간 자신의 공격력이 12% 오릅니다. 던진 폐기물과 폭발은 반주 스킬 피해로 계산됩니다.",
    "source": "https://wuwabase.com/database/echoes/mech-abomination/"
  },
  "6000052": {
    "name": "음험한 백로",
    "cost": 4,
    "description": "첫 명중으로 공명 에너지 10pt를 회복합니다. 15초 안에 반주 스킬로 넘기면 다음 캐릭터가 15초간 피해 12% 증가를 받습니다. 교대 직전에 사용하세요.",
    "source": "https://wuwabase.com/database/echoes/impermanence-heron/"
  },
  "6000053": {
    "name": "무망자",
    "cost": 4,
    "description": "전방을 여섯 번 공격합니다. 인멸 방랑자는 공명 해방 후 5초 안에 쓰면 에코 자체 피해가 50% 늘어납니다. 다른 캐릭터에는 이 추가 효과가 없습니다.",
    "source": "https://wuwabase.com/database/echoes/dreamless/"
  },
  "6000059": {
    "name": "용의 별자리",
    "cost": 4,
    "description": "소환 후 15초간 자신의 공명 스킬 피해가 16% 오릅니다. 그사이 공명 스킬을 맞히면 적에게 회절 지속 피해도 붙습니다.",
    "source": "https://wuwabase.com/database/echoes/ju/"
  },
  "6000060": {
    "name": "돌아갈 곳이 없는 오류",
    "cost": 4,
    "description": "짧게 발동해도 20초간 자신의 공명 효율이 10%, 파티 전체 공격력이 10% 오릅니다. 지원 캐릭터는 발동한 뒤 교대를 이어가세요.",
    "source": "https://wuwabase.com/database/echoes/fallacy-of-no-return/"
  },
  "6000082": {
    "name": "로렐라이",
    "cost": 4,
    "description": "첫 칸에 장착하면 인멸 피해와 일반 공격 피해가 각각 12% 오릅니다. 변신 공격은 주변의 적도 공격합니다.",
    "source": "https://wuwabase.com/database/echoes/lorelei/"
  },
  "6000083": {
    "name": "이성(異性) 무장",
    "cost": 4,
    "description": "첫 칸에 장착하면 응결 피해와 공명 스킬 피해가 각각 12% 오릅니다. 공명 해방으로 강습 출력을 쌓아 에코를 다시 쓸 수 있습니다.",
    "source": "https://wuwabase.com/database/echoes/sentry-construct/"
  },
  "6000084": {
    "name": "탄식의 고룡",
    "cost": 4,
    "description": "첫 칸에 장착하면 용융 피해와 일반 공격 피해가 각각 12% 오릅니다. 발동하면 5초간 주변을 공격하는 영역을 남깁니다.",
    "source": "https://wuwabase.com/database/echoes/dragon-of-dirge/"
  },
  "6000085": {
    "name": "헤카테",
    "cost": 4,
    "description": "첫 칸에 장착하면 자신의 협동 공격 피해가 40% 오릅니다. 파티원의 협동 공격에는 적용되지 않습니다.",
    "source": "https://wuwabase.com/database/echoes/hecate/"
  },
  "6000086": {
    "name": "악몽 · 폭주의 고릴라",
    "cost": 4,
    "description": "첫 칸에 장착하면 기류 피해와 강공격 피해가 각각 12% 오릅니다. 소환 후 남긴 바람 기둥도 적을 공격합니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-feilian-beringal/"
  },
  "6000087": {
    "name": "악몽 · 음험한 백로",
    "cost": 4,
    "description": "첫 칸에 장착하면 인멸 피해와 강공격 피해가 각각 12% 오릅니다. 다음 캐릭터를 강화하는 일반 백로와는 다른 에코입니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-impermanence-heron/"
  },
  "6000088": {
    "name": "악몽 · 뇌운의 비늘",
    "cost": 4,
    "description": "첫 칸에 장착하면 전도 피해와 공명 해방 피해가 각각 12% 오릅니다. 공명 스킬보다 해방 피해 비중이 높은 세팅에 맞습니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-thundering-mephis/"
  },
  "6000089": {
    "name": "악몽 · 천둥의 비늘",
    "cost": 4,
    "description": "첫 칸에 장착하면 전도 피해와 공명 스킬 피해가 각각 12% 오릅니다. 해방을 강화하는 뇌운의 비늘과 구분하세요.",
    "source": "https://wuwabase.com/database/echoes/nightmare-tempest-mephis/"
  },
  "6000090": {
    "name": "악몽 · 크라운리스",
    "cost": 4,
    "description": "첫 칸에 장착하면 인멸 피해와 일반 공격 피해가 각각 12% 오릅니다. 에코 스킬은 최대 3회분까지 저장됩니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-crownless/"
  },
  "6000091": {
    "name": "악몽 · 지옥불 기사",
    "cost": 4,
    "description": "첫 칸에 장착하면 용융 피해와 공명 스킬 피해가 각각 12% 오릅니다. 긴 누르기는 탑승용이고 전투에서는 짧게 발동할 수 있습니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-inferno-rider/"
  },
  "6000092": {
    "name": "악몽 · 애곡하는 아익스",
    "cost": 4,
    "description": "첫 칸에 장착하면 회절 피해가 12% 오릅니다. 광학 효과가 걸린 적에게는 에코 공격 자체의 피해가 두 배입니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-mourning-aix/"
  },
  "6000104": {
    "name": "카피타네우스",
    "cost": 3,
    "description": "첫 칸에 장착하면 회절 피해와 강공격 피해가 각각 12% 오르는 3코스트 에코입니다.",
    "source": "https://wuwabase.com/database/echoes/capitaneus/"
  },
  "6000105": {
    "name": "악몽 · 반디의 군세",
    "cost": 4,
    "description": "첫 칸에 장착하면 응결 피해 12%와 자신의 협동 공격 피해 30%를 얻습니다. 직접 공격과 협동 공격은 구분하세요.",
    "source": "https://wuwabase.com/database/echoes/nightmare-lampylumen-myriad/"
  },
  "6000106": {
    "name": "공명의 메아리 · 플뢰르 드 리스",
    "cost": 4,
    "description": "첫 칸에서 기류 피해가 10% 오릅니다. 카르티시아와 기류 방랑자는 10%가 더 붙어 총 20%를 받습니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-fleurdelys/"
  },
  "6000113": {
    "name": "악몽 · 켈피",
    "cost": 4,
    "description": "첫 칸에 장착하면 응결 피해와 기류 피해가 각각 12% 오릅니다. 반주 스킬로 퇴장할 때 기류 공격을 한 번 더 발동합니다.",
    "source": "https://wuwabase.com/database/echoes/nightmare-kelpie/"
  },
  "6000114": {
    "name": "영광의 사자",
    "cost": 4,
    "description": "첫 칸에 장착하면 용융 피해와 공명 해방 피해가 각각 12% 오릅니다. 발동하면 두 차례에 걸쳐 용융 피해를 줍니다.",
    "source": "https://wuwabase.com/database/echoes/lioness-of-glory/"
  },
  "6000115": {
    "name": "악몽 · 헤카테",
    "cost": 4,
    "description": "첫 칸에 장착하면 인멸 피해 12%와 에코 어빌리티 피해 20%를 얻습니다. 협동 공격을 강화하는 일반 헤카테와 구분하세요.",
    "source": "https://wuwabase.com/database/echoes/nightmare-hecate/"
  },
  "6000116": {
    "name": "공명의 메아리 · 펜리코",
    "cost": 4,
    "description": "첫 칸에 장착하면 기류 피해와 강공격 피해가 각각 12% 오릅니다. 변신하지 않고 발톱을 소환해 주변을 공격합니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-fenrico/"
  },
  "6000120": {
    "name": "코로사우루스",
    "cost": 3,
    "description": "3코스트지만 첫 칸에서 용융 피해 12%와 에코 어빌리티 피해 20%를 얻습니다. 갈브레나의 에코 피해를 강화하므로 4코스트보다 먼저 고려하세요.",
    "source": "https://wuwabase.com/database/echoes/corrosaurus/"
  },
  "6000121": {
    "name": "거짓의 신왕",
    "cost": 4,
    "description": "첫 칸에 장착하면 전도 피해와 강공격 피해가 각각 12% 오릅니다. 변주 스킬로 등장할 때 추가로 소환됩니다.",
    "source": "https://wuwabase.com/database/echoes/the-false-sovereign/"
  },
  "6000160": {
    "name": "바다의 여인",
    "cost": 4,
    "description": "첫 칸에 장착하면 기류 피해와 공명 해방 피해가 각각 12% 오릅니다. 발동하면 소용돌이가 여러 차례 공격합니다.",
    "source": "https://wuwabase.com/database/echoes/lady-of-the-sea/"
  },
  "6000167": {
    "name": "공명의 메아리 · 명식 · 레비아탄",
    "cost": 4,
    "description": "첫 칸에서 인멸 피해와 공명 해방 피해가 각각 12% 오릅니다. 발동 후 아군의 공격에 추가 인멸 피해가 붙고, 암흑 효과가 걸린 적에게는 이 추가 피해가 두 배입니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-threnodian-leviathan/"
  },
  "6000179": {
    "name": "트윈 노바 · 네뷸러스 캐논",
    "cost": 3,
    "description": "첫 칸에서 회절 피해와 일반 공격 피해가 각각 12% 오릅니다. 트윈 노바 · 콜라사르 블레이드까지 함께 장착하면 두 에코 기술이 번갈아 나가고 일반 공격·공명 스킬로 에코 피해를 높일 수 있습니다.",
    "source": "https://wuwabase.com/database/echoes/twin-nova-nebulous-cannon/",
    "image": "./images/wuwa/main-echo/6000179.webp"
  },
  "6000184": {
    "name": "스페이스트렉 탐색기",
    "cost": 3,
    "description": "발동하면 현재 등장한 아군에게 소환자 최대 HP의 10%만큼 실드를 4초간 줍니다. 공명 효율 버프는 없습니다.",
    "source": "https://wuwabase.com/database/echoes/spacetrek-explorer/",
    "image": "./images/wuwa/main-echo/6000184.webp"
  },
  "6000189": {
    "name": "하이와티아",
    "cost": 4,
    "description": "발동하고 15초 안에 반주 스킬을 쓰면, 다음 변주 캐릭터의 전체 속성 피해가 15초간 10% 오릅니다. 교대 직전에 쓰는 지원용 에코입니다.",
    "source": "https://wuwabase.com/database/echoes/hyvatia/"
  },
  "6000190": {
    "name": "리액터 허스크",
    "cost": 4,
    "description": "첫 칸에 장착하는 것만으로 공명 효율이 10% 오릅니다. 해방을 제때 쓰기 어려울 때 쓸 수 있지만 파티 공격력 버프는 없습니다.",
    "source": "https://wuwabase.com/database/echoes/reactor-husk/"
  },
  "6000191": {
    "name": "시길룸",
    "cost": 4,
    "description": "에이메스가 첫 칸에 장착하면 공명 해방 피해가 25% 오릅니다. 다른 캐릭터는 이 장착 보너스를 받지 않습니다.",
    "source": "https://wuwabase.com/database/echoes/sigillum/"
  },
  "6000192": {
    "name": "이름없는 탐색자",
    "cost": 4,
    "description": "첫 칸에 장착하면 기류 피해 12%와 에코 어빌리티 피해 20%를 얻습니다. 발동하면 경로상의 적을 관통합니다.",
    "source": "https://wuwabase.com/database/echoes/nameless-explorer/"
  },
  "6000195": {
    "name": "글로모스",
    "cost": 3,
    "description": "발동하고 15초 안에 반주 스킬을 쓰면 다음 변주 캐릭터에게 15초간 응결 피해 12%를 줍니다. 루실라가 히유키 같은 응결 딜러에게 넘길 때 유용합니다.",
    "source": "https://wuwabase.com/database/echoes/glommoth/"
  },
  "6000198": {
    "name": "보이드 모스",
    "cost": 3,
    "description": "발동하고 15초 안에 반주 스킬을 쓰면 다음 변주 캐릭터의 공격력이 15초간 12% 오릅니다. 다음 딜러의 속성을 가리지 않습니다.",
    "source": "https://wuwabase.com/database/echoes/voidwing-moth/",
    "image": "./images/wuwa/main-echo/6000198.webp"
  },
  "6000199": {
    "name": "공명의 메아리 · 명식 · 허무의 신",
    "cost": 4,
    "description": "첫 칸에서 응결 피해와 공명 해방 피해가 각각 12% 오릅니다. 히유키처럼 해방 피해를 쓰는 응결 딜러에게 맞습니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-threnodian-voidborne-construct/",
    "image": "./images/wuwa/main-echo/6000199.webp"
  },
  "6000200": {
    "name": "공명의 메아리 · 데니아",
    "cost": 4,
    "description": "발동 후 15초 안에 반주 스킬을 쓰면 다음 변주 캐릭터의 용융 피해가 15초간 12% 오릅니다. 다음 캐릭터가 용융 딜러일 때 추천합니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-denia/"
  },
  "6000201": {
    "name": "공명의 메아리 · 악몽 아담 · 스매셔",
    "cost": 4,
    "description": "루시·레베카만 첫 칸 장착 시 크리티컬 15%를 얻습니다. 루시는 회절 범위 공격과 특수 이동, 레베카는 전도 미사일로 에코 어빌리티가 바뀝니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-nightmare-adam-smasher/"
  },
  "6000216": {
    "name": "봉정계유",
    "cost": 3,
    "description": "3코스트지만 첫 칸에 장착하면 치료 효과가 10% 오릅니다. 수수의 회복을 우선한다면 첫 칸은 이 에코에 두세요.",
    "source": "https://wuwabase.com/database/echoes/forbidden-bastion/"
  },
  "6000217": {
    "name": "만와뢰 · 잔해",
    "cost": 4,
    "description": "첫 칸에서 용융 피해와 강공격 피해가 각각 12% 오릅니다. 소환 공격도 장착자의 최대 HP에 비례합니다.",
    "source": "https://wuwabase.com/database/echoes/myriad-snare-rustfire-chassis/"
  },
  "6000218": {
    "name": "천괴중루",
    "cost": 4,
    "description": "첫 칸에서 인멸 피해와 강공격 피해가 각각 12% 오릅니다. 발동 후 장착자가 암흑 효과를 부여하면 소환한 검이 최대 네 번 추가 공격합니다.",
    "source": "https://wuwabase.com/database/echoes/thousand-puppet-pavilion/"
  },
  "6000221": {
    "name": "하늘의 기관 인형 · 겁살",
    "cost": 4,
    "description": "첫 칸에서 기류 피해가 10% 오르며, 조화 밀집 · 이탈을 부여하면 15초간 10%가 더 붙습니다.",
    "source": "https://wuwabase.com/database/echoes/calamity-effigy/"
  },
  "6000223": {
    "name": "해형살",
    "cost": 3,
    "description": "첫 칸에 장착하는 것만으로 공명 효율이 10% 오릅니다. 3코스트지만 해방 주기를 맞추는 지원 세팅에 유용합니다.",
    "source": "https://wuwabase.com/database/echoes/formrender/"
  },
  "6000224": {
    "name": "절식백",
    "cost": 3,
    "description": "발동 후 15초 안에 반주 스킬을 쓰면 다음 변주 캐릭터에게 15초간 전도 피해 12%를 줍니다. 전도 딜러에게 넘기는 지원 세팅에 맞습니다.",
    "source": "https://wuwabase.com/database/echoes/soulfrayer/"
  },
  "6000225": {
    "name": "공명의 메아리 · 태초의 여우의 별자리 · 천연",
    "cost": 4,
    "description": "첫 칸에서 전도 피해가 10% 오릅니다. 전자 효과 부여 또는 합일 획득·대응 시 30초간 10%가 더 붙고, 여우의 별자리에게는 에코의 공격 범위도 넓어집니다.",
    "source": "https://wuwabase.com/database/echoes/reminiscence-suhsin-the-inevitable/"
  },
  "390077021": {
    "name": "거암 투사",
    "cost": 3,
    "description": "돌진 공격과 함께 최대 HP 10%의 실드를 7초간 얻습니다. 아군에게 넘기는 피해 버프는 없습니다.",
    "source": "https://wuwabase.com/database/echoes/stonewall-bracer/"
  },
  "390080005": {
    "name": "타종 거북이",
    "cost": 4,
    "description": "발동하면 등장 캐릭터가 피해 50% 감소와 주는 피해 10% 증가를 얻습니다. 15초가 지나거나 세 번 맞으면 사라집니다.",
    "source": "https://wuwabase.com/database/echoes/bell-borne-geochelone/"
  },
  "390080007": {
    "name": "지옥불 기사",
    "cost": 4,
    "description": "세 번째 참격이 명중하면 15초간 용융과 일반 공격 피해가 각각 12% 오릅니다. 첫 칸에 장착하는 것만으로 보너스를 받는 악몽 버전과 달리 마지막 타격이 필요합니다.",
    "source": "https://wuwabase.com/database/echoes/inferno-rider/"
  }
};

wuwaMainEchoes["6000244"]={"name":"폴레모스","cost":4,"image":"https://wuwabase.com/images/echoes/6000244.webp","description":"소환해 공중에서 용융 피해를 주고 강하합니다. 15초 안에 반주를 발동하면 다음 변주 캐릭터 공격력이 15초간 10% 증가합니다. 에코 재사용 20초.","source":"https://wikidock.com/wuwa/en/echoes/6000244"};
