// Only unpublished characters belong here. Remove an entry once the live guide supersedes it.
const railPreviewLinks = [
  {label:"공식 4.8 점검 안내",url:"https://www.hoyolab.com/article/47893861"},
  {label:"공식 4.8 버전 PV",url:"https://www.youtube.com/watch?v=eYPJqHbbYZM"},
  {label:"공식 4.8 이벤트 미리보기",url:"https://www.hoyolab.com/article/47867192"},
  {label:"게임메카 · 스킬과 워프 일정",url:"https://m.gamemeca.com/amp/view.php?gid=1785521"},
  {label:"방어태세 · 크리에이터 서버 조합과 혼돈 시연",url:"https://www.youtube.com/watch?v=C5YNM2QU414"},
  {label:"MrPokke · 명함 엘렌 체험",url:"https://www.youtube.com/watch?v=wdqmcL0vCF0"}
];
const prereleaseTiers = {
  "스타레일": [
    {
      name:"엘렌", tier:0.5, meta:"4.8 · 12월 23일 점검 완료 후 예정 · 얼음 / 파멸",
      role:"메인 딜러 · 강화 일반 공격", roles:["메인 딜러"],
      why:"샤크부와 함께 ‘턱 힘’을 쌓아 일반 공격을 강화하고, 필살기로 적 전체를 공격합니다. 아스트라 야오의 결계가 유지되는 동안 강화 일반 공격을 집중해서 쓰는 조합에서 상위권으로 예상합니다.",
      evidence:"아스트라 야오와 함께 출전한 혼돈의 기억 시연을 참고했습니다. 일반 공격 강화와 결계의 추가 피해를 함께 활용할 수 있지만, 파트너가 바뀌었을 때 같은 속도로 적을 처치할 수 있는지는 확인이 필요합니다.",
      revisit:"아스트라 야오 동행 여부에 따른 혼돈의 기억 클리어 라운드와 허구 이야기에서 적이 교체될 때의 점수를 비교합니다.",
      links:[{label:"공식 캐릭터·광추 소개 · 엘렌",url:"https://www.hoyolab.com/article/47809826"},...railPreviewLinks]
    },
    {
      name:"아스트라 야오", tier:0.5, meta:"4.8 · 12월 23일 점검 완료 후 예정 · 양자 / 화합",
      role:"버퍼 · 일반 공격 파티 지원", acquisition:"공식 공지에 따르면 4.8 업데이트 후부터 5.0 버전 종료 전까지 게임에 로그인하면 아스트라 야오 1명과 Lv.60까지의 육성 재료를 무료로 받을 수 있습니다.", roles:["버퍼·디버퍼"],
      why:"아군 전체의 공격력과 일반 공격 피해를 높입니다. 필살기로 결계를 펼치면 아군의 일반 공격에 추가 피해가 붙어 엘렌처럼 일반 공격을 자주 쓰는 딜러와 잘 맞습니다.",
      evidence:"엘렌과의 특수 콤보와 일반 공격 지원 효과를 함께 활용하는 파티를 기준으로 평가했습니다. 전투 스킬이나 필살기 비중이 큰 파티에서는 결계의 추가 피해를 활용할 기회가 줄어듭니다.",
      revisit:"엘렌 외의 일반 공격 딜러와 조합해 결계 유지 시간과 기존 화합 캐릭터를 교체했을 때의 클리어 라운드를 비교합니다.",
      links:[{label:"공식 무료 수령 안내",url:"https://www.hoyolab.com/article/47507004"},{label:"공식 캐릭터·광추 소개 · 아스트라 야오",url:"https://www.hoyolab.com/article/47838044"},...railPreviewLinks]
    }
  ],
  "명조": [
    {
      portrait: {src:"./images/preview-tiers/anna.webp", credit:"쿠로게임즈 공식 이미지", url:"https://x.com/WW_KR_Official/status/2123249921843249318"},
      name: "안나", path:"증폭기", element:"용융", roles:["서브 딜러","서포터"], tier: 0.5, meta: "4.0 전반 · 12월 22일 점검 후 예정 · 용융",
      role: "서브 딜러 / 피해 지원 · 조화 파티",
      why: "조화 모드에 맞춰 딜을 보태고 주력 딜러를 지원하는 상위 후보입니다. 에이메스 조합에서 안나·루시엘을 함께 넣은 경우와 안나·모니에를 넣은 경우의 결과가 달라, 안나만 교체해도 항상 이득이라고 보기는 어렵습니다.",
      evidence: "베타 회전당 피해량(DPR) 비교: 에이메스·린네·모니에를 100으로 둘 때, 안나·루시엘 조합은 약 107, 안나·모니에 조합은 약 98입니다. 전용 장비를 포함한 계산 사례이며 출시판 클리어 기록은 아닙니다.",
      revisit: "역경의 탑과 종말 매트릭스에서 안나 단독 교체 효과, 모드별 차이, 대체 무기 세팅을 확인합니다.",
      links: [
        {label:"공식 4.0 특별 방송",url:"https://www.youtube.com/watch?v=YyHHxH4TY3c"},
        {label:"공식 | 4.0 점검 안내 (12월 22일 05:00~12:00 KST)",url:"https://wutheringwaves.kurogames.com/jp/main/news/detail/5928"},
        {label:"공개 선행 플레이 후기",url:"https://www.youtube.com/watch?v=erp4OiOevhI"},
        {label:"베타 DPR 비교표 해설",url:"https://meicho.marcsimz.com/4-0build/"}
      ]
    },
    {
      portrait: {src:"./images/preview-tiers/luciel.webp", credit:"쿠로게임즈 공식 이미지", url:"https://x.com/WW_KR_Official/status/2123612311164449228"},
      name: "루시엘", rarity:5, path:"권총", element:"회절", roles:["생존 지원","서포터"], tier: 0.5, meta: "4.0 후반 예정 · 회절",
      role: "유지력 / 피해 지원 · 조화 유지 파티",
      why: "회복과 파티 피해 지원을 한 자리에서 맡는 상위 후보입니다. 안나와 함께 쓰는 조합에서 기대치가 높지만, 조화 유지가 아닌 곳에서도 모니에를 대체할 수 있는지는 아직 불확실합니다.",
      evidence: "베타 계산에서는 에이메스·안나를 고정하고 모니에를 루시엘로 바꾼 조합의 회전당 피해량이 약 9% 높았습니다. 한 파티의 계산 결과이며 루시엘 개인 피해나 모든 조합의 차이가 아닙니다.",
      revisit: "후반 출시 뒤 모니에와 같은 투자로 비교하고, 전용 무기 없이도 공명 해방이 제때 돌아오는지 확인합니다.",
      links: [
        {label:"공식 4.0 특별 방송",url:"https://www.youtube.com/watch?v=YyHHxH4TY3c"},
        {label:"공식 | 4.0 점검 안내 (12월 22일 05:00~12:00 KST)",url:"https://wutheringwaves.kurogames.com/jp/main/news/detail/5928"},
        {label:"공개 선행 플레이 후기",url:"https://www.youtube.com/watch?v=erp4OiOevhI"},
        {label:"베타 DPR 비교표 해설",url:"https://meicho.marcsimz.com/4-0build/"}
      ]
    }
  ],
  "젠레스 존 제로": [
    {
      portrait: {src:"./images/preview-tiers/kafka.webp", credit:"HoYoverse 게임 이미지 · Gachabase", url:"https://zzz.gachabase.net/agents/1651/kafka/release?lang=en"},
      name: "카프카", rarity:"S", path:"이상", element:"전기", roles:["메인 딜러"], tier: 0.5, meta: "3.4 후반 · 2027년 1월 1일 예정 · 전기 / 이상",
      role: "메인 딜러 · 혼돈 파티",
      acquisition: "카프카는 1월 1일 한정 채널에 합류할 예정입니다. 이 콜라보에서 로그인만으로 받을 수 있는 에이전트는 카프카가 아니라 로빈입니다.",
      why: "카프카는 전기 속성의 이상 에이전트입니다. 전용 장비는 이상 특성의 S급 W-엔진 「거미가 남긴 악장」입니다.",
      evidence: "3.4 버전 공식 공지에서 특성과 전용 W-엔진을 확인할 수 있습니다. 출시 전에는 한국 서버의 위험한 강습전 점수와 시유 방어전 클리어 기록이 없어 실제 등급은 미정입니다.",
      revisit: "위험한 강습전과 시유 방어전에서 같은 조건의 이상 딜러와 비교하고, 대체 W-엔진과 비비안이 없는 조합도 확인합니다.",
      links: [
        {label:"공식 3.4 에이전트·W-엔진 공지",url:"https://zenless.hoyoverse.com/ko-kr/news/167559"},
        {label:"공식 | 로빈 무료 지급과 카프카 픽업 구분",url:"https://zenless.hoyoverse.com/en-us/news/167400?catchSpider=1&page=world"},
      ]
    }
  ]
};

prereleaseTiers["명조"]=prereleaseTiers["명조"].filter(x=>x.name!=="안나");

prereleaseTiers["스타레일"]=prereleaseTiers["스타레일"].filter(x=>!["엘렌","아스트라 야오"].includes(x.name));

