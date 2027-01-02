// Kafka · 3.4 released 2027-01-01. Korean game data, original explanatory summaries.
const kafkaReleaseGuide = {
  "name": "카프카",
  "nameFull": "카프카",
  "id": "1651",
  "slug": "kafka",
  "role": "필드 메인 딜러 · 혼돈 지원",
  "specialty": "이상",
  "element": "전기",
  "rank": "S",
  "scaling": "이상 마스터리 · 에너지 자동 회복 · 공격력",
  "status": "출시 초기 공략 · 실전 표본 확보 중",
  "release": "3.4 후반",
  "checkedAt": "2027. 01. 01",
  "nextUpgrade": "지원/다른 이상 캐릭터를 함께 편성하고 6번 에너지 자동 회복을 챙기세요. 처음에는 아리아로 감전을 만든 뒤 레치타티보로 벼락불, 즉흥 연주 90pt마다 홀드 일반 공격, 이상이 걸린 적에게 궁극기를 사용합니다. 초기 회복 2.88은 추가 능력 상한이지 절대 필수치가 아닙니다. 전용 W-엔진이 없으면 회전과 이상 마스터리의 균형을 우선 비교하세요.",
  "weapons": [
    {
      "name": "거미가 남긴 악장",
      "id": 14165,
      "slug": "requiem-araneae",
      "rank": "S",
      "signature": true,
      "type": "전용",
      "refinement": "중첩 1",
      "order": 1,
      "acquisition": "1월 1일 13:00~1월 21일 15:59 한정 변조",
      "secondaryStat": "에너지 자동 회복 60%",
      "reason": "60레벨 기본 공격력 713. 강화 특수 스킬로 전기 피해를 줄 때 이상 마스터리 +30(30초, 3스택), 최대 중첩 시 피해 +35% 및 혼돈 피해 +15%. 에너지 회복과 핵심 추가 능력의 장악력 상한을 동시에 달성하기 좋습니다.",
      "asset": "./images/zzz/kafka/engine.webp"
    },
    {
      "name": "시류의 현자",
      "id": 14122,
      "slug": "timeweaver",
      "rank": "S",
      "signature": false,
      "type": "대체",
      "refinement": "중첩 1",
      "order": 2,
      "acquisition": "해당 엔진 신호 검색 확인",
      "secondaryStat": "공격력%",
      "reason": "혼돈을 활용하는 S급 대체 엔진입니다. 전용의 에너지 회복이 없으므로 디스크 6번 회복 및 회전 안정성을 먼저 비교하세요.",
      "asset": "zzz/weapons/14122-timeweaver.webp"
    },
    {
      "name": "감전 립글로스",
      "id": 13009,
      "slug": "electro-lip-gloss",
      "rank": "A",
      "signature": false,
      "type": "대체",
      "refinement": "중첩 5",
      "order": 3,
      "acquisition": "유료 배틀 패스 보상 후보",
      "secondaryStat": "이상 마스터리",
      "reason": "이상 마스터리 부스탯과 이상 상태 상대에게 유효한 공격력·피해 효과가 장점입니다. 유료 리두 펀드 보상이며, 전용의 추가 회복량은 얻지 못합니다.",
      "asset": "zzz/weapons/13009-electro-lip-gloss.webp"
    },
    {
      "name": "쌍둥이의 눈물",
      "id": 13008,
      "slug": "weeping-gemini",
      "rank": "A",
      "signature": false,
      "type": "대체",
      "refinement": "중첩 5",
      "order": 4,
      "acquisition": "장난감 가게 제작",
      "secondaryStat": "공격력%",
      "reason": "제작 가능한 A급으로 이상 발동을 반복하는 파티에서 이상 마스터리를 쌓습니다. 그로기 회복 시 중첩 초기화에 유의하세요.",
      "asset": "zzz/weapons/13008-weeping-gemini.webp"
    }
  ],
  "gear": {
    "mainStats": {
      "4": "이상 마스터리",
      "5": "전기 피해 보너스 > 공격력% (관통률은 리나 조합 비교)",
      "6": "에너지 자동 회복 > 공격력%"
    },
    "substats": "이상 마스터리 > 공격력% > 관통 수치 (초기 에너지 회복은 엔진·디스크에서 확보)",
    "sets": [
      {
        "name": "자유의 블루스",
        "id": 31300,
        "asset": "zzz/misc/drive-discs/31300-freedom-blues.webp",
        "pieces": 4,
        "reason": "2세트 이상 마스터리 +30, 강화 특수 스킬 적중 시 8초간 전기 이상 축적 저항 -20%. 감전을 빠르게 시작하는 파티의 기본 추천.",
        "twoPiece": [
          {
            "name": "달빛 기사의 칭송",
            "id": 33400,
            "asset": "zzz/misc/drive-discs/33400-moonlight-lullaby.webp",
            "pieces": 2,
            "reason": "2세트 에너지 자동 회복 +20%. 4세트는 지원 전용 효과이므로 카프카는 2세트만 사용합니다."
          },
          {
            "name": "스윙 재즈",
            "id": 31600,
            "asset": "zzz/misc/drive-discs/31600-swing-jazz.webp",
            "pieces": 2,
            "reason": "2세트 에너지 자동 회복 +20%. 달빛 기사의 칭송과 동일한 회복 목적입니다."
          }
        ]
      },
      {
        "name": "카오스 재즈",
        "id": 31800,
        "asset": "zzz/misc/drive-discs/31800-chaos-jazz.webp",
        "pieces": 4,
        "reason": "2세트 이상 마스터리 +30, 전기 피해 +15%. 대기 상태 및 투입 직후 5초 동안 강화 특수/지원 공격 피해 +20%인 만큼 교대 창을 이용하는 경우 비교하세요.",
        "twoPiece": [
          {
            "name": "달빛 기사의 칭송",
            "id": 33400,
            "asset": "zzz/misc/drive-discs/33400-moonlight-lullaby.webp",
            "pieces": 2,
            "reason": "2세트 에너지 자동 회복 +20%. 4세트는 지원 전용 효과이므로 카프카는 2세트만 사용합니다."
          },
          {
            "name": "스윙 재즈",
            "id": 31600,
            "asset": "zzz/misc/drive-discs/31600-swing-jazz.webp",
            "pieces": 2,
            "reason": "2세트 에너지 자동 회복 +20%. 달빛 기사의 칭송과 동일한 회복 목적입니다."
          }
        ]
      }
    ]
  },
  "statTargets": [
    {
      "stat": "에너지 자동 회복",
      "target": "2.88",
      "level": "추가 능력 최대치 발동 기준",
      "condition": "전투 전 초기 수치. 1.2 초과 0.12당 이상 장악력 +10, 최대 +140. 지원/다른 이상 편성.",
      "teamMode": "전용 60% + 6번 60% + 2세트 20%의 예"
    },
    {
      "stat": "이상 장악력",
      "target": "전투 전 기본 112 / 추가 능력 최대 +140",
      "level": "기믹 기준",
      "condition": "버프 가동 중 기준 합계 252(추가 장비 제외)"
    },
    {
      "stat": "이상 마스터리",
      "target": "4번 주옵션과 부옵션 우선",
      "level": "실전 세팅",
      "condition": "기본 168, 핵심 F 패시브 +90. 전용은 전투 중 최대 +90. 종결 수치 비교는 아직 보류."
    },
    {
      "stat": "공격력",
      "target": "전용 유무와 부옵션에 따라 비교",
      "level": "실전 세팅",
      "condition": "이상 피해를 높이되 에너지 회복·마스터리를 희생하지 않습니다."
    }
  ],
  "teams": [
    {
      "label": "혼돈 표준 추천",
      "type": "출시 초기 기믹 기반 조합",
      "members": [
        {
          "name": "카프카",
          "id": 1651,
          "role": "전기 혼돈 발동"
        },
        {
          "name": "비비안",
          "id": 1331,
          "role": "에테르 이상·장외 피해"
        },
        {
          "name": "유즈하",
          "id": 1411,
          "role": "이상 축적·공격 지원"
        }
      ],
      "reason": "비비안이 이상을 붙이고 유즈하가 축적을 보조하면 카프카는 감전과 기존 이상을 유지하며 연속 혼돈을 발동하기 쉽습니다.",
      "condition": "비비안의 잠재력 여부, 속성 저항, 이상 발동 순서를 확인하세요.",
      "names": [
        "카프카",
        "비비안",
        "유즈하"
      ]
    },
    {
      "label": "불·전기 혼돈",
      "type": "대체 조합",
      "members": [
        {
          "name": "카프카",
          "id": 1651,
          "role": "전기 이상 딜러"
        },
        {
          "name": "버니스",
          "id": 1171,
          "role": "장외 불 이상"
        },
        {
          "name": "유즈하",
          "id": 1411,
          "role": "이상 서포터"
        }
      ],
      "reason": "버니스의 장외 연소를 이용해 전기/불 혼돈을 반복합니다.",
      "condition": "비비안과 달리 불 내성 및 장외 자원 유지에 영향을 받습니다.",
      "names": [
        "카프카",
        "버니스",
        "유즈하"
      ]
    },
    {
      "label": "보유 캐릭터 활용",
      "type": "대체 조합",
      "members": [
        {
          "name": "카프카",
          "id": 1651,
          "role": "전기 이상 딜러"
        },
        {
          "name": "비비안",
          "id": 1331,
          "role": "에테르 장외 이상"
        },
        {
          "name": "니콜",
          "id": 1031,
          "role": "방어 저하·몰이"
        }
      ],
      "reason": "니콜이 짧은 디버프와 몰이를 제공해 저투자 접근성을 높입니다. 유즈하의 이상 관련 전용 버프는 대체하지 못합니다.",
      "condition": "니콜 디버프 지속 중 극성 혼돈을 넣으세요.",
      "names": [
        "카프카",
        "비비안",
        "니콜"
      ]
    }
  ],
  "skillPriority": [
    "핵심 스킬",
    "특수 스킬",
    "일반 공격 · 콤보 스킬/궁극기",
    "지원 스킬 · 회피"
  ],
  "skillPriorityDetail": "출시판 인게임 추천 순서. 명함 3연속 강화기에서 감전 전에는 아리아, 이상이 붙은 뒤에는 레치타티보를 활용합니다. 적의 공격을 피하거나 패링하면 그로기·생존에 도움이 됩니다. 최초 비교는 M0 동일 장비 조건을 기준으로 하며 정식 종결은 실전 표본 추가 후 정합니다.",
  "icon": "./images/zzz/kafka/portrait.webp",
  "portrait": "./images/zzz/kafka/portrait.webp",
  "splash": "./images/zzz/kafka/splash.webp",
  "skillIcons": [
    {
      "typeId": 0,
      "typeKo": "일반 공격",
      "moves": [
        {
          "nameKo": "일반 공격: 고통",
          "id": null
        },
        {
          "nameKo": "일반 공격: 무질서한 메아리",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-0.webp",
      "iconScope": "shared-skill-type"
    },
    {
      "typeId": 1,
      "typeKo": "특수 스킬",
      "moves": [
        {
          "nameKo": "특수 스킬: 황혼의 사냥곡",
          "id": null
        },
        {
          "nameKo": "특수 스킬: 황혼의 사냥곡·광상",
          "id": null
        },
        {
          "nameKo": "강화 특수 스킬: 황혼의 사냥곡·레치타티보",
          "id": null
        },
        {
          "nameKo": "강화 특수 스킬: 황혼의 사냥곡·아리아",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-1.webp",
      "iconScope": "shared-skill-type"
    },
    {
      "typeId": 2,
      "typeKo": "회피",
      "moves": [
        {
          "nameKo": "회피: 그림자 추격",
          "id": null
        },
        {
          "nameKo": "대시 공격: 약탈",
          "id": null
        },
        {
          "nameKo": "회피 반격: 찰나의 소멸",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-2.webp",
      "iconScope": "shared-skill-type"
    },
    {
      "typeId": 3,
      "typeKo": "콤보 스킬",
      "moves": [
        {
          "nameKo": "콤보 스킬: 달빛 협주",
          "id": null
        },
        {
          "nameKo": "궁극기: 어제에 바치는 만가",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-3.webp",
      "iconScope": "shared-skill-type"
    },
    {
      "typeId": 6,
      "typeKo": "지원 스킬",
      "moves": [
        {
          "nameKo": "빠른 지원: 다정한 손길",
          "id": null
        },
        {
          "nameKo": "패링 지원: 지배",
          "id": null
        },
        {
          "nameKo": "지원 돌격: 독백",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-6.webp",
      "iconScope": "shared-skill-type"
    },
    {
      "typeId": 5,
      "typeKo": "핵심 스킬",
      "moves": [
        {
          "nameKo": "핵심 패시브: 종말의 소나타",
          "id": null
        },
        {
          "nameKo": "추가 능력: 자비와 무관한 용서",
          "id": null
        }
      ],
      "image": "./images/zzz/kafka/skill-5.webp",
      "iconScope": "shared-skill-type"
    }
  ],
  "recommendationsUpdated": "2027-01-01",
  "sources": [
    {
      "label": "공식 3.4 후반 변조 기간",
      "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
    },
    {
      "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
      "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
    },
    {
      "label": "출시판 전용 W-엔진 데이터",
      "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
    },
    {
      "label": "공식 카프카 메커니즘",
      "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
    },
    {
      "label": "출시 초기 빌드 비교",
      "url": "https://mobalytics.gg/zzz/builds/kafka-build"
    },
    {
      "label": "육성 재료 보수적 준비량 비교",
      "url": "https://www.zzz-build.com/agents/kafka/materials"
    }
  ],
  "aliases": [
    "Kafka"
  ],
  "assetReference": {
    "name": "카프카",
    "id": "1651",
    "portraitInImagePack": "./images/zzz/kafka/portrait.webp"
  }
};
const archiveKafkaExtra = {
  "id": "1651",
  "name": "카프카",
  "state": null,
  "scope": "출시판 v3.4.0 한국어 게임 데이터. 상세 수치는 스킬 12/F, M0 기준입니다. 재료는 60레벨 보수적 준비량과 출시판 계산기 표시값이 차이 나므로 아래에서 구분합니다.",
  "skills": [
    {
      "name": "일반 공격: 고통",
      "type": "일반 공격",
      "text": "4연타 전기 공격입니다. 네 번째 마무리가 이상 상태인 적에게 닿으면 벼락불(기존 혼돈의 1% + 이상 마스터리 230%)이 터집니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-0.webp"
    },
    {
      "name": "일반 공격: 무질서한 메아리",
      "type": "일반 공격",
      "text": "즉흥 연주 90pt를 소모하는 홀드 공격입니다. 감전 상대의 감전을 3초 연장하며, 마지막 일격의 극성 혼돈은 기존 혼돈 25% + 이상 마스터리 2,800%의 피해를 가하고 기존 이상을 지우지 않습니다. 연장 최대 10초(추가 능력 활성 시 13초).",
      "note": "",
      "icon": "./images/zzz/kafka/skill-0.webp"
    },
    {
      "name": "특수 스킬: 황혼의 사냥곡",
      "type": "특수 스킬",
      "text": "짧게 눌러 전기 베기를 사용합니다. 경직 저항이 있어 일반 연계에 넣을 수 있습니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-1.webp"
    },
    {
      "name": "특수 스킬: 황혼의 사냥곡·광상",
      "type": "특수 스킬",
      "text": "에너지가 충분할 때 사냥의 서곡에 진입합니다. 일반 공격/특수 버튼으로 서로 다른 강화기를 선택하며 명함에서는 3회까지 이어집니다. 아무 강화기 없이 종료하면 에너지 20pt가 소모됩니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-1.webp"
    },
    {
      "name": "강화 특수 스킬: 황혼의 사냥곡·레치타티보",
      "type": "특수 스킬",
      "text": "사냥의 서곡 중 일반 공격 버튼을 눌러 사용합니다. 이상 상태의 적에게 끝 타격이 닿으면 기존 혼돈 15% + 이상 마스터리 2,000%의 벼락불이 발생합니다. 감전된 적에게는 즉시 새로운 속성 이상을 만들지 않습니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-1.webp"
    },
    {
      "name": "강화 특수 스킬: 황혼의 사냥곡·아리아",
      "type": "특수 스킬",
      "text": "사냥의 서곡 중 특수 버튼으로 사격합니다. 감전이 없는 적에게 이상 축적 효율이 50% 증가하므로 처음 감전을 걸거나 다시 쌓을 때 적합합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-1.webp"
    },
    {
      "name": "회피: 그림자 추격",
      "type": "회피",
      "text": "무적 대시로 공격을 피합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-2.webp"
    },
    {
      "name": "대시 공격: 약탈",
      "type": "회피",
      "text": "회피 중 일반 공격을 눌러 전기 피해를 줍니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-2.webp"
    },
    {
      "name": "회피 반격: 찰나의 소멸",
      "type": "회피",
      "text": "극한 회피 후 일반 공격으로 전기 베기를 가합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-2.webp"
    },
    {
      "name": "콤보 스킬: 달빛 협주",
      "type": "콤보 스킬",
      "text": "그로기 후 콤보 기회에 교대하여 전기 피해를 가합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-3.webp"
    },
    {
      "name": "궁극기: 어제에 바치는 만가",
      "type": "콤보 스킬",
      "text": "데시벨 최대에서 범위 전기 공격. 기존 이상 상태가 있다면 혼돈 25% + 이상 마스터리 2,800%의 극성 혼돈을 발생시키고 이상을 유지합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-3.webp"
    },
    {
      "name": "빠른 지원: 다정한 손길",
      "type": "지원 스킬",
      "text": "아군이 띄워졌을 때 교대하며 전기 베기를 합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-6.webp"
    },
    {
      "name": "패링 지원: 지배",
      "type": "지원 스킬",
      "text": "피격 직전 교대하여 공격을 막고 그로기를 쌓습니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-6.webp"
    },
    {
      "name": "지원 돌격: 독백",
      "type": "지원 스킬",
      "text": "패링 후 일반 공격으로 적을 사격하고 전기 베기로 마무리합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-6.webp"
    },
    {
      "name": "핵심 패시브: 종말의 소나타",
      "type": "핵심 스킬",
      "text": "F 기준 이상 마스터리 +90. 강화 특수 공격마다 즉흥 연주 15pt(최대 120)를 모읍니다. 이상이 걸린 적의 공격에 벼락불이 발생(적별 10초 간격, 기존 혼돈 3% + 이상 마스터리 460%)하며 인접 적에게 최대 3번 튕겨 피해가 매회 절반으로 줄어듭니다. 파티 전체 혼돈에 비그로기 약체화 배율 +35%p, 그로기 배율 135% 이하라면 135% 적용.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "추가 능력: 자비와 무관한 용서",
      "type": "핵심 스킬",
      "text": "지원 또는 다른 이상 에이전트를 편성하십시오. 감전 지속시간 +3초 및 무질서한 메아리 연장 최대 13초. 전투 진입 또는 다른 팀원의 이상 발동 시 초기 에너지 자동 회복 1.2 초과 0.12마다 이상 장악력 +10(최대 140, 30초 갱신). 2.88에서 상한에 도달합니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 화려한 옷의 광상",
      "type": "형상 시네마",
      "text": "M1: 전원의 혼돈 피해 +25%; 벼락불은 속성 저항 15% 무시, 궁극기 에너지 10 회복. 혼돈 조합에서 첫 돌파의 의미가 큽니다.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 안개 속의 악몽",
      "type": "형상 시네마",
      "text": "M2: 서곡 중 이상 마스터리 +35, 자신의 피해 +25%, 종료 뒤 20초 유지.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 비극 끝의 떨리는 소리",
      "type": "형상 시네마",
      "text": "M3: 일반·회피·지원·특수·콤보 스킬 레벨 +2.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 달그림자 아래 사냥",
      "type": "형상 시네마",
      "text": "M4: 이상과 그로기가 겹친 적에게 파티 콤보 강공격이 적중할 때 원래 혼돈의 60% 벼락불이 발생(그로기당 1회).",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 종말에 바치는 여정",
      "type": "형상 시네마",
      "text": "M5: 일반·회피·지원·특수·콤보 스킬 레벨 +2.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    },
    {
      "name": "형상 시네마: 운명이 교차하는 성",
      "type": "형상 시네마",
      "text": "M6: 서곡 연속 강화기 6회, 레치타티보와 해당 벼락불 방어력 30% 무시. 궁극기 후 6회 강화기 비용 절반, 레치타티보 축적 효율 +45%.",
      "note": "",
      "icon": "./images/zzz/kafka/skill-5.webp"
    }
  ],
  "equipment": [
    {
      "name": "거미가 남긴 악장",
      "type": "전용",
      "text": "60레벨 기본 공격력 713. 강화 특수 스킬로 전기 피해를 줄 때 이상 마스터리 +30(30초, 3스택), 최대 중첩 시 피해 +35% 및 혼돈 피해 +15%. 에너지 회복과 핵심 추가 능력의 장악력 상한을 동시에 달성하기 좋습니다.",
      "note": "1월 1일 13:00~1월 21일 15:59 한정 변조",
      "icon": "./images/zzz/kafka/engine.webp",
      "reason": "60레벨 기본 공격력 713. 강화 특수 스킬로 전기 피해를 줄 때 이상 마스터리 +30(30초, 3스택), 최대 중첩 시 피해 +35% 및 혼돈 피해 +15%. 에너지 회복과 핵심 추가 능력의 장악력 상한을 동시에 달성하기 좋습니다."
    },
    {
      "name": "시류의 현자",
      "type": "대체",
      "text": "혼돈을 활용하는 S급 대체 엔진입니다. 전용의 에너지 회복이 없으므로 디스크 6번 회복 및 회전 안정성을 먼저 비교하세요.",
      "note": "해당 엔진 신호 검색 확인",
      "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/weapons/14122-timeweaver.webp",
      "reason": "혼돈을 활용하는 S급 대체 엔진입니다. 전용의 에너지 회복이 없으므로 디스크 6번 회복 및 회전 안정성을 먼저 비교하세요."
    },
    {
      "name": "감전 립글로스",
      "type": "대체",
      "text": "이상 마스터리 부스탯과 이상 상태 상대에게 유효한 공격력·피해 효과가 장점입니다. 유료 리두 펀드 보상이며, 전용의 추가 회복량은 얻지 못합니다.",
      "note": "유료 배틀 패스 보상 후보",
      "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/weapons/13009-electro-lip-gloss.webp",
      "reason": "이상 마스터리 부스탯과 이상 상태 상대에게 유효한 공격력·피해 효과가 장점입니다. 유료 리두 펀드 보상이며, 전용의 추가 회복량은 얻지 못합니다."
    },
    {
      "name": "쌍둥이의 눈물",
      "type": "대체",
      "text": "제작 가능한 A급으로 이상 발동을 반복하는 파티에서 이상 마스터리를 쌓습니다. 그로기 회복 시 중첩 초기화에 유의하세요.",
      "note": "장난감 가게 제작",
      "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/weapons/13008-weeping-gemini.webp",
      "reason": "제작 가능한 A급으로 이상 발동을 반복하는 파티에서 이상 마스터리를 쌓습니다. 그로기 회복 시 중첩 초기화에 유의하세요."
    }
  ],
  "materials": [
    {
      "title": "에이전트 승급 · 60레벨 준비",
      "rows": [
        {
          "name": "데니",
          "count": 800000,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/currencies/10-denny.webp",
          "note": "HIA 전투 시뮬레이션 또는 각종 보상에서 획득합니다."
        },
        {
          "name": "초급 이상 휘장",
          "count": 4,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100213-basic-anomaly-certification-seal.webp",
          "note": "HIA 전투 시뮬레이션 이상 진급 재료."
        },
        {
          "name": "고급 이상 휘장",
          "count": 32,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100223-advanced-anomaly-certification-seal.webp",
          "note": "HIA 전투 시뮬레이션 이상 진급 재료."
        },
        {
          "name": "지배자 휘장",
          "count": 30,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100233-controller-certification-seal.webp",
          "note": "HIA 전투 시뮬레이션 이상 진급 재료. 일반 60레벨 보수적 준비량입니다."
        }
      ],
      "note": "출시판 데이터 계산기는 지배자 10개·데니 합계 3,305,000으로 표시됩니다. 기존 승급 5단계 및 별도 자료는 30개·총 3,705,000 데니로 안내하므로 부족하지 않게 30개를 준비하고 인게임 최종 진급 화면을 확인하세요."
    },
    {
      "title": "전투 스킬 1개 Lv.12",
      "rows": [
        {
          "name": "데니",
          "count": 500000,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/currencies/10-denny.webp",
          "note": "HIA 전투 시뮬레이션 또는 각종 보상에서 획득합니다."
        },
        {
          "name": "기본 전기충격 칩",
          "count": 5,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100113-basic-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "심화 전기충격 칩",
          "count": 15,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100123-advanced-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "특화 전기충격 칩",
          "count": 50,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100133-specialized-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "「햄스터 우리」 접근기",
          "count": 1,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100941-hamster-cage-pass.webp",
          "note": "Lv.12 최종 강화에 사용. 이벤트·리두 펀드 등의 획득처를 확인하세요."
        }
      ],
      "note": "5종 모두 강화 시 칩/접근기/데니 5배."
    },
    {
      "title": "핵심 스킬 F",
      "rows": [
        {
          "name": "데니",
          "count": 405000,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/currencies/10-denny.webp",
          "note": "HIA 전투 시뮬레이션 또는 각종 보상에서 획득합니다."
        },
        {
          "name": "골수를 탐하는 가시",
          "count": 9,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/110009-marrow-draining-thorn.webp",
          "note": "노토리우스 사냥의 해당 재료 보상을 확인하세요."
        },
        {
          "name": "고차원 데이터: 기이한 독검",
          "count": 60,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/110511-higher-dimensional-data-toxic-edge.webp",
          "note": "전문가 도전룸에서 해당 재료를 획득합니다."
        }
      ],
      "note": "명함 핵심 스킬 강화 기준."
    },
    {
      "title": "전투 스킬 5종 Lv.12 합계",
      "rows": [
        {
          "name": "데니",
          "count": 2500000,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/currencies/10-denny.webp",
          "note": "HIA 전투 시뮬레이션 또는 각종 보상에서 획득합니다."
        },
        {
          "name": "기본 전기충격 칩",
          "count": 25,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100113-basic-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "심화 전기충격 칩",
          "count": 75,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100123-advanced-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "특화 전기충격 칩",
          "count": 250,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100133-specialized-shock-chip.webp",
          "note": "HIA 전투 시뮬레이션 전기 스킬 재료."
        },
        {
          "name": "「햄스터 우리」 접근기",
          "count": 5,
          "icon": "./별빛아카이브_젠존제/별빛아카이브-젠레스존제로-이미지/zzz/misc/materials/100941-hamster-cage-pass.webp",
          "note": "Lv.12 최종 강화에 사용. 이벤트·리두 펀드 등의 획득처를 확인하세요."
        }
      ],
      "note": "레벨 경험치 주입과 W-엔진 육성은 별도입니다."
    }
  ],
  "stages": [],
  "sources": [
    {
      "label": "공식 3.4 후반 변조 기간",
      "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
    },
    {
      "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
      "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
    },
    {
      "label": "출시판 전용 W-엔진 데이터",
      "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
    },
    {
      "label": "공식 카프카 메커니즘",
      "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
    },
    {
      "label": "출시 초기 빌드 비교",
      "url": "https://mobalytics.gg/zzz/builds/kafka-build"
    },
    {
      "label": "육성 재료 보수적 준비량 비교",
      "url": "https://www.zzz-build.com/agents/kafka/materials"
    }
  ],
  "party": {
    "summary": "감전과 극성 혼돈을 반복하는 온필드 이상 딜러. 추가 능력을 위해 지원 또는 다른 이상 에이전트를 반드시 함께 고려하세요.",
    "referenceTeam": {
      "members": [
        {
          "name": "카프카",
          "id": 1651,
          "role": "전기 혼돈 발동"
        },
        {
          "name": "비비안",
          "id": 1331,
          "role": "에테르 이상·장외 피해"
        },
        {
          "name": "유즈하",
          "id": 1411,
          "role": "이상 축적·공격 지원"
        }
      ],
      "label": "출시 초기 추천 편성",
      "evidence": "기믹 기반 추천 · 실전 표본 확보 중",
      "sources": [
        {
          "label": "공식 3.4 후반 변조 기간",
          "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
        },
        {
          "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
          "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
        },
        {
          "label": "출시판 전용 W-엔진 데이터",
          "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
        },
        {
          "label": "공식 카프카 메커니즘",
          "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
        },
        {
          "label": "출시 초기 빌드 비교",
          "url": "https://mobalytics.gg/zzz/builds/kafka-build"
        },
        {
          "label": "육성 재료 보수적 준비량 비교",
          "url": "https://www.zzz-build.com/agents/kafka/materials"
        }
      ]
    },
    "groups": [
      {
        "label": "이상 축적·혼돈",
        "recommended": [
          {
            "name": "비비안",
            "id": 1331,
            "role": "에테르 이상",
            "why": "장외에서 에테르 이상 피해를 이어가고 카프카의 혼돈 발동을 보조합니다.",
            "conditions": "비비안 잠재력·적 내성에 따라 운용이 달라집니다."
          }
        ],
        "alternatives": [
          {
            "name": "버니스",
            "id": 1171,
            "role": "장외 불 이상",
            "replaces": [
              {
                "name": "비비안",
                "id": 1331,
                "role": "에테르 이상"
              }
            ],
            "preserves": [
              {
                "name": "유즈하",
                "id": 1411,
                "role": "지원"
              }
            ],
            "why": "장외 연소를 꾸준히 누적합니다.",
            "tradeoff": "비비안의 에테르 추가 피해와 잠재력 효과를 잃습니다.",
            "evidence": "조건부 대체",
            "sources": [
              {
                "label": "공식 3.4 후반 변조 기간",
                "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
              },
              {
                "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
                "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
              },
              {
                "label": "출시판 전용 W-엔진 데이터",
                "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
              },
              {
                "label": "공식 카프카 메커니즘",
                "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
              },
              {
                "label": "출시 초기 빌드 비교",
                "url": "https://mobalytics.gg/zzz/builds/kafka-build"
              },
              {
                "label": "육성 재료 보수적 준비량 비교",
                "url": "https://www.zzz-build.com/agents/kafka/materials"
              }
            ]
          }
        ],
        "notes": "현재 적의 이상 상태를 보고 강화기 선택."
      },
      {
        "label": "지원",
        "recommended": [
          {
            "name": "유즈하",
            "id": 1411,
            "role": "이상 지원",
            "why": "이상 관련 축적, 공격·피해 지원을 통해 두 딜러의 이상 주기를 돕습니다."
          }
        ],
        "alternatives": [
          {
            "name": "니콜",
            "id": 1031,
            "role": "방어 저하",
            "replaces": [
              {
                "name": "유즈하",
                "id": 1411,
                "role": "지원"
              }
            ],
            "preserves": [
              {
                "name": "비비안",
                "id": 1331,
                "role": "에테르 이상"
              }
            ],
            "why": "방어 저하와 몹몰이로 극성 혼돈을 돕습니다.",
            "tradeoff": "유즈하의 이상 전용 버프와 안정적인 지속 지원은 잃습니다.",
            "evidence": "조건부 대체",
            "sources": [
              {
                "label": "공식 3.4 후반 변조 기간",
                "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
              },
              {
                "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
                "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
              },
              {
                "label": "출시판 전용 W-엔진 데이터",
                "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
              },
              {
                "label": "공식 카프카 메커니즘",
                "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
              },
              {
                "label": "출시 초기 빌드 비교",
                "url": "https://mobalytics.gg/zzz/builds/kafka-build"
              },
              {
                "label": "육성 재료 보수적 준비량 비교",
                "url": "https://www.zzz-build.com/agents/kafka/materials"
              }
            ]
          }
        ],
        "notes": "추가 능력 지원/이상 조건 확인."
      }
    ],
    "separateLineups": [],
    "sources": [
      {
        "label": "공식 3.4 후반 변조 기간",
        "url": "https://zenless.hoyoverse.com/ko-kr/news/168538"
      },
      {
        "label": "3.4 출시판 한국어 게임 데이터(R21131851)",
        "url": "https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"
      },
      {
        "label": "출시판 전용 W-엔진 데이터",
        "url": "https://zzz.gachabase.net/w-engines/14165/requiem-araneae/release?lang=en"
      },
      {
        "label": "공식 카프카 메커니즘",
        "url": "https://zenless.hoyoverse.com/ko-kr/news/168491"
      },
      {
        "label": "출시 초기 빌드 비교",
        "url": "https://mobalytics.gg/zzz/builds/kafka-build"
      },
      {
        "label": "육성 재료 보수적 준비량 비교",
        "url": "https://www.zzz-build.com/agents/kafka/materials"
      }
    ]
  }
};
kafkaReleaseGuide.status="출시 초기 공략 · 1월 2일 공유 실전 기록 참고";
kafkaReleaseGuide.checkedAt="2027. 01. 02";
kafkaReleaseGuide.skillPriorityDetail += " 1월 2일 LaQoos 보유자 사용률: 위험한 강습전 65.1%(1/1~1/15), 시유 방어전 10.3%(12/24~1/7), 절망 강습전 10.0%(1/1~1/15); 전용 엔진 사용 87.9%. 공유 표본 모수 및 동일 투자 조건이 확인되지 않아 최초 잠정 티어를 유지합니다.";
kafkaReleaseGuide.sources.push({label:"1/2 LaQoos 공유 전투 기록 · 표본 한계",url:"https://www.laqoos.com/ko-KR/zzz/characters/1651/active"});
zzzBook.characters["카프카"]=kafkaReleaseGuide;
Object.assign(zzzBook.metadata,{count:Object.keys(zzzBook.characters).length,roster:"3.4 후반 출시 기준",checkedAt:"2027-01-01 KST"});
previewGames["젠레스 존 제로"].characters.push({"name":"카프카","id":1651,"path":"이상","element":"전기","alias":"Kafka","rarity":5,"image":"./images/zzz/kafka/portrait.webp","art":"./images/zzz/kafka/splash.webp","skills":[{"name":"고통 · 무질서한 메아리","path":"일반 공격","image":"./images/zzz/kafka/skill-0.webp"},{"name":"황혼의 사냥곡 · 황혼의 사냥곡·광상","path":"특수 스킬","image":"./images/zzz/kafka/skill-1.webp"},{"name":"그림자 추격 · 약탈","path":"회피","image":"./images/zzz/kafka/skill-2.webp"},{"name":"달빛 협주 · 어제에 바치는 만가","path":"콤보 스킬","image":"./images/zzz/kafka/skill-3.webp"},{"name":"다정한 손길 · 지배","path":"지원 스킬","image":"./images/zzz/kafka/skill-6.webp"},{"name":"종말의 소나타 · 자비와 무관한 용서","path":"핵심 스킬","image":"./images/zzz/kafka/skill-5.webp"}],"bonus":[],"tree":[]});
previewGames["젠레스 존 제로"].weapons.push({"name":"거미가 남긴 악장","image":"./images/zzz/kafka/engine.webp","path":"W-엔진","code":14165});
prereleaseTiers["젠레스 존 제로"]=prereleaseTiers["젠레스 존 제로"].filter(c=>c.name!=="카프카");
rankings["젠레스 존 제로"].rows.splice(rankings["젠레스 존 제로"].rows.findIndex(x=>x[1]===0.5),0,["카프카",0.5,"이상","전기"]);
rankings["젠레스 존 제로"].conditions["카프카"]="출시 초기 잠정 0.5 · 1/2 LaQoos 공유 기록의 보유자 사용률: 일반 강습전 65.1%, 시유 방어전 10.3%, 절망 강습전 10.0%. 집계 모수·보유율 표시 일관성·투자 조건 미확인으로 아직 티어를 바꾸지 않습니다.";
rankings["젠레스 존 제로"].links.push({label:"1/2 LaQoos 공유 전투 기록 (공식 전체 통계 아님)",url:"https://www.laqoos.com/ko-KR/zzz/characters/1651/active"},{"label":"공식 3.4 후반 변조 기간","url":"https://zenless.hoyoverse.com/ko-kr/news/168538"},{"label":"3.4 출시판 한국어 게임 데이터(R21131851)","url":"https://zzz.gachabase.net/agents/1651/kafka/release?lang=ko"});
