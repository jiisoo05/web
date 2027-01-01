(() => {
  "use strict";
  const items = {
  // New Year game data icons from Alioth.wiki and Tooltip.GG.
  "gi-everwinter": {"name":"영원한 겨울의 은혜","game":"원신","icon":"./images/redeem-rewards/gi-everwinter.webp"},
  "gi-order": {"name":"아침의 질서","game":"원신","icon":"./images/redeem-rewards/gi-order.webp"},
  "gi-energy-meal": {"name":"에너지 보충식","game":"원신","icon":"./images/redeem-rewards/gi-energy-meal.webp"},
  "gi-hoarfrost": {"name":"눈서리꽃 수프","game":"원신","icon":"./images/redeem-rewards/gi-hoarfrost.webp"},
  "gi-aria": {"name":"비늘빛 아리아","game":"원신","icon":"./images/redeem-rewards/gi-aria.webp"},
  "sp-stabilizer": {"name":"안정제","game":"실버 팰리스","icon":"./images/redeem-rewards/sp-stabilizer.webp"},
  "gi-gem": {
    "name": "원석",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-gem.webp"
  },
  "gi-mora": {
    "name": "모라",
    "game": "원신",
    "icon": "./images/gi73/mora.png"
  },
  "gi-hero": {
    "name": "영웅의 경험",
    "game": "원신",
    "icon": "./images/gi73/heros_wit.png"
  },
  "gi-adventurer": {
    "name": "모험가의 경험",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-adventurer.webp"
  },
  "gi-fine": {
    "name": "정제용 광물",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-fine.webp"
  },
  "gi-mystic": {
    "name": "정제용 마법 광물",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-mystic.webp"
  },
  "gi-chicken": {
    "name": "절운고추 치킨",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-chicken.webp"
  },
  "gi-fish": {
    "name": "생선 볶음면",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-fish.webp"
  },
  "gi-mint": {
    "name": "민트 젤리",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-mint.webp"
  },
  "gi-ice": {
    "name": "베리 아이스크림",
    "game": "원신",
    "icon": "./images/redeem-rewards/gi-ice.webp"
  },
  "sr-jade": {
    "name": "성옥",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-jade.webp"
  },
  "sr-credit": {
    "name": "신용 포인트",
    "game": "스타레일",
    "icon": "./별빛아카이브_스타레일/images/materials/2.webp"
  },
  "sr-fuel": {
    "name": "연료",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-fuel.webp"
  },
  "sr-guide": {
    "name": "여행 가이드",
    "game": "스타레일",
    "icon": "./별빛아카이브_스타레일/images/materials/213.webp"
  },
  "sr-aether": {
    "name": "응축한 에테르",
    "game": "스타레일",
    "icon": "./별빛아카이브_스타레일/images/materials/222.webp"
  },
  "sr-fragment": {
    "name": "유실된 황금 파편",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-fragment.webp"
  },
  "sr-balloon": {
    "name": "에이언즈 풍선",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-balloon.webp"
  },
  "sr-soda": {
    "name": "해피 워터",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-soda.webp"
  },
  "zzz-poly": {
    "name": "폴리크롬",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-poly.webp"
  },
  "zzz-denny": {
    "name": "데니",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-denny.webp"
  },
  "zzz-log": {
    "name": "정규 조사원 기록",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-log.webp"
  },
  "zzz-senior-log": {
    "name": "선임 조사원 기록",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-senior-log.webp"
  },
  "zzz-power": {
    "name": "변조 W-엔진 전원",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-power.webp"
  },
  "zzz-module": {
    "name": "방부 알고리즘 모듈",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-module.webp"
  },
  "wu-astrite": {
    "name": "별의 소리",
    "game": "명조",
    "icon": "./images/redeem-rewards/wu-astrite.webp"
  },
  "wu-credit": {
    "name": "클램 코인",
    "game": "명조",
    "icon": "./images/wuwa/growth/2.webp"
  },
  "wu-potion": {
    "name": "특급 공명 촉진제",
    "game": "명조",
    "icon": "./images/wuwa/growth/43010004.webp"
  },
  "wu-revival": {
    "name": "중급 소생 흡입제",
    "game": "명조",
    "icon": "./images/redeem-rewards/wu-revival.webp"
  },
  "wu-energy": {
    "name": "중급 에너지 팩",
    "game": "명조",
    "icon": "./images/redeem-rewards/wu-energy.webp"
  },
  "sp-ounce": {
    "name": "온스",
    "game": "실버 팰리스",
    "icon": "./images/silver-palace/items/ounce.png"
  },
  "sp-advanced": {
    "name": "〈만물 연구〉 확장편",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-advanced.webp"
  },
  "sp-gold": {
    "name": "재연의 도금 책갈피",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-gold.webp"
  },
  "sp-crystal": {
    "name": "리액터 결정",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-crystal.webp"
  },
  "sp-entry": {
    "name": "〈만물 연구〉 입문편",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-entry.webp"
  },
  "sp-paper": {
    "name": "음모의 종이 책갈피",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-paper.webp"
  },
  "sp-cache": {
    "name": "본능의 비밀 상자",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-cache.webp"
  },
  "sp-concentrate": {
    "name": "표준 중합 원액",
    "game": "실버 팰리스",
    "icon": "./images/redeem-rewards/sp-concentrate.webp"
  },
  "sp-chainsword": {
    "name": "불멸의 담금질 체인소드",
    "game": "실버 팰리스",
    "icon": "./images/silver-palace/items/chainsword.webp"
  },
  "sp-embryo": {
    "name": "병 속의 호문쿨루스 배아",
    "game": "실버 팰리스",
    "icon": "./images/silver-palace/items/embryo.webp"
  },
  "sp-strands": {
    "name": "쌍둥이 실버 스트림",
    "game": "실버 팰리스",
    "icon": "./images/silver-palace/items/strands.webp"
  },
  "pp-coin": {
    "name": "코인",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-coin.webp"
  },
  "pp-whistle": {
    "name": "큐리오 바다 호루라기",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-whistle.webp"
  },
  "pp-lua": {
    "name": "루아",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-lua.webp"
  },
  "pp-stone": {
    "name": "자갈",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-stone.webp"
  },
  "pp-quartz": {
    "name": "석영",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-quartz.webp"
  },
  "pp-twig": {
    "name": "나뭇조각",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-twig.webp"
  },
  "pp-wood": {
    "name": "원목",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-wood.webp"
  },
  "pp-hardwood": {
    "name": "열목",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-hardwood.webp"
  },
  "pp-iron": {
    "name": "철광석",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-iron.webp"
  },
  "pp-shell": {
    "name": "조개껍데기 조각",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-shell.webp"
  },
  "sr-glowstick": {
    "name": "≪복슬복슬호≫ 다기능 응원봉",
    "game": "스타레일",
    "icon": "./images/redeem-rewards/sr-glowstick.webp"
  },
  "zzz-energy-module": {
    "name": "W-엔진 에너지 모듈",
    "game": "젠레스 존 제로",
    "icon": "./images/redeem-rewards/zzz-energy-module.webp"
  },
  "pp-green-firework": {
    "name": "초록색 폭죽 막대",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-green-firework.webp"
  },
  "pp-normal-whistle": {
    "name": "바다 호루라기",
    "game": "쁘띠플래닛",
    "icon": "./images/redeem-rewards/pp-normal-whistle.webp"
  }
};
  window.archiveBroadcastRewards = {
  "원신": {"GENSHIN2026RADIO":[["gi-gem",30],["gi-hero",3],["gi-mystic",3]]},
  // Official 3.5 special program: https://game.naver.com/lounge/ZZZ/board/detail/8643093
  "젠레스 존 제로": {
    "WITHCECILIA": [["zzz-poly", 300], ["zzz-denny", 30000], ["zzz-senior-log", 2], ["zzz-energy-module", 3]]
  },
  "실버 팰리스": {
    "SILVERPALACE1214": [
      [
        "sp-crystal",
        1600
      ],
      [
        "sp-ounce",
        30000
      ],
      [
        "sp-entry",
        40
      ],
      [
        "sp-paper",
        40
      ],
      [
        "sp-cache",
        10
      ],
      [
        "sp-concentrate",
        4
      ],
      [
        "sp-chainsword",
        1
      ],
      [
        "sp-embryo",
        1
      ],
      [
        "sp-strands",
        1
      ]
    ]
  },
  "쁘띠플래닛": {
    "PTPL1204": [
      [
        "pp-whistle",
        10
      ]
    ]
  }
};

  window.renderArchiveRewards = rows => {
    if (!Array.isArray(rows) || !rows.length) return null;
    const group = document.createElement("ul");
    group.className = "archive-reward-items";
    group.setAttribute("aria-label","교환 보상");
    for(const [key,count] of rows){
      const reward=items[key];
      if(!reward)continue;
      const item=document.createElement("li");
      item.className="archive-reward-item";
      if(reward.icon){
        const img=document.createElement("img");
        img.src=reward.icon;
        img.width=30; img.height=30;
        img.alt=""; img.loading="lazy"; img.decoding="async";
        img.addEventListener("error",()=>{img.hidden=true;});
        item.append(img);
      }
      const label=document.createElement("span");
      label.className="archive-reward-label";
      const name=document.createElement("span");
      name.textContent=reward.name;
      const quantity=document.createElement("strong");
      quantity.textContent=Number.isFinite(count)?"×"+count.toLocaleString("ko-KR"):"수량 미확인";
      label.append(name,quantity);
      item.append(label);
      group.append(item);
    }
    return group.childElementCount ? group : null;
  };
})();