// HSR 5.0 official preview art and explicitly provisional test notes.
prereleaseTiers["스타레일"].push(...[
  {
    "name": "반디·끝빛",
    "rarity": 5,
    "path": "종말",
    "element": "화염",
    "roles": [
      "메인 딜러"
    ],
    "tier": null,
    "meta": "5.0 출시 예정 · 2026.12.28 검토 · 초기 테스트 v4.8.51",
    "role": "메인 딜러 · 역격파",
    "why": "새 종말 운명의 길에서 격파 피해를 역격파로 바꾸는 전투 방식입니다. 종말 개척자와 필살기를 연계해 추가 공격을 하며, 격파 특수효과와 치명타를 함께 챙기는 파티가 유력합니다.",
    "evidence": "공식 한국어 캐릭터 영상과 비공식 초기 테스트 데이터의 스킬 구조를 참고했습니다. 공개된 고투자 계산 사례는 명함·대체 장비 조건과 다르므로 정규 티어는 아직 부여하지 않습니다.",
    "revisit": "출시판에서 명함/대체 광추 기준 역격파 피해 계산, 파티별 강인성 감소량, 필살기 사이클, 혼돈·허구·종말의 환영 성능을 비교합니다.",
    "portrait": {
      "src": "./images/preview-tiers/firefly-afterflare.webp",
      "credit": "붕괴: 스타레일 한국 공식 캐릭터 소개 영상 썸네일",
      "url": "https://www.youtube.com/watch?v=JjcwdBccfpE"
    },
    "links": [
      {
        "label": "공식 캐릭터 소개",
        "url": "https://www.youtube.com/watch?v=JjcwdBccfpE"
      },
      {
        "label": "비공식 테스트 데이터 · v4.8.51",
        "url": "https://hsr.gachabase.net/characters/1601/firefly-afterflare/beta?lang=ko"
      },
      {
        "label": "전용 광추 포함 고투자 시뮬레이션 · V1",
        "url": "https://www.reddit.com/r/FireflyMains/comments/1yu733s/firefly_afterflare_comparison_across_different/"
      }
    ],
    "previewBuild": [
      [
        "핵심 스킬 · 테스트판",
        "종말 강화 상태에서 속도 +60, 치명타 확률 +20%p. 아군의 강인성 감소에 따라 필살기용 반딧불이 쌓입니다. 종말 개척자와 필살기 사용으로 모은 별의 소원 2pt를 소모하여 연계 추가 공격을 합니다."
      ],
      [
        "전용 및 대체 광추",
        "이토록 빛나는 생명: S1 치명타 피해 +30%, 종말 지도자 조건에서 약점 격파 효율 +50%, 역격파 상태에서 아군에게 적용. 캔디색 모략·덧없는 일상 속 반나절의 여유는 테스트판 대체 후보이며 획득처 미확정."
      ],
      [
        "유물 · 주옵션",
        "충심으로 꿈을 지키는 여황제 근위대 4세트(역격파 방어 무시 및 격파 강화) + 신규 격파/치확 장신구 후보. 기존 겁화 연등의 연마궁·도적국 탈리아는 대체 검토. 몸통 치피/치확, 신발 속도, 구체 HP%/방어력%, 매듭 격파 특수효과."
      ],
      [
        "파티 및 대체",
        "반디·끝빛 / 개척자·종말 / 달리아 / 영사. 영사 부재 시 갤러거 등 격파 보조 생존 지원을 검토합니다."
      ],
      [
        "스탯·육성",
        "격파 특수효과, 속도, 치확/치피가 우선입니다. 신규 장신구 테스트 효과의 격파 100%/160%는 장비 발동 조건이며 종결 스탯이 아닙니다. 재료와 종결 수치는 정식 출시 후 검증합니다."
      ]
    ],
    "typeIcons": {
      "path": "./images/preview-tiers/icons/finality.webp",
      "element": "./images/preview-tiers/icons/fire.webp"
    },
    "party": [
      {
        "name": "반디·끝빛",
        "role": "메인 딜러"
      },
      {
        "name": "개척자·종말",
        "role": "연계 지원"
      },
      {
        "name": "달리아",
        "role": "격파 지원"
      },
      {
        "name": "영사",
        "role": "생존 지원"
      }
    ],
    "partyNote": "영사가 없다면 갤러거를 대체 후보로 검토합니다."
  },
  {
    "name": "실향객",
    "rarity": 5,
    "path": "화합",
    "element": "물리",
    "roles": [
      "서브 딜러",
      "버퍼·디버퍼"
    ],
    "tier": null,
    "meta": "5.0 출시 예정 · 2026.12.28 검토 · 초기 테스트 v4.8.51",
    "role": "버퍼 · 전투 스킬 / 종말 시간 역행 지원",
    "why": "일반 파티에서는 전투 스킬 딜러를 강화하고, 종말 캐릭터가 있는 파티에서는 종말 에너지와 시간 역행 피해를 지원하는 방식입니다. 본인도 광역 추가 공격을 발동합니다.",
    "evidence": "공식 캐릭터 소개와 초기 테스트판 영문 데이터를 대조했습니다. 시간 역행 피해와 역격파 피해는 구분되므로 반디·끝빛 파티에서 무조건 최적이라고 볼 수 없습니다.",
    "revisit": "비종말 파티와 종말 파티를 나눠 스킬 피해·에너지 수급·속도·대체 광추의 효과와 실전 턴 수를 비교합니다.",
    "portrait": {
      "src": "./images/preview-tiers/hearthlorn.webp",
      "credit": "붕괴: 스타레일 한국 공식 캐릭터 소개 영상 썸네일",
      "url": "https://www.youtube.com/watch?v=9UVicQkPPTg"
    },
    "links": [
      {
        "label": "공식 캐릭터 소개",
        "url": "https://www.youtube.com/watch?v=9UVicQkPPTg"
      },
      {
        "label": "비공식 테스트 데이터 · v4.8.51 (영문)",
        "url": "https://hsr.gachabase.net/characters/1602/hearthlorn/beta?lang=en"
      }
    ],
    "previewBuild": [
      [
        "핵심 스킬 · 테스트판",
        "지정 아군에게 일반 에너지 20 또는 종말 에너지 350을 지원합니다. 대상의 공격으로 스택을 쌓아 치명타 피해를 강화하고, 필살기에는 모든 속성 저항 관통 25%가 있습니다."
      ],
      [
        "전용 및 대체 광추",
        "Into the Next Storm(현지화명 미확정): 치명타 피해와 파티 조건에 따른 스킬 피해 또는 종말 에너지 획득 효율을 지원. 대체로 댄스! 댄스! 댄스!, 에너지 회복 광추를 검토하되 필살기 대상 조건을 확인합니다."
      ],
      [
        "유물 · 주옵션",
        "다시 고통을 겪는 사제 4세트 또는 속도 세트, 루샤카·부러진 용골 후보. 몸통 치피, 신발 속도, 구체 공격력%/물리 피해 증가, 매듭 에너지 회복효율."
      ],
      [
        "파티 및 대체",
        "히메코·노바 / 실향객 / 로빈·서머레토 / 히아킨은 테스트판 추천 예시입니다. 일반 스킬 딜러 혹은 시간 역행 조합에서 기존 화합을 교체한 결과도 검증해야 합니다."
      ],
      [
        "스탯·육성",
        "속도 120은 테스트판 자신의 피해 증가 행적 발동 조건입니다. 치확 +100% 행적(지정 아군 생존 조건)이 있으므로 본인의 치확 추가 투자는 신중히 검토합니다. 최종 속도·치피·에너지 회복효율 및 육성 재료는 미확정."
      ]
    ],
    "typeIcons": {
      "path": "./images/preview-tiers/icons/harmony.webp",
      "element": "./images/preview-tiers/icons/physical.webp"
    },
    "party": [
      {
        "name": "히메코 • 노바",
        "role": "메인 딜러"
      },
      {
        "name": "실향객",
        "role": "스킬 지원"
      },
      {
        "name": "로빈 • 서머레토",
        "role": "피해 지원"
      },
      {
        "name": "히아킨",
        "role": "생존 지원"
      }
    ],
    "partyNote": "일반 전투 스킬 중심의 초기 테스트 추천 파티입니다. 종말 시간 역행 조합은 추가 파츠와 비교 자료 확인 후 보완합니다."
  },
  {
    "name": "개척자·종말",
    "rarity": 5,
    "path": "종말",
    "element": "바람",
    "roles": [
      "서브 딜러",
      "버퍼·디버퍼"
    ],
    "tier": null,
    "meta": "5.0 출시 예정 · 2026.12.28 검토 · 초기 테스트 v4.8.51",
    "role": "서브 딜러 · 약점 부여 / 종말 에너지",
    "why": "아군 한 명을 종말의 전달자로 지정해 치명타와 상태별 버프를 주고, 공격 시 아군 속성을 우선한 약점 부여를 합니다. 반디·끝빛과는 역격파 연계 공격을 지원합니다.",
    "acquisition": "개척자의 신규 운명의 길은 공식 영상에서 공개되었습니다. 해금 시점 및 전용 광추 획득 방식은 공식 업데이트 안내를 기다립니다.",
    "evidence": "초기 테스트판의 바람 종말 개척자 두 형태를 참고했습니다. 반디 연계의 장비 조건에 따라 기여도가 달라집니다. 정식 콘텐츠 기록이 없어 수치 티어는 보류합니다.",
    "revisit": "반디 조합과 다른 종말 파티에서 필살기·추가공격 회전, 전용 광추 유무, 무상 획득 성혼을 확인합니다.",
    "portrait": {
      "src": "./images/preview-tiers/trailblazer-finality.webp",
      "credit": "붕괴: 스타레일 한국 공식 캐릭터 소개 영상 썸네일",
      "url": "https://www.youtube.com/watch?v=g8N1V1Vi8fw"
    },
    "links": [
      {
        "label": "공식 캐릭터 소개",
        "url": "https://www.youtube.com/watch?v=g8N1V1Vi8fw"
      },
      {
        "label": "비공식 테스트 데이터 · v4.8.51",
        "url": "https://hsr.gachabase.net/characters/8012/nickname/beta?lang=ko"
      }
    ],
    "previewBuild": [
      [
        "핵심 스킬 · 테스트판",
        "지정 아군 치확 +20%p, 역격파 상태에서는 격파 특수효과 +40%. 필살기는 종말 에너지 100pt를 제공하며, 행동으로 충전을 모아 6pt에 추가 공격을 합니다."
      ],
      [
        "전용 및 대체 광추",
        "말로에서 시작되는 여정은 개척자·종말과 반디·끝빛에 특화된 후보이며 반디의 연계 공격 충전 획득량을 2배로 만드는 효과가 있습니다. 덧없는 일상 속 반나절의 여유 등 대체 후보와 획득처는 출시 후 확인합니다."
      ],
      [
        "유물 · 주옵션",
        "죄업에 입 맞추는 데빌 헌터 4세트 + 생명의 바커 공/부러진 용골/신규 격파 장신구 후보. 몸통 치확/치피, 신발 속도, 구체 HP%/방어력%, 매듭 에너지 회복효율/격파 특수효과."
      ],
      [
        "파티 및 대체",
        "반디·끝빛 / 개척자·종말 / 달리아 / 영사. 격파 파티와 시간 역행 파티의 설정을 분리해 검증합니다."
      ],
      [
        "스탯·육성",
        "속도·에너지 회복효율·치명타·격파 특수효과의 조합을 비교할 예정입니다. 바커 공의 속도 120은 장신구 발동 조건이지 종결 기준이 아닙니다. 정확한 해금 및 육성 수치는 정식 공지 후 반영합니다."
      ]
    ],
    "typeIcons": {
      "path": "./images/preview-tiers/icons/finality.webp",
      "element": "./images/preview-tiers/icons/wind.webp"
    },
    "party": [
      {
        "name": "반디·끝빛",
        "role": "메인 딜러"
      },
      {
        "name": "개척자·종말",
        "role": "연계 지원"
      },
      {
        "name": "달리아",
        "role": "격파 지원"
      },
      {
        "name": "영사",
        "role": "생존 지원"
      }
    ],
    "partyNote": "반디와의 연계 중심 예시이며, 다른 종말 파티와의 궁합은 출시 후 확인합니다."
  }
]);

