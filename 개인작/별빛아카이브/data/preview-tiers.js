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
