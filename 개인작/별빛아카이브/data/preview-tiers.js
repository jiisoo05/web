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
      ["필수·종결 스탯 (임시)","테스트 기준 전투 중 공격력 2,500에서 원소 피해 지원 상한 40% 도달(100당 1.6%). 페보니우스 기준 비전투 공격력 1,700~1,900, 원충 150~165%, 치확 60~75%, 치피 155~180%는 참고 세팅이지 필수·종결 확정값이 아닙니다. 원소폭발 매 회전 사용 → 전투 중 공격력 2,500 → 치확/치피 순서로 점검합니다. HP는 주요 버프 기준이 아닙니다."],
      ["육성 재료 · 테스트 자료","돌파 후보: 순수한 청금석 1/9/9/6, 유리백합 168, 단단한/날카로운/역전의 화살촉 18/30/36, 신규 보스 재료 46, 모라 420,000. 특성 하나 1→10: 근면 책 3/21/38, 화살촉 6/22/31, 신규 주간 보스 재료 6, 지식의 왕관 1, 모라 1,652,500. 출시 전 재료 변경 가능하며 신규 보스 획득처와 확정 수량은 공식 안내 후 확인합니다."],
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