// Genshin 7.4 Lantern Rite: official profile art, separate non-official test guidance.
prereleaseTiers["원신"] = [
  {
    name:"평말", rarity:5, path:"장병기", element:"물", tier:null,
    roles:["서브 딜러","서포터","버퍼·디버퍼"],
    meta:"7.4 해등절 출시 예상 · 2027년 1월 27일경 (미확정) · 2026.12.28 검토",
    role:"서포터 / 서브 딜러 · 리월 각성 파티 (테스트판)",
    portrait:{src:"./images/preview-tiers/pingmo.webp",credit:"원신 한국 공식 캐릭터 소개 영상",url:"https://www.youtube.com/watch?v=QcNnZ5Z0KDI"},
    typeIcons:{path:"./images/preview-tiers/icons/polearm.webp",element:"./images/preview-tiers/icons/hydro.webp"},
    why:"가진낭시진군, 평 할머니의 젊은 모습입니다. 공식 소개로 정체와 일러스트가 공개되었습니다. 테스트 자료에서는 5성 물 원소 장병기이며, 리월 각성 캐릭터의 공격을 지원하고 대기 중 물 원소를 부착하는 버퍼로 예상됩니다.",
    acquisition:"7.4 해등절 합류 전망이 우세합니다. 7.5보다는 7.4가 유력하지만, 정확한 기원 날짜·전후반과 등급·무기 종류는 공식 기원 공지에서 최종 확인해야 합니다.",
    evidence:"한국 공식 캐릭터 소개(12월 21일)와 12월 28일 갱신된 비공식 육성·파티 분석, 12월 26일 호두 조합 테스트 시연을 대조했습니다. 명함·대체 무기 동일 조건의 실전 비교가 부족해 정규 티어는 보류합니다.",
    revisit:"공식 스킬·기원 공개 후 원소 부착 주기, 각성 조건, 전투 중 공격력과 원소폭발 회전, 명함·대체 무기 기준 나선 및 고난이도 파티별 성능을 검증합니다.",
    party:[
      {name:"호두",role:"증발 메인 딜러"},
      {name:"야란",role:"물 부착 / 서브 딜러"},
      {name:"평말",role:"각성·피해 지원"},
      {name:"종려",role:"보호막 / 내성 감소"}
    ],
    partyNote:"리월 4인 기준 증발 조합입니다. 소·한운·파루잔·평말 낙하 조합, 감우·신학·에스코피에·평말 빙결 조합도 테스트 후보입니다.",
    previewBuild:[
      ["핵심 스킬 · 테스트판","원소전투 스킬(E)은 현재 캐릭터를 따라다니는 영역을 생성합니다. 일반·강공·낙하 명중과 스킬·폭발 명중이 다른 형상을 발동합니다. 원소폭발(Q)은 영역을 강화·갱신하고 물 범위 피해와 정화 스택을 제공합니다. 리월 동료 2명까지 발동 간격을 각각 0.4초 줄입니다. E → Q 후 딜러로 교대; 특성 E > Q > 일반 공격."],
      ["전용 및 대체 무기","전용 5성 창(정식 이름 미확정): 테스트 90레벨 기초 공격력 674 / 치확 22.1%, 1재련 E·Q 발동 시 공격력 20%와 조건부 원소 피해 20%, 에너지 회복 및 파티 지원. 페보니우스 장창은 원충과 입자 지원, 천공의 마루는 높은 기초 공격력·원충, 식재는 공격력 확보, 천암장창은 리월 편성에서 공격력·치확 확보. 낚시 무기 어획도 원충 대안입니다."],
      ["성유물 · 주옵션","신규 Empyrean Sojourn(공식 한글명 미확정) 4세트 시험 효과: 원충 20%, 착용자 스킬·폭발 피해 25%, 각성 파티원 원소 피해 30% 조건부 지원. 왕실의 의식 4세트 대체 가능(파티 내 중복 주의). 시계 원충 또는 공격력%, 성배 공격력% 또는 물 원소 피해, 왕관 치확/치피 또는 공격력%."],
      ["예상 파티 및 대체","호두 / 야란 / 평말 / 종려: 지속 물 부착·증발·보호막. 소 / 한운 / 파루잔 / 평말: 낙하 피해 지원과 바람 버프. 감우 / 신학 / 에스코피에 / 평말: 빙결·얼음 피해 지원이나 빙결 면역 적에는 효율 확인. 명함에서는 정화 스택 공유가 각성 동료 한정이라 비리월 딜러에게 같은 효율을 기대하면 안 됩니다."],
      ["필수·종결 스탯 (임시)","세 가지 형상을 6초 내 발동하거나 Q 사용 시 10초 동안 버프가 유지됩니다. 테스트 기준 전투 중 공격력 2,500에서 원소 피해 지원 상한 40% 도달(100당 1.6%). 페보니우스 기준 비전투 공격력 1,700~1,900, 원충 150~165%, 치확 60~75%, 치피 155~180%는 참고 세팅이지 필수·종결 확정값이 아닙니다. 원소폭발 매 회전 사용 → 전투 중 공격력 2,500 → 치확/치피 순서로 점검합니다. HP는 주요 버프 기준이 아닙니다."],
      ["육성 재료 · 테스트 자료","돌파 후보: 순수한 청금석 1/9/9/6, 유리백합 168, 견고한/날카로운/역전의 화살촉 18/30/36, 신규 보스 재료 46, 모라 420,000. 특성 하나 1→10: 근면 책 3/21/38, 화살촉 6/22/31, 신규 주간 보스 재료 6, 지식의 왕관 1, 모라 1,652,500. 출시 전 재료 변경 가능하며 신규 보스 획득처와 확정 수량은 공식 안내 후 확인합니다."],
      ["운명의 자리 · 테스트판","1돌 정화 피해·공격력 강화, 2돌 정화 피해가 기존의 150%로 증가하고 비각성 동료에게도 스택 공유, 3돌 E 레벨 +3, 4돌 형상 발동 시 방어력 감소 30%, 5돌 Q 레벨 +3, 6돌 정화 직후 파티원 치피 100% 및 평말의 제한적 물 원소 일반 공격 강화. 정식 수치 확인 전 돌파 추천은 보류합니다."]
    ],
    links:[
      {label:"공식 한국어 캐릭터 소개 · 평말",url:"https://www.youtube.com/watch?v=QcNnZ5Z0KDI"},
      {label:"비공식 테스트 기반 스킬·돌파·재료",url:"https://www.icy-veins.com/genshin-impact/pingmo-profile-talents-constellations"},
      {label:"비공식 무기·성유물·스탯 분석",url:"https://www.icy-veins.com/genshin-impact/pingmo-guide-best-builds"},
      {label:"출시 전 파티 분석 · 12월 28일",url:"https://www.icy-veins.com/genshin-impact/pingmo-team-guide"},
      {label:"호두 조합 테스트 시연 보도 · 12월 26일",url:"https://gamesandchill.com/en/leaks/genshin-impact-7-4-leak-pairs-hu-tao-and-yelan-with-pingmo-and-zhongli/"}
    ]
  }
];

