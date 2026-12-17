// Only unpublished characters belong here. Remove an entry once the live guide supersedes it.
const railPreviewLinks = [
  {label:"공식 4.8 버전 PV",url:"https://www.youtube.com/watch?v=eYPJqHbbYZM"},
  {label:"게임메카 · 스킬과 워프 일정",url:"https://m.gamemeca.com/amp/view.php?gid=1785521"},
  {label:"방어태세 · 크리에이터 서버 조합과 혼돈 시연",url:"https://www.youtube.com/watch?v=C5YNM2QU414"},
  {label:"MrPokke · 명함 엘렌 체험",url:"https://www.youtube.com/watch?v=wdqmcL0vCF0"}
];
const prereleaseTiers = {
  "스타레일": [
    {
      name:"엘렌", tier:0.5, meta:"4.8 · 12월 23일 예정 · 얼음 / 파멸",
      role:"메인 딜러 · 강화 일반 공격", roles:["메인 딜러"],
      why:"샤크부와 함께 ‘턱 힘’을 쌓아 일반 공격을 강화하고, 필살기로 적 전체를 공격합니다. 아스트라 야오의 결계가 유지되는 동안 강화 일반 공격을 집중해서 쓰는 조합에서 상위권으로 예상합니다.",
      evidence:"아스트라 야오와 함께 출전한 혼돈의 기억 시연을 참고했습니다. 일반 공격 강화와 결계의 추가 피해를 함께 활용할 수 있지만, 파트너가 바뀌었을 때 같은 속도로 적을 처치할 수 있는지는 확인이 필요합니다.",
      revisit:"아스트라 야오 동행 여부에 따른 혼돈의 기억 클리어 라운드와 허구 이야기에서 적이 교체될 때의 점수를 비교합니다.",
      links:railPreviewLinks
    },
    {
      name:"아스트라 야오", tier:0.5, meta:"4.8 · 12월 23일 예정 · 양자 / 화합",
      role:"버퍼 · 일반 공격 파티 지원", roles:["버퍼·디버퍼"],
      why:"아군 전체의 공격력과 일반 공격 피해를 높입니다. 필살기로 결계를 펼치면 아군의 일반 공격에 추가 피해가 붙어 엘렌처럼 일반 공격을 자주 쓰는 딜러와 잘 맞습니다.",
      evidence:"엘렌과의 특수 콤보와 일반 공격 지원 효과를 함께 활용하는 파티를 기준으로 평가했습니다. 전투 스킬이나 필살기 비중이 큰 파티에서는 결계의 추가 피해를 활용할 기회가 줄어듭니다.",
      revisit:"엘렌 외의 일반 공격 딜러와 조합해 결계 유지 시간과 기존 화합 캐릭터를 교체했을 때의 클리어 라운드를 비교합니다.",
      links:railPreviewLinks
    }
  ],
  "명조": [
    {
      portrait: {src:"./images/preview-tiers/anna.webp", credit:"쿠로게임즈 공식 이미지", url:"https://x.com/WW_KR_Official/status/2123249921843249318"},
      name: "안나", path:"증폭기", element:"용융", roles:["서브 딜러","서포터"], tier: 0.5, meta: "4.0 전반 · 12월 22일 예정 · 용융",
      role: "서브 딜러 / 피해 지원 · 조화 파티",
      why: "조화 모드에 맞춰 딜을 보태고 주력 딜러를 지원하는 상위 후보입니다. 에이메스 조합에서 안나·루시엘을 함께 넣은 경우와 안나·모니에를 넣은 경우의 결과가 달라, 안나만 교체해도 항상 이득이라고 보기는 어렵습니다.",
      evidence: "베타 회전당 피해량(DPR) 비교: 에이메스·린네·모니에를 100으로 둘 때, 안나·루시엘 조합은 약 107, 안나·모니에 조합은 약 98입니다. 전용 장비를 포함한 계산 사례이며 출시판 클리어 기록은 아닙니다.",
      revisit: "역경의 탑과 종말 매트릭스에서 안나 단독 교체 효과, 모드별 차이, 대체 무기 세팅을 확인합니다.",
      links: [
        {label:"공식 4.0 특별 방송",url:"https://www.youtube.com/watch?v=YyHHxH4TY3c"},
        {label:"공개 선행 플레이 후기",url:"https://www.youtube.com/watch?v=erp4OiOevhI"},
        {label:"베타 DPR 비교표 해설",url:"https://meicho.marcsimz.com/4-0build/"}
      ]
    },
    {
      portrait: {src:"./images/preview-tiers/luciel.webp", credit:"쿠로게임즈 공식 이미지", url:"https://x.com/WW_KR_Official/status/2123612311164449228"},
      name: "루시엘", path:"권총", element:"회절", roles:["생존 지원","서포터"], tier: 0.5, meta: "4.0 후반 예정 · 회절",
      role: "유지력 / 피해 지원 · 조화 유지 파티",
      why: "회복과 파티 피해 지원을 한 자리에서 맡는 상위 후보입니다. 안나와 함께 쓰는 조합에서 기대치가 높지만, 조화 유지가 아닌 곳에서도 모니에를 대체할 수 있는지는 아직 불확실합니다.",
      evidence: "베타 계산에서는 에이메스·안나를 고정하고 모니에를 루시엘로 바꾼 조합의 회전당 피해량이 약 9% 높았습니다. 한 파티의 계산 결과이며 루시엘 개인 피해나 모든 조합의 차이가 아닙니다.",
      revisit: "후반 출시 뒤 모니에와 같은 투자로 비교하고, 전용 무기 없이도 공명 해방이 제때 돌아오는지 확인합니다.",
      links: [
        {label:"공식 4.0 특별 방송",url:"https://www.youtube.com/watch?v=YyHHxH4TY3c"},
        {label:"공개 선행 플레이 후기",url:"https://www.youtube.com/watch?v=erp4OiOevhI"},
        {label:"베타 DPR 비교표 해설",url:"https://meicho.marcsimz.com/4-0build/"}
      ]
    }
  ],
  "젠레스 존 제로": [
    {
      portrait: {src:"./images/preview-tiers/kafka.webp", credit:"HoYoverse 게임 이미지 · Gachabase", url:"https://zzz.gachabase.net/agents/1651/kafka/release?lang=en"},
      name: "카프카", path:"이상", element:"전기", roles:["메인 딜러"], tier: 0.5, meta: "3.4 후반 · 2027년 1월 1일 예정 · 전기 / 이상",
      role: "메인 딜러 · 혼돈 파티",
      why: "속성 이상이 걸린 적에게 혼돈 피해를 이어가는 상위 후보입니다. 비비안처럼 다른 속성 이상을 공급하는 팀원과 조합했을 때 강점이 보이지만, 적의 내성과 이상이 끊기는 구간에 따라 달라질 수 있습니다.",
      evidence: "3.4.12 베타 시뮬레이션: 카프카·비비안·유즈하가 모두 명함이고 각자 전용 W-엔진을 착용한 60초가량의 회전에서 팀 DPS 약 61.7만, 카프카 피해 비중 56.4%였습니다. 공개 사전 테스트 로그도 참고했지만 출시 서버 점수·채용률은 아닙니다.",
      revisit: "위험한 강습전과 시유 방어전에서 같은 조건의 이상 딜러와 비교하고, 대체 W-엔진과 비비안이 없는 조합도 확인합니다.",
      links: [
        {label:"공식 3.4 캐릭터 공지",url:"https://zenless.hoyoverse.com/ko-kr/news/167559"},
        {label:"ZZZ Theorycraft · 베타 시뮬레이션",url:"https://tc.analytics.moe/"},
        {label:"ZZZ Analytics · 사전 테스트 기록",url:"https://zzz.analytics.moe/db/run_1796794561906_g7vkwpo"}
      ]
    }
  ]
};