// 2026-12-28: official reveals and separate watch-list candidates.
const previewPortrait=(file,url,credit="공식 한국어 공개 영상 썸네일")=>({src:"./images/preview-tiers/"+file,credit,url});
const previewTeam=(names,roles)=>names.map((name,i)=>({name,role:roles[i]}));
const previewLink=(label,url)=>({label,url});
const qingUrl="https://www.youtube.com/watch?v=uEKlrD_gsik";
prereleaseTiers["원신"].push({
 name:"청평",rarity:4,path:"법구",element:"얼음",typeIcons:{},speculativeTypes:["path"],tier:null,roles:["서브 딜러","서포터"],
 meta:"7.4 해등절 출시 예상 · 2027년 1월 27일경 · 등급/무기 테스트판",role:"서브 딜러 / 버퍼 · 리월 각성",
 portrait:previewPortrait("qingping.webp",qingUrl),
 why:"바둑을 두는 리월의 기사입니다. 공식 소개로 외형이 공개됐으며, 테스트에서는 얼음 법구 4성으로 바둑판 안에서 아군 공격에 반응해 백돌과 버프를 만드는 대기형 지원 캐릭터입니다.",
 evidence:"공식 12월 22일 소개와 7.4 베타 해설을 비교했습니다. 정식 희귀도, 기원 일정은 미확정이며 해등절 무료 선택 가능성도 아직 확정되지 않았습니다.",
 revisit:"백돌 생성 간격, 각성 조건, 명함/6돌 비교 및 나선비경에서 파티 기여도 확인.",
 party:previewTeam(["소","평말","청평","한운"],["낙하 딜러","피해 지원","각성 / 서브 딜러","낙하 지원 / 회복"]),partyNote:"리월 각성 낙하 공격 조합. 호두·야란·청평·종려 또는 감우·청평·향릉·베넷도 후보이며 반응 유지 여부를 확인해야 합니다.",
 previewBuild:[
 ["스킬 · 테스트판","E로 19×19 바둑판을 생성하고 영역 내 공격에 반응해 백돌을 놓습니다. 백돌 4개로 얼음 피해를 발동하며, 무작위 공격 관련 버프를 쌓습니다. Q는 바둑판 효과와 백돌 생성을 지원합니다. E 우선, Q 다음, 일반 공격 후순위."],
 ["추천 무기","페보니우스 비전: 팀 원소 에너지 지원과 본인 원충. 음유시인의 악장은 개인 피해, 만국 항해용해도 등 제작 무기는 대체 후보입니다. 팀 원소 폭발이 끊기는 경우 원충을 우선합니다."],
 ["성유물","신규 Empyrean Sojourn(공식 한글명 미정) 4세트는 각성 파티 피해 지원, 황금 극단 4세트는 대기 중 E 피해 강화 대안. 시간의 모래 원충/공격력%, 성배 얼음 피해, 왕관 치확/치피."],
 ["스탯 · 육성","원충을 매 회전 Q에 필요한 만큼 확보한 뒤 치확·치피·공격력을 챙깁니다. 출시에 따른 최종 수치는 보류. 테스트 재료: 서늘한 빙옥 1/9/9/6, 침옥 168, 신병/사관/위관 휘장 18/30/36, 신규 보스 46, 모라 420,000. 특성 하나: 번영 책 3/21/38, 휘장 6/22/31, 신규 주간 보스 6, 왕관 1, 모라 1,652,500."],
 ["추가 능력","각성 조합에서 치확·피해·원충 버프 공유가 핵심입니다. 운명의 자리별 효과와 계수는 테스트판 변경 여부를 확인 후 확정합니다."]
 ],
 links:[previewLink("공식 한국 소개",qingUrl),previewLink("테스트 스킬·재료·돌파","https://www.icy-veins.com/genshin-impact/qingping-profile-talents-constellations"),previewLink("테스트 장비","https://www.icy-veins.com/genshin-impact/qingping-guide-best-builds"),previewLink("테스트 파티","https://www.icy-veins.com/genshin-impact/qingping-team-guide")]
});
const giRumor="https://www.fmkorea.com/10683104327",giRoadmap="https://www.gamsgo.com/ko/blog/genshin-7-5-banner",giUnknown="https://namu.moe/w/원신/업데이트";
function watchGenshin({name,art,artUrl,credit,element="미정",role,why,meta,links=[],party,partyNote}){
 return {name,watchOnly:true,tier:null,path:"미정",element,typeIcons:{},speculativeTypes:element==="미정"?[]:["element"],roles:[],meta,role,why,
  portrait:previewPortrait(art||"unrevealed.svg",artUrl||giRumor,credit||"공식 외형 미확인 · 대체 아이콘"),
  evidence:"향후 플레이어블 출시 여부·버전·전투 정보는 공식 확정되지 않았습니다. 공식 스토리 등장과 유출 루머는 별개입니다.",
  revisit:"공식 캐릭터 발표 및 실제 테스트 자료 공개 시 무기, 원소, 스킬, 재료, 파티를 검증합니다.",
  ...(party?{party,partyNote,partyStatus:"가설 · 미검증"}:{partyPending:"스킬 구조와 파티 조건 미공개. 확정 근거가 생기기 전에는 추천 파티를 제시하지 않습니다."}),
  previewBuild:[["무기·원소","무기 미정. "+(element==="미정"?"원소 미정.":element+" 원소설은 비공식 정보입니다.")],["스킬·성유물·육성","정식 전투 정보와 테스트 데이터가 없어 장비·스탯·재료 추천을 보류합니다."]],
  links:[...links,previewLink("후속 버전 소문 · 일정 미확정",giRumor),previewLink("출시 후보 분석",giRoadmap)]};
}
prereleaseTiers["원신"].push(
 watchGenshin({name:"노이",art:"noy.webp",artUrl:"https://www.youtube.com/watch?v=bvnc0HKUfig",credit:"원신 공식 스네즈나야 소개 (기존 모습)",element:"바람",role:"메인 딜러 / 지원 가능성 · 비공식",meta:"스토리 등장 확인 · 7.5/7.6 출시설",why:"공식 스네즈나야 소개에 등장합니다. 비공식 자료에서 바람 원소와 두 가지 운용 방식이 거론되지만 버전과 실제 역할은 미확정입니다.",links:[previewLink("공식 노이 소개","https://www.youtube.com/watch?v=bvnc0HKUfig")]}),
 watchGenshin({name:"K.K.",role:"메인 딜러설 · 미확정",meta:"7.5/7.6 출시설 · 외형 미공개",why:"후속 캐릭터 후보로 거론되지만 최신 공식 외형, 무기, 원소, 스킬은 확인되지 않았습니다. 구 디자인을 출시 이미지로 사용하지 않습니다."}),
 watchGenshin({name:"엔죠",art:"enjou.webp",artUrl:"https://x.com/GenshinImpact/status/1768126019700236398",credit:"2024 공식 화이트데이 일러스트 · 기존 심연 봉독자 모습",role:"미정 · NPC의 플레이어블 출시설",meta:"7.6 출시설 · 4성설 미확정",why:"연하궁에서 만났던 심연 교단의 엔죠입니다. 공식 기존 모습은 공개됐으나 인간형 신캐 디자인과 전투 원소는 미확정입니다.",links:[previewLink("공식 기존 등장 영상","https://www.youtube.com/watch?v=Jy2ue6lBY5Q"),previewLink("공식 이벤트 일러스트 보도","https://www.siliconera.com/enjou-appears-in-genshin-impact-white-day-2024-artwork/")]}),
 watchGenshin({name:"폴라",role:"서포터설 · 미확정",meta:"후속 버전 출시설 · 외형 미공개",why:"공주로 언급되는 비공식 후보입니다. K.K.·노이와 조합된다는 소문은 있으나 스킬과 파티 조건이 공개되지 않았습니다."}),
 watchGenshin({name:"데인슬레이프",art:"dain.webp",artUrl:"https://www.hoyolab.com/article/79100",credit:"기존 데인슬레이프 공개 일러스트 (일본어 소개 재게시)",role:"미정 · 기존 스토리 인물",meta:"7.x 후반 출시설 · 정확한 일정 미정",why:"가지의 수호자 데인슬레이프입니다. 공식적으로 오래전부터 등장했지만 이후 플레이어블 전투 정보와 원소·무기는 아직 확인되지 않았습니다.",links:[previewLink("공식 성우 공개","https://www.hoyolab.com/article/79100"),previewLink("후속 버전 관찰","https://namu.moe/w/원신/업데이트")]} )
);

const wuwaRoadmap="https://www.gamsgo.com/ko/blog/wuwa-simulsys-preview";
const wuwaPv="https://www.youtube.com/watch?v=cZp_pTUPUNw";
function wuwaFuture({name,file,video,caption,slot,path="미정",element="미정",why,party,partyNote}){
 const url="https://www.youtube.com/watch?v="+video;
 return {name,watchOnly:true,tier:null,path,element,typeIcons:{},speculativeTypes:[...(path!=="미정"?["path"]:[]),...(element!=="미정"?["element"]:[])],roles:[],meta:"신 연방 PV 외형 공개 · "+slot+" (공식 플레이어블 일정 미확정)",role:"전투 역할 미확정",portrait:previewPortrait(file+".webp",url,"쿠로게임즈 공식 한국 소개 영상 · 플레이어블 출시 일정 미확정"),
 why:caption+" — "+why,evidence:"2026년 11월 18일 공식 일러스트·영상 확인. 4.x 출시 순서, 등급과 전투 기능은 정식 발표 전까지 바뀔 수 있습니다.",revisit:"개별 공명자 공식 소개에서 무기·속성·스킬과 공명 체인, 전용 무기 및 주 에코를 확인합니다.",
 ...(party?{party,partyNote,partyStatus:"가설 · 미검증"}:{partyPending:"전투 기믹과 공명 모드가 미공개이므로 정확한 파티 추천은 보류합니다."}),
 previewBuild:[["무기 · 속성", (path==="미정"?"무기 미정":path+"설 (비공식)")+" / "+(element==="미정"?"속성 미정":element+"설 (비공식)")],["스킬 · 에코 · 육성","공식 정보 미공개. 전용 무기·공명 효율·치확·치피·주 에코·화음 세트는 성능 자료 공개 후 반영합니다."]],
 links:[previewLink("공식 캐릭터 소개",url),previewLink("공식 신 연방 PV",wuwaPv),previewLink("4.x 비공식 로드맵",wuwaRoadmap)]};
}
prereleaseTiers["명조"].push(
 wuwaFuture({name:"I.YA",file:"iya",video:"oh-2B6mQSm8",caption:"UFO와 순진",slot:"4.2 출시설",path:"증폭기",element:"회절",why:"신 연방 공식 이미지가 공개된 공명자입니다. 회절 증폭기설이 있으나 실제 역할이나 공명 모드는 아직 확인되지 않았습니다."}),
 wuwaFuture({name:"고르디아",file:"gordia",video:"6axOehpKjdo",caption:"침묵과 서슬",slot:"4.2 출시설",why:"군복풍 디자인과 독특한 장비를 든 공식 모습이 공개되었습니다. 외형상의 장비가 실제 무기 분류라는 근거는 없습니다."}),
 wuwaFuture({name:"시뮤시스",file:"simulsys",video:"I4GrsH-S-zA",caption:"썩은 뼈와 낡은 꿈",slot:"4.3 출시설",element:"인멸",why:"인멸·에코 피해 중심 딜러라는 비공식 전망이 있으나 무기와 스킬 계수는 확인되지 않았습니다.",party:previewTeam(["시뮤시스","구원","파수인"],["에코 딜러 가설","에코 지원 후보","회복 / 버프 후보"]),partyNote:"에코 피해 딜러설이 맞을 경우의 가설입니다. 실제 테스트나 파티 추천으로 확정된 조합은 아닙니다."}),
 wuwaFuture({name:"에이프릴",file:"april",video:"BY5iJroHYCk",caption:"진실과 허상",slot:"4.3 출시설",why:"신 연방 공명자 7인 중 한 명으로 공식 소개됐습니다. 희귀도, 속성, 전투 기능은 별도 발표되지 않았습니다."})
);
const lucielPreview=prereleaseTiers["명조"].find(c=>c.name==="루시엘");
Object.assign(lucielPreview,{
 meta:"4.0 후반 · 2027년 1월 14일 예정 · 회절 / 권총",typeIcons:{},
 why:"회복과 파티 피해 지원을 한 자리에서 맡는 조화 대응 공명자입니다. 공명 스킬로 이동·회복 후 흑석 영역에서 모비 주니어에 탑승해 협동 공격과 피해 지원을 수행합니다.",
 party:previewTeam(["에이메스","안나","루시엘"],["주력 딜러","조화 / 일반 공격 지원","회복 / 버퍼"]),
 partyNote:"에이메스·안나 조합의 기존 모니에 자리를 바꾸는 비교 후보입니다. 방어 무시 피해와 조화 모드를 확인하세요.",
 previewBuild:[["핵심 스킬","공명 스킬로 파티 회복, 흑석 영역에서 모비 주니어와 협동 공격. HP 소모 및 빚어낸 심장·모비 주니어의 지킴으로 운용합니다. 공명 회로와 공명 해방 중심으로 확인."],["추천 무기","전용 5성 권총 미야오. 화려한 악곡은 공명 효율과 회전 유지용 대체 무기입니다."],["주 에코 · 화음 세트","회복/공명 효율 기반 서포트 세트와 새 조화 지원 효과를 비교합니다. 4코 치료 효과 또는 HP%, 3코 공명 효율 2개, 1코 HP% 후보. 테스트 빌드의 메인 에코 효과는 출시 후 확인합니다."],["스탯","테스트판 공명 효율 250~260% 목표. 260%에서 조건부 공격력 버프 최대치에 접근하며, HP와 치료 효과도 점검합니다. 발동 조건이지 무조건 종결 스탯은 아닙니다."],["육성","정식 재료 표와 주 에코, 스킬 레벨별 수치를 출시 후 확인합니다."]],
 links:[...lucielPreview.links,previewLink("루시엘 스킬/공명 체인","https://wuwabase.com/database/characters/lucielle/"),previewLink("테스트 공명 효율 및 장비","https://tradee.gg/ko/blog/wuthering-waves/lucielle-build-guide")]
});

const cecOfficial="https://zenless.hoyoverse.com/ko-kr/character?id=167498";
const hugOfficial="https://zenless.hoyoverse.com/ko-kr/character?id=167500";
const cecBeta="https://zzz.gachabase.net/agents/1671/1671/beta?lang=en";
const hugBeta="https://zzz.gachabase.net/agents/1691/1691/beta?lang=en";
prereleaseTiers["젠레스 존 제로"].push(
 {name:"세실리아 로레이",rarity:"S",path:"지원",element:"바람",typeIcons:{path:"./images/preview-tiers/icons/zzz-support.webp",element:"./images/preview-tiers/icons/zzz-wind.webp"},tier:null,roles:["서포터","서브 딜러"],meta:"3.5 전반 · 1월 13일 업데이트 후 ~ 2월 3일 12:59 KST · v3.5.3 테스트",role:"공격형 지원 / 대기 중 협동 공격",portrait:previewPortrait("cecilia.webp",cecBeta,"HoYoverse 게임 일러스트 · Gachabase 테스트"),
 why:"로스캘리퍼 완공 기념일 무대에 돌아오는 전설의 가수입니다. 공식 방송에서 바람·지원, 강공 에이전트와의 시너지, 파티 피해 지원, 그로기 약화 배율 증가와 에테르 장막 발동이 공개되었습니다. 테스트판의 초기 치확 기반 공격력 지원 수치는 변경될 수 있습니다.",
 evidence:"공식 프로필과 v3.5.3 D21468887 데이터를 대조했습니다. ZZZ Analytics에 3.5.3 초기 시연 기록이 있으나 출시 전 조건이라 확정 티어는 보류합니다.",revisit:"12월 30일 방송에서 변조 기간과 전용 W-엔진 이름을 확인했습니다. 출시판 효과 수치, 치확 기준 및 세베리안 조합의 실전 성능은 출시 후 검증합니다.",
 party:previewTeam(["세베리안","록시","세실리아 로레이"],["강공 메인 딜러","격파 지원","공격력 / 피해 지원"]),partyNote:"바람 강공 중심. 노르마로 격파 자리를 바꾸거나 시그리드·록시·세실리아도 비교 후보입니다.",
 previewBuild:[["핵심 스킬 · 최신 테스트","v3.5.3 기준 기본 공격력 지원 200, 초기 치확 50% 초과 1%p당 공격력 지원 20 추가(추가 최대 1,000). 추가 능력은 강공 또는 같은 진영 동료가 필요하며 강화 특수 스킬 명중으로 그로기 피해 배율 +20%/50초. 바람 관련 상태 유지 및 비바람 다음 동료의 오염 속성 전환 지원."],["W-엔진","공식 공개 S급 전용 푸른 마음속 진주, A급 지원 W-엔진 만점짜리 관객(이벤트 보상). 테스트판 치확 기반 효과와 호전적인 꽝꽝이 등 대체 엔진은 출시 수치로 비교합니다."],["디스크","달빛 기사의 칭송 4세트(지원 E/Q 조건 파티 피해 18%) + 우드페커 일렉트로 2세트(치확 8%) 후보. 4번 치확, 5번 바람 피해/공격력%, 6번 에너지 자동 회복."],["스탯·육성","초기 치확 100%는 공격력 추가 버프 상한 조건. 핵심 스킬 → 특수 스킬 → 일반/콤보 순. 지원 인증 배지, 바람 칩과 핵심 재료는 공식 출시판 확인 후 수치 추가."],["형상 시네마","테스트 M1 바람 관련 피해 및 공격력 버프 강화, M2 모든 속성 저항 무시, M4 파티 피해 지원, M6 협동 공격 강화. 최종 수치·추천 돌파는 보류."]],
 links:[previewLink("3.5 공식 방송 정보 일람","https://game.naver.com/lounge/ZZZ/board/detail/8643093"),previewLink("공식 에이전트 프로필",cecOfficial),previewLink("3.5.3 테스트 데이터",cecBeta),previewLink("비공식 전투 비교","https://zzz.analytics.moe/wiki/agents/cecilia"),previewLink("테스트 장비/파티","https://tradee.gg/blog/zenless-zone-zero/cecilia-build-guide")]},
 {name:"휴기 허먼드",rarity:"S",path:"명파",element:"얼음",typeIcons:{path:"./images/preview-tiers/icons/zzz-rupture.webp",element:"./images/preview-tiers/icons/zzz-ice.webp"},tier:null,roles:["메인 딜러"],meta:"3.5 후반 · 2월 3일 13:00 ~ 2월 23일 15:59 KST · v3.5.3 테스트",role:"HP 기반 명파 메인 딜러",portrait:previewPortrait("hugie.webp",hugBeta,"HoYoverse 게임 일러스트 · Gachabase 테스트"),
 why:"리두 타임스 기자입니다. 공식 방송에서 HP 최대치 기반 치확 증가, 공중 공격 및 그로기 기간 궁극기 집중 공격이 공개되었습니다. HP 사용과 연격 조건, 관입 피해 수치는 테스트판 기준입니다.",
 evidence:"공식 프로필과 v3.5.3 D21468887에 기반합니다. 공개된 커뮤니티 전투 기록은 베타 4건으로 적어 정규 순위를 결정하지 않습니다.",revisit:"정식 출시 후 HP 기준, 그로기 구간 콤보 회전, W-엔진별 치확 초과 및 위험한 강습전 성능 확인.",
 party:previewTeam(["휴기 허먼드","노르마","루시아"],["명파 딜러","격파 / 콤보","관입력·HP 지원"]),partyNote:"노르마 대신 귤복복·다이아린·리카온을 비교합니다. 지원 또는 격파 동료의 추가 능력 조건을 충족하세요.",
 previewBuild:[["핵심 스킬 · 최신 테스트","HP 1당 관입력 0.1; 얼음 스킬은 방어력을 무시하는 관입 피해. 공중 연계로 콤보 저장, 강화 특수 스킬 마무리, 궁극기로 강화 콤보 획득. 지원 또는 격파/동일 진영 동료 조건 시 얼음 피해 +20%. 낮은 HP에서는 보호막·대기 회복 효과."],["추천 W-엔진","공식 공개 S급 전용 깃털에 숨긴 칼날. 테스트판 HP·치피 및 강화 특수 스킬 얼음 관입 피해 효과는 변경 가능. 이드하리 전용 엔진(HP 감소 조건), Cauldron of Clarity, Radiowave Journey 등 명파 엔진 후보."],["디스크","운규 이야기 4세트 + HP 또는 치피 2세트. 4번 치피/HP%, 5번 얼음 피해/HP%, 6번 HP%. 치확 과포화 방지."],["필수·종결 스탯","v3.5.3 테스트 초기 HP 11,500 초과 400당 치확 +2%p, 19,500에서 +40%p 상한. 초기 HP 19,500은 버프 발동 목표이지 종결 확정값이 아닙니다. HP와 관입력, 실전 치확 100% 이내, 치피 순으로 비교."],["육성","명파 인증 배지, 얼음 칩, 핵심 재료 후보 확인. 핵심 → 특수 → 콤보 순으로 투자하고 정식 출시 수치 확인."]],
 links:[previewLink("3.5 공식 방송 정보 일람","https://game.naver.com/lounge/ZZZ/board/detail/8643093"),previewLink("공식 에이전트 프로필",hugOfficial),previewLink("3.5.3 테스트 데이터",hugBeta),previewLink("베타 전투 자료","https://zzz.analytics.moe/wiki/agents/hugie"),previewLink("테스트 장비/스탯","https://www.icy-veins.com/zenless-zone-zero/hugie-guide-best-builds"),previewLink("한국어 파티 분석","https://tradee.gg/ko/blog/zenless-zone-zero/hugie-build-guide")]}
);
const kafkaPreview=prereleaseTiers["젠레스 존 제로"].find(c=>c.name==="카프카");
Object.assign(kafkaPreview,{
 typeIcons:{},role:"메인 딜러 · 이상 / 혼돈",
 party:previewTeam(["카프카","비비안","유즈하"],["전기 이상 딜러","에테르 이상 서브딜","이상 지원"]),
 partyNote:"대체 후보: 버니스·유즈하, 비비안·레미엘. 동일 적·투자 조건에서 속성 부착과 혼돈 주기를 확인합니다.",
 previewBuild:[["핵심 스킬","감전 지속 시간을 연장하고 기존 속성 이상 상태를 이용한 극성 혼돈으로 피해를 냅니다. 강화 특수 스킬 연속 사용으로 즉흥 연주 스택을 축적한 후 일반 공격 홀드."],["전용 및 대체 W-엔진","거미가 남긴 악장(공식 전용)은 2027년 1월 1일 13:00~1월 21일 15:59(한국 시간) 한정 변조 예정입니다. 감전 립글로스·우림의 식객 등 이상 엔진은 출시판에서 비교합니다."],["디스크","카오스 재즈 4세트 + 에너지 자동 회복 2세트 후보. 4번 이상 마스터리, 5번 전기 피해/관통률, 6번 에너지 자동 회복. 이상 장악력과 실제 속성 축적 속도 확인."],["스탯 및 육성","출시 전 참고 이상 마스터리 410~446, 엔진에 따라 변동. 초기 에너지 자동 회복을 이상 장악력으로 전환하므로 초기 수치와 전투 중 에너지 수급은 구분합니다. 이상 인증 배지·전기 칩·핵심 재료는 공식 출시판 확인."]],
 links:[...kafkaPreview.links,previewLink("12월 28일 공식 에이전트 메커니즘 소개","https://zenless.hoyoverse.com/en-us/news/168491"),previewLink("공식 거미가 남긴 악장 W-엔진 프리뷰","https://www.youtube.com/watch?v=f_nPlzcWFT4"),previewLink("공식 카프카 플레이 영상","https://www.youtube.com/watch?v=AToSQwNKeuQ"),previewLink("3.4 게임 데이터 (픽업 전)","https://zzz.gachabase.net/agents/1651/kafka/release?lang=en"),previewLink("사전 육성/대체 파티","https://tradee.gg/ko/blog/zenless-zone-zero/kafka-build-guide")]
});

// Only these traits/dates have been announced by the publisher. Other forecast
// values and quantitative rankings remain labeled as pre-release estimates.
const previewOfficialMetadata={
  "원신":{
    "평말":{officialTypes:["element"],publicMeta:"공식 소개 공개 · 가진낭시진군 (평 할머니)"},
    "청평":{officialTypes:["element"],publicMeta:"공식 소개 공개 · 리월의 바둑 기사"}
  },
  "스타레일":{
    "반디·끝빛":{publicMeta:"공식 캐릭터 소개 공개"},
    "실향객":{publicMeta:"공식 캐릭터 소개 공개"},
    "개척자·종말":{publicMeta:"공식 캐릭터 소개 공개"}
  },
  "명조":{
    "루시엘":{officialTypes:["path","element"],officialRarity:true,publicMeta:"4.0 후반 · 2027년 1월 14일 합류 예정"}
  },
  "젠레스 존 제로":{
    "카프카":{officialTypes:["path","element"],officialRarity:true,publicMeta:"3.4 후반 · 2027년 1월 1일 합류 예정"},
    "세실리아 로레이":{officialTypes:["path","element"],officialRarity:true,publicMeta:"3.5 전반 · 1월 13일 업데이트 후 ~ 2월 3일 12:59 KST"},
    "휴기 허먼드":{officialTypes:["path","element"],officialRarity:true,publicMeta:"3.5 후반 · 2월 3일 13:00 ~ 2월 23일 15:59 KST"}
  }
};
for(const [game,entries] of Object.entries(prereleaseTiers))for(const entry of entries){
 Object.assign(entry,previewOfficialMetadata[game]?.[entry.name]||{});
}

// 2026-12-28: watch list is intentionally separate from revealed previews.
// A rumor never qualifies for a live tier or a released character guide.
const hsrRumor="https://www.buffgo.com/blog/hsr-leak";
const hsrRumor2="https://www.playerauctions.com/honkai-star-rail-guide/news/hsr-leaks/";
const hsrPv="https://www.youtube.com/watch?v=1xrJcXMjxzs";
const wwRumor="https://www.gamsgo.com/ko/blog/wuwa-amethyst-leaks";
const zzzRumor="https://www.buffgo.com/blog/zzz-leak";
function rumorCandidate({name,meta,role="전투 역할 미정",why,links,art,portrait,path="미정",element="미정",partyPending}){
 const defaultArt=previewPortrait("unrevealed.svg",links[0].url,"신규 공식 일러스트 미확인 · 대체 아이콘");
 return {name,meta:"2026.12.28 확인 · "+meta,role,why,watchOnly:true,tier:null,path,element,typeIcons:{},speculativeTypes:[...(path!=="미정"?["path"]:[]),...(element!=="미정"?["element"]:[])],roles:[],
 portrait:portrait||art||defaultArt,
 evidence:"비공식 보도·커뮤니티 로드맵을 바탕으로 기록했습니다. 플레이어블 여부, 일정 및 전투 기능은 미확정이며 동일 유출자의 재인용일 수 있습니다.",
 revisit:"공식 캐릭터 소개·정식 버전 공지와 실제 전투 자료 확인 후 공개 예정 목록으로 이동합니다.",
 partyPending:partyPending||"전투 정보가 부족하여 파티 추천은 보류합니다.",
 previewBuild:[["무기·분류·속성","확정 정보가 없습니다. 표시된 예상 분류도 변동 가능합니다."],["스킬·장비·육성","정식 계수와 장비·재료가 확인되지 않아 세팅과 종결 스탯 추천을 보류합니다."]],
 links};
}
const hsrNews=(...extra)=>[previewLink("5.x 비공식 로드맵",hsrRumor),previewLink("후속 출시설 비교",hsrRumor2),...extra];
const hsrRumorArt=file=>previewPortrait("rumor-"+file+".webp",hsrRumor,"비공식 보도에 인용된 기존 PV 이미지 · 정식 출시 일러스트 아님");
const oldHsr=(file)=>({src:"./별빛아카이브_스타레일/images/characters/"+file+".webp",credit:"기존 출시 캐릭터 아이콘 · 신규 형태 이미지 미공개",url:hsrRumor});
prereleaseTiers["스타레일"].push(
 rumorCandidate({name:"베르타 3세",meta:"5.1 출시설",why:"공개 영상에 등장한 인물로 5.1 플레이어블 후보로 거론됩니다. 폴카 카카몬드와 관련되거나 함께 출시된다는 소문이 있지만 관계와 별개 캐릭터 여부는 확정되지 않았습니다.",art:hsrRumorArt("berta"),links:hsrNews(previewLink("공식 스토리 영상",hsrPv))}),
 rumorCandidate({name:"폴카 카카몬드",meta:"5.1 동반 출시설 · 근거 약함",why:"베르타 3세와 함께 로드맵에 언급됩니다. 인물의 관계·실제 플레이어블 여부 및 전투 기믹이 불명확합니다.",links:hsrNews()}),
 rumorCandidate({name:"옵시디언",meta:"5.2 출시설",role:"지속 피해 파티 생존 지원설",why:"전략투자부 인물의 플레이어블 출시에 관한 소문입니다. 카프카 신규 형태와 지속 피해 파티를 구성한다는 가설이 있으나 확정 스킬은 없습니다.",art:hsrRumorArt("obsidian"),links:hsrNews(previewLink("공식 스토리 영상",hsrPv)),partyPending:"카프카 신규 형태와 지속 피해 조합설만 있습니다. 실제 생존 지원과 지속 피해 발동 조건은 미확인입니다."}),
 rumorCandidate({name:"카프카 신규 형태",meta:"5.2 출시설",role:"지속 피해 딜러설",why:"기존 카프카의 다른 전투 형태가 등장한다는 로드맵입니다. 지속 피해 및 종말 운명의 길과 관련된 해석이 있으나 스킬·운명의 길·속성은 확정되지 않았습니다.",art:hsrRumorArt("kafka-future"),links:hsrNews(previewLink("공식 스토리 영상",hsrPv))}),
 rumorCandidate({name:"단항 신규 형태",meta:"5.3 출시설",role:"추가 공격 딜러설",why:"기존 단항과 별개의 신규 형태가 추가된다는 소문입니다. 추가 공격 중심이라는 초기 주장이 있지만 조합과 실제 역할은 확인되지 않았습니다.",portrait:oldHsr("단항"),links:hsrNews()}),
 rumorCandidate({name:"현전",meta:"5.3 출시설 · 공식 한국어 이름 확인",role:"생존 지원설",why:"공식 한국어 영상에서 현전이라는 이름으로 등장했습니다. 신규 생존 지원 캐릭터 후보로 거론되지만 플레이어블 출시와 전투 데이터는 확인되지 않았습니다.",art:hsrRumorArt("xuan-quan"),links:hsrNews(previewLink("공식 스토리 영상",hsrPv))}),
 rumorCandidate({name:"Mar. 7th 신규 형태",meta:"5.4 출시설",why:"또 다른 Mar. 7th 형태가 초기 로드맵에서 언급됩니다. 기존 출시 형태와 구분되며 무기·속성·운명의 길은 미확정입니다.",portrait:oldHsr("Mar. 7th"),links:hsrNews()}),
 rumorCandidate({name:"스티븐 로이드",meta:"5.5~5.7 장기 출시설",why:"천재 클럽 관련 인물로 후속 플레이어블 후보에 이름이 올랐으나 정확한 순서 및 신규 전투 외형을 확인할 근거가 부족합니다.",links:hsrNews()}),
 rumorCandidate({name:"카스토리스 신규 형태",meta:"5.5~5.7 장기 출시설",why:"카스토리스의 추가 형태가 장기 로드맵에 언급됩니다. 기존 카스토리스의 스킬과 해당 신규 형태를 동일시하지 않습니다.",portrait:oldHsr("카스토리스"),links:hsrNews()}),
 rumorCandidate({name:"개척자 추가 형태",meta:"5.5~5.7 장기 출시설 · 근거 약함",why:"공식 공개된 개척자·종말과는 별개로 추가 형태가 거론되지만, 새로운 운명의 길인지조차 확인되지 않았습니다.",links:hsrNews()})
);
prereleaseTiers["명조"].push(
 {
  name:"에머시스트",rarity:5,officialRarity:true,path:"대검",element:"응결",typeIcons:{},speculativeTypes:["path","element"],roles:["메인 딜러"],tier:null,
  meta:"2026.12.29 공식 공개 · 4.1 전반 출시 예상 (정확한 일정 미정)",role:"메인 딜러 예상 · 조화 유지 / 일반 공격",
  portrait:previewPortrait("amethyst.webp","https://x.com/WW_KR_Official/status/2137746679608881301","쿠로게임즈 공식 5성 공개 일러스트 (Sportskeeda 재게시 이미지)"),
  why:"공식 소개에서는 현과 결정체로 공명을 수용하거나 방출하는 동시에 제어·소멸시키고, 에너지의 순환을 다루는 존재로 묘사됩니다. 정체와 목적은 아직 공개되지 않았습니다. 대검·응결, 두 형태 전환 및 공격 재현은 비공식 전망이므로 실제 전투 방식과 구분합니다.",
  evidence:"12월 29일 공식 한국어 소개 및 5성 일러스트를 확인했습니다. 무기·속성·스킬·파티는 공개 전 커뮤니티 자료를 교차 확인한 예상이며 정식 테스트 계수와 클리어 기록이 없습니다. 정확한 출시일과 티어는 보류합니다.",
  revisit:"공식 공명자 아카이브, 4.1 특별 방송과 공개 테스트에서 실제 무기·속성·공명 모드, 스킬 수치·공명 체인, 무기·에코·육성 재료 및 파티 기여도를 다시 확인합니다.",
  party:previewTeam(["에머시스트","안나","루시엘"],["일반 공격 딜러 예상","조화 / 일반 공격 지원","회복 / 버퍼"]),
  partyStatus:"가설 · 미검증",partyNote:"조화 유지·일반 공격 중심이라는 비공식 전망이 맞을 경우의 후보입니다. 루시엘 역시 출시 예정이며 반주 스킬 연계 및 버프 적용 조건은 검증이 필요합니다.",
  previewBuild:[["공식 소개","5성 공명자 에머시스트(Amethyst)의 이름과 외형이 공개됐습니다. 공명을 제한·해방하는 힘과 에너지의 순환이 소개의 핵심입니다. 스토리 해석과 전투 성능은 별개입니다."],["예상 스킬","비공식 자료에서 두 형태 전환, 분신이 앞선 공격을 재현하는 구조, 반주 스킬 재발동 가능성이 거론됩니다. 스킬명·계수·조건과 지속 시간은 확정되지 않았습니다."],["무기·에코","대검·응결 및 일반 공격 피해 조합이 예상되지만 전용 무기, 주 에코, 화음 이펙트는 미공개입니다. 공식 성능 확인 전 특정 장비를 확정 추천하지 않습니다."],["목표 스탯·육성","치명타 확률/피해 및 공명 효율 등 실제 요구 능력치는 스킬 계수와 회전 조건 확인 후 정합니다. 돌파·공명 사슬·재료도 공식 데이터 공개 이후 추가합니다."]],
  links:[previewLink("공식 한국어 공개 · 명조 X","https://x.com/WW_KR_Official/status/2137746679608881301"),previewLink("공식 한국어 라운지 안내","https://game.naver.com/lounge/WutheringWaves/temp/365861"),previewLink("공식 공명자 소개 보도 및 일러스트","https://hindi3.sportskeeda.com/esports/wuthering-waves-4-1-drip-marketing-reveals-amethyst-upcoming-playable-character"),previewLink("비공식 4.1 사전 전투 전망","https://www.gamsgo.com/ko/blog/wuthering-waves-4-1-banner")]
 },
 {
  name:"케언",rarity:5,officialRarity:true,path:"권갑",element:"기류",typeIcons:{},speculativeTypes:["path","element"],roles:["메인 딜러"],tier:null,
  meta:"2026.12.30 공식 공개 · 4.1 후반 출시 예상 (정확한 일정 미정)",role:"메인 딜러 예상 · 전투 방식 미확정",
  portrait:previewPortrait("cairn.webp","https://x.com/WW_KR_Official/status/2138107820759285957","쿠로게임즈 공식 5성 공개 일러스트 · 한국어 X"),
  why:"신 연방 변두리에서 죗값을 치르지 않은 이들을 추적하는 가면 쓴 사냥꾼입니다. 5성 공명자 이름과 일러스트가 공식 공개되었습니다. 최근 비공식 자료는 기류·권갑, 두 전투 상태 및 조화 관련 기믹을 거론하지만, 에코 피해·인멸이라는 초기 전망과도 상충하여 실제 역할은 미정입니다.",
  evidence:"12월 30일 12시 한국 공식 소개 이미지의 별 5개 및 이름을 확인했습니다. 권갑·기류는 최근 비공식 전망이며, 4.1 후반 일정과 조화 또는 에코 피해 기믹은 정식 확인 전입니다. 비교 가능한 실전 기록이 없어 티어는 평가 보류합니다.",
  revisit:"공명자 아카이브와 4.1 특별 방송에서 무기·속성, 공명 모드, 실제 스킬 및 계수, 주 에코·화음·전용 무기, 파티 기여도를 검증합니다.",
  party:previewTeam(["케언","안나","루시엘"],["주력 딜러 가설","조화 지원 후보","회복 / 버퍼 후보"]),
  partyStatus:"가설 · 미검증",partyNote:"조화 유지 중심 키트일 경우 비교할 후보입니다. 조화 파괴 또는 에코 중심이라면 다른 조합이 필요할 수 있습니다. 출시 전 파티를 근거로 선투자를 권장하지 않습니다.",
  previewBuild:[["공식 소개","케언(Cairn)은 가면으로 신분과 외모를 숨긴 채 죄인을 뒤쫓는 사냥꾼으로 소개됐습니다. 공식 일러스트에 5성 표시가 있습니다."],["예상 스킬","비공식 자료는 청색·적색 상태 전환과 조화 시스템 연계를 언급합니다. 에코 어빌리티 피해 중심설도 있으나 상충하는 자료가 있어 구체적인 효과·계수·사용 순서를 확정하지 않습니다."],["무기·에코","권갑·기류가 최근 전망입니다. 전용 무기와 신규 에코 및 화음 효과는 미공개입니다. 피해 유형이 확정되기 전 기존 무기·에코를 준비할 필요는 없습니다."],["스탯·육성","공격력 또는 다른 능력치 계수, 치확·치피와 공명 효율 요구값 및 돌파 재료는 미확정입니다. 실제 스킬 기준으로 육성 우선순위와 목표 스탯을 산정할 예정입니다."]],
  links:[previewLink("공식 한국어 공개 · 명조 X","https://x.com/WW_KR_Official/status/2138107820759285957"),previewLink("공식 한국어 라운지 안내","https://game.naver.com/lounge/WutheringWaves/temp/366013"),previewLink("비공식 파티·전투 전망","https://www.gamsgo.com/ko/blog/wuthering-waves-4-1-banner"),previewLink("상충하는 초기·최신 유출 비교","https://www.buffgo.com/blog/wuwa-leaks")]
 },
 rumorCandidate({name:"산화 신규 형태",meta:"후속 버전 출시설 · 근거 약함",why:"기존 산화의 별도 형태가 등장한다는 장기 소문입니다. 공식 소개 및 새 캐릭터의 전투 정보는 아직 확인되지 않았습니다.",links:[previewLink("비공식 픽업 전망","https://www.gamsgo.com/ko/blog/%EB%AA%85%EC%A1%B0-%ED%94%BD%EC%97%85-%EC%9C%A0%EC%B6%9C")]}),
 rumorCandidate({name:"카카루 신규 형태",meta:"후속 버전 출시설 · 근거 약함",why:"기존 카카루의 신규 형태를 거론하는 로드맵입니다. 버전과 신규 무기, 속성, 역할 모두 미정입니다.",links:[previewLink("비공식 픽업 전망","https://www.gamsgo.com/ko/blog/%EB%AA%85%EC%A1%B0-%ED%94%BD%EC%97%85-%EC%9C%A0%EC%B6%9C")]})
);
// 2026-12-30 official lore PV character reveal. Story art is not a playable-agent announcement.
const zzzLorePv="https://www.youtube.com/watch?v=y7pSlvLGSKw";
const zzzLoreKr="https://game.naver.com/lounge/ZZZ/board/detail/8643251";
const zzzLoreEn="https://www.hoyolab.com/article/47993426";
const zzzLoreCast = [
  [
    "애슐리 드라그나드",
    "ashley",
    "Ashley Dragnard",
    "01",
    "크레타 공동",
    "샛별이 추락한 날",
    "회색 머리와 뿔, 붉은색 기계 장식이 특징인 인물입니다."
  ],
  [
    "메로우 라멘티아",
    "merrow",
    "Merrow Lamentia",
    "02",
    "렘니안 공동",
    "광신과 환영의 바다에 잠겨",
    "푸른 머리와 물방울·바다를 연상시키는 색감의 인물입니다."
  ],
  [
    "로스비타 페로",
    "rosvita",
    "Rosvita Perrault",
    "03",
    "솔로브 공동",
    "만령에 바치는 만가",
    "붉은 머리와 날카로운 붉은 장식이 강조된 인물입니다."
  ],
  [
    "하이드 가드너",
    "hyde",
    "Hyde Gardener",
    "04",
    "파파고 공동",
    "아득한 옛날의 메아리",
    "짙은 청색 머리와 안경, 흰색 의상 차림의 인물입니다."
  ],
  [
    "리오시아 알프헤임",
    "lyosia",
    "Lyosia Alfheim",
    "05",
    "푸르세나스 공동",
    "하얀 성의 ■■",
    "은빛 머리와 푸른빛 결정 모티프가 두드러지는 인물입니다."
  ],
  [
    "레오나 녹투아",
    "leona",
    "Leona Noctua",
    "06",
    "하이브 로드 공동",
    "■■한 하늘의 탑",
    "밝은 머리와 안경, 노란색 기계 모티프가 강조된 인물입니다."
  ],
  [
    "릴리스 앤티홉",
    "lilith",
    "Lilith Antyhope",
    "07",
    "하와라 공동",
    "■■■■의 낙원",
    "보라색 머리와 뿔, 분홍색·검은색 장식이 특징인 인물입니다."
  ],
  [
    "Ghost",
    "ghost",
    "Ghost",
    "?!&??*",
    "옛 도시 재건 계획",
    "E■■OR%##$?",
    "PV에서 계획을 다루는 인물로, Fairy·Youkai·Jinni와 함께 언급되는 네 AI 중 하나입니다. 새로 공개된 사람 형태가 실제 전투 캐릭터가 될지는 미확정입니다."
  ]
];
prereleaseTiers["젠레스 존 제로"].push(...zzzLoreCast.map(([name,slug,english,episode,hollow,title,visual])=>({
 name,watchOnly:true,officialStory:true,tier:null,path:"미정",element:"미정",roles:[],typeIcons:{},speculativeTypes:[],
 meta:"2026.12.30 공식 세계관 PV · Episode_"+episode+" · 출시 미확정",
 role:"전투 역할 미정 · "+hollow,
 portrait:previewPortrait("zzz-pv-"+slug+".webp",zzzLoreKr,"HoYoverse 공식 한국어 PV 캐릭터 공개 이미지"),
 why:english+" · "+hollow+" / "+title+". "+visual+" 공개 이미지의 색감이나 외형은 전투 속성 및 특성의 확정 근거가 아닙니다.",
 evidence:"3.5 특별 방송에서 공개된 「옛 도시 재건 계획」 및 한국 공식 캐릭터 공개 자료에서 이름·외형·에피소드가 확인됐습니다. 공개 순서는 픽업 순서를 의미하지 않으며 출시 버전·플레이어블 여부·등급·스킬은 공개되지 않았습니다. 개발 중 디자인으로 변경 가능성이 있습니다.",
 revisit:"개별 에이전트 공식 소개와 픽업 일정이 공개되면 이 목록에서 정식 출시 예정 카드로 이동하고 특성·속성·스킬·장비와 파티를 검증합니다.",
 partyPending:"전투 기믹과 파티 조건이 공개되지 않았으므로 예상 조합을 보류합니다.",
 previewBuild:[["공식 공개","Episode_"+episode+" · "+hollow+" · "+title+" / "+english],["등급·특성·속성·W-엔진","모두 미공개입니다. 캐릭터 외형에서 전투 속성이나 등급을 단정할 수 없습니다."],["스킬·디스크·스탯·육성","전투 데이터와 획득 정보가 공개되기 전에는 추천 장비·목표 스탯·육성 재료를 제시하지 않습니다."]],
 links:[previewLink("한국 공식 캐릭터 공개 (8명)",zzzLoreKr),previewLink("한국 공식 세계관 PV",zzzLorePv),previewLink("글로벌 공식 캐릭터 공개",zzzLoreEn)]
})));
const zzzNews=[previewLink("3.6~3.7 비공식 로드맵",zzzRumor),previewLink("후속 에이전트 전망","https://www.gamsgo.com/ko/blog/zzz-upcoming-banners")];
prereleaseTiers["젠레스 존 제로"].push(
 rumorCandidate({name:"미스티 (지니)",meta:"3.6 출시설",role:"대기형 지원설",why:"기존 스토리에서 등장한 AI 관련 인물입니다. 비공식 자료에서는 아군을 지원하는 특성이 거론되지만 정식 속성과 특성은 미공개입니다.",art:previewPortrait("rumor-misty.webp",zzzRumor,"비공식 보도 내 기존 스토리 이미지 · 출시 일러스트 아님"),links:[...zzzNews,previewLink("공식 스토리 자료","https://zenless.hoyoverse.com/ko-kr/news/163799")],partyPending:"선브링어와의 조합설이 있으나 정확한 지원 조건 및 대체 파티원은 미정입니다."}),
 rumorCandidate({name:"뮤니 허먼드",meta:"3.6 출시설 · 한글명 미확정",why:"휴기 허먼드와 관련된 인물로 두 캐릭터의 연계 공격 가능성이 언급됩니다. 실제 특성, 속성 및 연계 조건은 공식 미공개입니다.",links:zzzNews}),
 rumorCandidate({name:"셀레네 플린트",meta:"3.6 출시설 · 한글명 미확정",why:"플린트 공방 관련 인물로 비공식 후보 목록에 등장합니다. 정확한 출시 순서와 전투 방식은 미확정입니다.",links:zzzNews}),
 rumorCandidate({name:"렉스 플린트",meta:"3.x 후속 등장설 · 플레이어블 미확정",why:"비공식 인물 자료에서 연구원으로 소개되지만 NPC 등장과 플레이어블 출시는 별개입니다.",links:zzzNews}),
 rumorCandidate({name:"둘시 로페트",meta:"3.x 후속 등장설 · 한글명 미확정",why:"빅토리아 하우스키핑 관련 인물 자료에서 거론됩니다. 획득 가능 여부와 전투 기능은 확인되지 않았습니다.",links:zzzNews}),
 rumorCandidate({name:"나루메아",meta:"3.7 콜라보 소문 · 공식 미발표",why:"그랑블루 판타지 리링크 콜라보 및 플레이어블 등장설입니다. 다른 작품의 기존 일러스트를 공식 젠레스 존 제로 출시 이미지로 사용하지 않습니다.",links:zzzNews}),
 rumorCandidate({name:"니콜 신규 형태",meta:"장기 희망·추측 · 근거 매우 약함",why:"커뮤니티에서 S급 니콜을 기대하고 있으나 신뢰할 만한 출시 일정이나 키트 정보가 없다고 보도된 상태입니다. 확정 신캐가 아닙니다.",links:[previewLink("출시설 근거 확인",zzzRumor)]})
);
