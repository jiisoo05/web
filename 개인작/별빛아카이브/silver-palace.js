(() => {
  "use strict";
  const data = silverPalace;
  const navData = silverPalaceNavigation;
  const panel = document.getElementById("silverPalacePanel");
  if (!panel) return;
  const imgBase = "./images/silver-palace/";
  const $ = (sel, from = panel) => from.querySelector(sel);
  const all = (sel, from = panel) => Array.from(from.querySelectorAll(sel));
  const photos = key => "portraits/" + data.people[key][1] + ".webp";
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const image = (path, alt = "") => {
    const i = el("img");
    i.src = imgBase + path; i.alt = alt; i.loading = "lazy"; i.decoding = "async";
    // Only character portraits, not gear/skill/material icons.
    if(path.startsWith("portraits/")) {
      const key=Object.keys(data.guides).find(k=>photos(k)===path || data.guides[k].portraits?.some(([p])=>p===path));
      if(key) { i.dataset.portraitRarity=String(data.guides[key].rarity||5); i.title=i.dataset.portraitRarity+"성"; }
    }
    return (path.startsWith("portraits/") || /^upcoming\/[^/]+-portrait\.webp$/.test(path)) ? silverFramePortrait(i,path) : i;
  };
  const link = (href, text) => {
    const a = el("a", "", text);
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  };
  const travelCard = $("#sp-travel-guide");
  if(travelCard && Date.now() >= Date.parse("2027-01-14T05:00:00+09:00")) travelCard.hidden = true;
  const sk = new URLSearchParams(location.search);
  const slug = "silver-palace";
  const game = "실버 팰리스";
  let selected = Object.hasOwn(data.guides, sk.get("character")) ? sk.get("character") : "cinderella";
  let savedLinks;
  const hero = $(".sp-cover");
  hero.append(image("launch-art.jpg","실버 팰리스 공식 출시 키 비주얼"));
  const filters = $(".sp-characters");
  const output = $(".sp-detail");
  const tags = $(".sp-group");
  const links = [document.querySelector('.nav a[href="#tier-overview-section"]'),document.querySelector('.nav a[href="#full-tier-section"]')];

  const pane = (parent, id, title, sub) => {
    const section = el("section","sp-box");
    section.id = "sp-" + id;
    section.append(el("h4","",title));
    if (sub) section.append(el("p","sp-muted",sub));
    parent.append(section);
    return section;
  };
  const tile = (path,title,label,desc, kind="") => {
    const row = el("article","sp-tile " + kind);
    if (path) row.append(image(path));
    const body = el("div");
    if (label) body.append(el("p","sp-tag",label));
    body.append(el("h5","",title),el("p","",desc));
    row.append(body);
    return row;
  };
  const grid = (target,cards) => {
    const g = el("div","sp-grid");
    g.append(...cards); target.append(g);
  };
  const list = (target, values) => {
    const items = el("ol","sp-steps");
    items.append(...values.map(v=>el("li","",v))); target.append(items);
  };
  const quantities = (target, data) => {
    const ul = el("ul","sp-materials");
    for (const [icon,name,number,src] of data) {
      const li=el("li"); li.append(image(icon),el("strong","",name),el("b","","× "+number.toLocaleString("ko-KR")));
      if (src) li.append(el("small","",src));
      ul.append(li);
    }
    target.append(ul);
  };
  const categoryIcons={
    "어젠다":"ui/icons/agenda.webp","챌린지":"ui/icons/gauntlet.webp","일상 준비":"ui/icons/daily.webp",
    "잠재 능력 탐색":"ui/icons/ascension.webp","장비 재정비":"ui/icons/equipment.webp","수법 축적":"ui/icons/methods.webp",
    "사건 회고":"ui/icons/case-review.webp","힐베르트 호텔":"ui/icons/hotel.webp","또는 힐베르트 호텔":"ui/icons/hotel.webp",
    "깨달음 선택 보상":"ui/icons/reward.webp","실전 훈련":"ui/icons/exp-book.webp","동기 분석":"ui/icons/bookmark.webp",
    "자금 조달":"items/ounce.png","필드":"ui/icons/minimap.webp"
  };
  const withIcon=(label,path,cls)=>{
    const node=el("span",cls);
    if(path) node.append(image(path));
    node.append(el("span","",label));
    return node;
  };
  const route = (steps, extraIcons={}) => {
    const row=el("p","sp-route");
    row.append(el("span","sp-route-label","경로"));
    steps.forEach((step,i)=>{
      if(i){const arrow=el("span","sp-route-divider","›"); arrow.setAttribute("aria-hidden","true"); row.append(arrow);}
      row.append(withIcon(step,extraIcons[step]||categoryIcons[step],"sp-route-step"));
    });
    return row;
  };
  const note = (title, steps, details, icon) => {
    const a=el("article","sp-farm-card");
    const h=el("h5");
    h.append(withIcon(title,icon||categoryIcons[steps.at(-1)],"sp-title-icon"));
    a.append(h,route(steps,icon?{[steps.at(-1)]:icon}:{}));
    if(details) a.append(el("p","sp-muted",details));
    return a;
  };
  const screens=$("#sp-ui");
  $("[data-sp-open]")?.addEventListener("click",()=>{$("#sp-interface").open=true;});
  if(screens){
    const pictureGrid=el("div","sp-ui-grid");
    for(const [file,title,alt,tip] of navData.screens){
      const f=el("figure","sp-ui-shot");
      const a=link(imgBase+"ui/"+file,""); a.setAttribute("aria-label",title+" 화면 크게 보기");
      a.append(image("ui/"+file,alt)); f.append(a);
      const c=el("figcaption"), h=el("h5");
      const screenIcon={"case-board.webp":"ui/icons/agenda.webp","ascension.webp":"ui/icons/ascension.webp","methods.webp":"ui/icons/methods.webp","motive.webp":"ui/icons/bookmark.webp","catalysts.webp":"items/catalyst-omni.webp","swap.webp":"ui/icons/swap.webp"}[file];
      h.append(withIcon(title,screenIcon,"sp-title-icon"));c.append(h,el("p","",tip)); f.append(c); pictureGrid.append(f);
    }
    const common=el("div","sp-grid");
    common.append(
      note("캐릭터 경험치 책",["어젠다","챌린지","일상 준비","실전 훈련"],"〈만물 연구〉를 받는 곳입니다. 캐릭터 레벨에 쓰며 수법 레벨은 오르지 않습니다."),
      note("동기 경험치 책갈피",["어젠다","챌린지","일상 준비","동기 분석"],"동기 심화에 쓰는 재료입니다. 캐릭터에게 주는 경험치 책과 구분하세요."),
      note("수법 강화책",["어젠다","챌린지","수법 축적"],"캐릭터 아이덴티티별로 던전이 나뉩니다. 아래 캐릭터 공략의 정확한 던전 이름을 확인하세요."),
      note("장비와 깨달음",["장비 재정비","또는 힐베르트 호텔"],"머리·목걸이·보조 무기·장신구는 장비 재정비에서, 책처럼 생긴 장착 아이템인 깨달음은 호텔에서 얻습니다. 깨달음 책은 수법 강화책과 별개입니다.")
    );
    const source=el("p","sp-muted");
    source.append(link(navData.daily,"어젠다 해금 확인"),document.createTextNode(" · "),link(navData.tutorials,"게임 내 튜토리얼 자료"),document.createTextNode(" · "),link(navData.stages,"챌린지 보상표"));
    const legend=el("div","sp-icon-legend");
    for(const label of ["어젠다","챌린지","일상 준비","잠재 능력 탐색","장비 재정비","수법 축적","사건 회고","힐베르트 호텔","깨달음 선택 보상"]) {
      legend.append(withIcon(label,categoryIcons[label],"sp-route-step"));
    }
    const heading=el("h5","sp-subheading","인게임에서 찾을 아이콘");
    screens.append(heading,legend,el("p","sp-muted","게임 화면에서 가져온 표시와 보상 아이콘입니다. 사건 회고는 보스 초상화, 호텔은 입구 모래시계로 표시했습니다."),common,pictureGrid,source);
  }
  const previews=$(".sp-upcoming-grid");
  if(previews){
    const today=new Date(Date.now()+9*3600000).toISOString().slice(0,10);
    for(const [key,name,date,label,reveal] of [
      ["red-rose","붉은 장미","2027-01-04","1.0 후반","https://x.com/SilverPalace_EN/status/2128323335775772703"],
      ["bunsen","분젠","2027-01-25","1.1","https://x.com/SilverPalace_EN/status/2129772901847216159"]
    ]){
      if(data.guides[key] || (key==="red-rose" && data.guides.redrose)) continue;
      const card=el("article","sp-upcoming-card"); card.dataset.upcoming=key;
      const art=link(imgBase+"upcoming/"+key+"-art.webp","");
      art.className="sp-upcoming-image";
      art.setAttribute("aria-label",name+" 공개 일러스트 크게 보기");
      art.append(image("upcoming/"+key+"-portrait.webp",name+" 공개 일러스트"));
      const body=el("div");
      body.append(el("p","sp-tag",(today<date?"출시 예정":"예고 일정")+" · "+label),el("h4","",name));
      const when=el("time","sp-muted","2027년 1월 "+Number(date.slice(-2))+"일");when.dateTime=date;
      body.append(when,el("p","sp-upcoming-source"));
      body.lastElementChild.append(link(reveal,"공식 캐릭터 소개"));
      if(key==="red-rose"){
        body.append(el("p","sp-muted","★★★★★ · 연소 · 세이비어 · 쌍권총"));
        const a=el("a","sp-upcoming-guide-link","출시 전 추천 세팅·파티 보기");a.href="#sp-red-rose-preview";body.append(a);
      }
      card.append(art,body);previews.append(card);
    }
  }
  if(previews && previews.querySelector('[data-upcoming="red-rose"]')){
    const rr=el("section","sp-box sp-red-rose-preview");rr.id="sp-red-rose-preview";
    rr.append(el("h4","","붉은 장미 · 출시 전 공략"),el("p","sp-muted","2027.01.02 검토 · 공식 PV 공개 / 출시 예정(1월 4일~25일) · 아래 전투·육성 수치는 공개 게임 자료 기반 사전 준비용이며 정식 출시 후 확인합니다. 비교 가능한 실전 표본이 없어 티어와 종결 스펙은 평가 보류입니다."));
    rr.append(el("p","","연소 주력 딜러의 피해를 끌어올리는 지원형입니다. 자체 회복이나 보호막 대신 팀 피해 증폭, 치명타 피해, 연소 피해 증가를 제공할 것으로 예상됩니다."));
    const type=el("div","forecast-type-row");
    type.append(el("span","forecast-type-chip","★★★★★"),el("span","forecast-type-chip","연소"),el("span","forecast-type-chip","세이비어"),el("span","forecast-type-chip","쌍권총"));rr.append(type);
    const play=pane(rr,"red-rose-play","스킬 우선순위와 운용","출시 전 공개 데이터 기준 · 스킬 → 필살기 → 기습기 → 일반 공격, 패시브 별도 해금");
    list(play,[
      "막간의 데뷔(기습기): 교대 게이지가 찼을 때 등장해 꽃잎 6장을 확보합니다. 기습기가 없다면 일반 공격 1·3·5타에서 1·2·3장, 2단 차지로 3장을 모읍니다.",
      "장미는 곧 전쟁(스킬): 꽃잎 6장을 모두 사용한 뒤 경쾌한 리듬에 들어갑니다. 10초 안에 일반 공격을 길게 눌러 진홍빛 만개를 마쳐야 팀 피해 증폭 20%와 장미꽃 3송이(적중 조건)를 받습니다. 바로 교대하지 마세요.",
      "블루밍 피날레(필살기): 파티 치명타 피해 40%에 자신의 공격력 100당 1%p를 더합니다(추가분 최대 20%p). 마무리에 장미꽃 8송이를 남깁니다.",
      "무대 준비(패시브): 꽃은 5초 후 또는 연소 공격을 받으면 터집니다. 폭발 적중 시 팀 연소 피해 2%씩 최대 5중첩. 버프들은 50초 지속 기준입니다."
    ]);
    const st=pane(rr,"red-rose-stats","추천 주옵션과 조건","필살기 충전 효율 우선, 회전이 충분하면 공격력. 125%는 특정 장비 발동 조건이지 모든 세팅의 필수 컷이 아닙니다.");
    grid(st,[
      tile("ui/icons/equipment.webp","머리 · 공격력 / 목걸이 · 공격력%","권장","꽃들과 운명 5성 부위별 추가 능력치 공개 자료: 공격력+162 및 공격력+15%."),
      tile("ui/icons/equipment.webp","보조 무기 · 필살기 충전 효율 / 장신구 · 공격력%","권장","동일 세트 기준 +22.5% 및 +10%. 공격력 2,000은 필살기 치명타 피해 추가분 상한에 대응하는 수치로, 실제 필수/종결 컷은 아닙니다.")
    ]);
    const eq=pane(rr,"red-rose-equipment","동기 · 장비 · 깨달음","공개 데이터의 1단계 동기와 장비 세트 기준. 실제 장비 획득 및 효과는 출시 후 검증합니다.");
    grid(eq,[
      tile(null,"피의 세례 수수께끼","5성 · 전용","장미 전쟁 독백 예정. 공격력 22%, 기습기 후 본인 연소 피해 +12%(16초), 스킬 사용 시 파티 연소 피해 +10%씩 최대 2중첩(50초)."),
      tile("motive-art/12045001.webp","상아탑 수수께끼","4성 · 대체","충전 효율 21%, 기습기·스킬로 팀 공격력 3%씩 최대 2중첩. 다른 속성 딜러와도 쓰기 좋습니다."),
      tile("motive-art/12055003.webp","백설공주 수수께끼","5성 · 대체","충전 효율 21%, 필살기로 팀 공격력 8%를 50초 지원합니다."),
      tile("motive-art/12035001.webp","납탄의 수수께끼","3성 · 초기","필살기 충전 효율 12%, 기습기 후 자신의 피해 증가. 전용 연소 지원은 대체하지 못합니다."),
      tile(null,"꽃들과 운명","4세트 · 도주범의 계략","연소 피해를 주면 같은 속성의 다른 파티원 공격력 12% 증가(50초). 연소 주력 중심."),
      tile("gear/4.webp","실버 스트림 이전의 빛","4세트 · 기사의 결투","충전 효율 125% 이상에서 기습기 발동 시 팀 치명타 피해 20.2%를 50초 지원. 범용 치명타 파티 후보."),
      tile(null,"빨간 구두","깨달음 · 찬란한 세월 Ⅳ~Ⅵ","필살기 사용 후 연소 피해가 3중첩까지 4%씩 증가하는 공개 효과. 연소 파티용."),
      tile(null,"신부와 빵 도둑","깨달음 · 대체","같은 속성 파티원의 치명타 피해 19.2%를 높이는 후보. 전용 수치와 발동은 출시 후 확인합니다.")
    ]);
    const team=pane(rr,"red-rose-team","예상 파티","연소 주력 + 제압 + 붉은 장미 + 생존. 정식 비교 전 추천 예시입니다.");
    grid(team,[
      tile(photos("cinderella"),"신데렐라","주력","연소 연타로 장미꽃을 터뜨리고 버프 지속 시간 동안 강화 공격을 활용합니다.","sp-party"),
      tile(photos("cordelia"),"코델리아","제압","연소 속성을 유지하며 그로기 구간을 만듭니다. 틴슬리로 바꾸면 제압은 유지되지만 연소 연계가 줄어듭니다.","sp-party"),
      tile("upcoming/red-rose-portrait.webp","붉은 장미","지원 · 출시 예정","기습기→스킬→강화 홀드→필살기 순서로 버프 준비 후 교대합니다.","sp-party"),
      tile(photos("gratia"),"그라티아","생존","공격 시간에 보호막을 유지합니다. 회복이 필요하면 퍼소가 대체 후보입니다.","sp-party")
    ]);
    const growth=pane(rr,"red-rose-mats","미리 모을 육성 재료","Lv.80 돌파 예상 합계 · 현행 공개 자료 기준(경험치 책과 수법 비용 별도).");
    quantities(growth,[
      ["items/ounce.png","온스",354000,"어젠다 · 자금 조달"],
      ["growth/11740001.webp","정제 고온 원액",47,"잠재 능력 탐색 · 연소 실험"],
      ["growth/41030004.webp","캔뱅이",93,"필드 채집"],
      ...["견습","정식","고급","왕실"].map((n,i)=>["growth/"+(14020002+i*10000)+".webp",n+" 메이드의 명찰",[3,8,13,5][i],"메이드 협회"])
    ]);
    growth.append(el("h5","","수법 Lv.1→10 준비(공개 계산기 기본 설정)"));
    quantities(growth,[
      ...["본능","깨달음","챌린지","계승"].map((n,i)=>["growth/"+(11405001+i)+".webp","세이비어의 "+n,[35,32,32,52][i],"수법 축적 · 세이비어의 손길"]),
      ["items/embryo.webp","병 속의 호문쿨루스 배아",36,"사건 회고 · 영원과 찰나"],
      ["items/strands.webp","쌍둥이 실버 스트림",4,"내부 정보 교환"],
      ["items/ounce.png","온스",1204750,"자금 조달"]
    ]);
    rr.append(el("p","sp-muted","천성 참고: 2단계 필살기 후 방어 무시 10%, 5단계 스킬 후 치명타 확률 +18%의 공개 수치가 있습니다. 출시 전 수치로 확정하지 않습니다."));
    const refs=el("p","sp-muted");
    refs.append(link("https://www.youtube.com/watch?v=CL-qrp7zQ5Y","공식 한국어 캐릭터 PV"),document.createTextNode(" · "),link("https://silvernia.dev/guides/builds/red-rose/","사전 빌드 및 파밍"),document.createTextNode(" · "),link("https://tooltip.gg/ko/silver-palace/characters/red-rose/","공개 스킬·육성 데이터"));rr.append(refs);
    previews.after(rr);
  }
  if(previews){
    const watch=el("section","forecast-watch"); watch.setAttribute("aria-labelledby","sp-watch-title");
    const heading=el("h4","watch-heading","추후 등장 · 출시 미확정 관찰 목록");heading.id="sp-watch-title";
    const intro=el("p","prerelease-note","공식 플레이어블 출시 소개가 없는 후보입니다. 스토리 등장과 실제 출시는 별개입니다.");
    const fold=el("details","forecast-spoiler forecast-watch-spoiler"),summary=el("summary");
    summary.append(el("span","spoiler-tag","유출 정보입니다"),el("span","spoiler-action","클릭해서 확인하기"));
    const body=el("div","forecast-spoiler-body"),grid=el("div","prerelease-grid");
    const rows=[
      ["분홍 머리 인물 (이름 미정)","1.2 등장설 · 근거 제한적","비공식 후속 버전 포스터 해석에서 언급된 인물입니다. 이름과 플레이어블 여부가 확인되지 않아 추정 이미지를 실제 캐릭터 일러스트로 사용하지 않습니다.","https://begchi.com/36526"],
      ["펠리아나 여왕","스토리 인물 · 출시설 미확정","실버 팰리스의 기존 스토리 인물로 플레이어블 가능성이 거론되지만 공식 출시 안내와 전투 데이터는 없습니다.","https://www.gamsgo.com/ko/blog/silver-palace-banner-leaks"]
    ];
    for(const [name,meta,desc,url] of rows){
      const card=el("article","prerelease-card");
      const img=el("img","prerelease-portrait");img.src="./images/preview-tiers/unrevealed.svg";img.alt="공식 출시 일러스트 미확인";img.loading="lazy";
      const head=el("div","prerelease-card-head");head.append(el("h4","",name),el("span","prerelease-badge","출시 미확정"));
      const notice=el("p","spoiler-warning","비공식 유출·추측 · 2026.12.28 확인");
      const types=el("span","forecast-type-row");types.append(el("span","forecast-type-chip","전투 유형 미정"),el("span","forecast-type-chip","속성 미정"));
      const party=el("section","forecast-party");party.append(el("h5","","예상 파티 · 미정"),el("p","forecast-party-note","전투 정보가 부족하므로 스킬·동료·장비 추천은 보류합니다."));
      const evidence=el("details","book-links");evidence.append(el("summary","","평가 근거와 비교 조건"),el("p","","정식 소개, 스킬, 획득 일정이 확인되면 출시 예정 목록으로 이동합니다."),link(url,"비공식 출시설 출처"));
      card.append(img,head,notice,el("p","prerelease-meta",meta),types,el("p","",desc),party,evidence);grid.append(card);
    }
    body.append(grid);fold.append(summary,body);watch.append(heading,intro,fold);previews.parentNode.append(watch);
  }
  const setupHref=key=>"./setup-check.html?game=silver-palace&character="+encodeURIComponent(key);
  const render = (key) => {
    const c = data.guides[key];
    if (!c) return;
    selected = key;
    if(!panel.hidden) document.getElementById("setupCheckEntry").href=setupHref(key);
    all("button[data-silver]", filters).forEach(b => b.setAttribute("aria-pressed",String(b.dataset.silver===key)));
    const [name,,role] = data.people[key];
    const profile = el("div","sp-profile sp-box");
    if(c.portraits?.length){
      profile.classList.add("sp-profile-duo");
      const portraits=el("div","sp-profile-portraits");
      for(const [src,label] of c.portraits){
        const a=link(imgBase+src,""); a.setAttribute("aria-label",label+" 일러스트 크게 보기");
        a.append(image(src,label)); portraits.append(a);
      }
      profile.append(portraits);
    } else profile.append(image(photos(key),name+" 초상화"));
    const intro=el("div");
    intro.append(el("p","sp-tag", ("★".repeat(c.rarity||5))+" · "+c.element+" · "+c.identity+" · "+role),el("h3","",name),el("p","",c.summary),el("p","sp-muted",c.pick));
    if(key==="cynthia") intro.append(el("p","sp-reward","도시 이벤트의 「14일 추론」에서 누적 3일 출석 시 신시아 2세, 14일에는 전용 동기를 받을 수 있습니다."));
    profile.append(intro);
    output.replaceChildren(profile);
    const nav = el("nav","sp-jump"); nav.setAttribute("aria-label","공략 목차");
    for(const [id,label] of [["play","운용과 스킬"],["build","스탯과 장비"],["party","파티"],["materials","육성 재료"]]){
      const a=el("a","",label); a.href="#sp-"+id; nav.append(a);
    }
    output.append(nav);
    const play=pane(output,"play","운용과 스킬","강화 순서대로 정리했습니다. 패시브는 별도 해금입니다.");
    list(play,c.how);
    grid(play,c.skills.map(([id,title,badge,desc])=>tile(typeof id==="number"?"abilities/"+id+".webp":id,title,badge,desc,"sp-skill")));
    const build=pane(output,"build","추천 스탯과 장비","우선순위와 특정 장비의 발동 조건을 구분했습니다. 1.0 출시 초기라 공통 종결 컷은 제시하지 않습니다.");
    grid(build,c.stats.map(([title,desc])=>tile(null,title,"",desc)));
    const motives=el("h5","sp-subheading","추천 동기와 대체 동기"); build.append(motives);
    grid(build,c.motives.map(([id,title,badge,desc])=>tile(id&&id.includes("/")?id:id?"cards/"+id+".webp":null,title,badge,desc)));
    build.append(el("h5","sp-subheading","장비 세트와 깨달음"));
    grid(build,c.gear.map(([path,title,badge,desc])=>{
      const card=tile(path,title,badge,desc);
      const gear=/^gear\/(\d+)\.webp$/.exec(path||"");
      if(gear && (c.slots?.[gear[1]]||silverPalaceGearSlots[gear[1]])){
        const slots=el("div","sp-slots");
        [path,...(c.slots?.[gear[1]]||silverPalaceGearSlots[gear[1]]).map(i=>"gear/"+i+".webp")].forEach((src,i)=>{
          const label=["머리","목걸이","보조 무기","장신구"][i], slot=el("span");
          slot.append(image(src),el("small","",label)); slots.append(slot);
        });
        card.append(slots);
      }
      if(gear){
        card.append(route(["어젠다","챌린지","장비 재정비",badge.split("·").at(-1).trim()],{[badge.split("·").at(-1).trim()]:path}));
      } else {
        const tier = c.epiphanyRoutes?.[title] || navData.epiphanies[path?.match(/epiphany-(\d+)/)?.[1]];
        if(tier) card.append(route(["힐베르트 호텔",tier,"깨달음 선택 보상"],{[tier]:path}));
      }
      return card;
    }));
    const compareGear=el("details","archive-review");
    compareGear.append(el("summary","","장비를 바꾸기 전에"),
      el("p","archive-review-body","세트가 요구하는 능력치를 먼저 확인하세요. 발동 기준을 넘겼다고 그 수치가 모든 캐릭터의 종결 목표가 되는 건 아닙니다. 동기·장비·깨달음은 한 번에 하나만 바꾸고, 같은 적에게 같은 교대 순서로 비교하면 바꾼 장비의 효과를 구분하기 쉽습니다."));
    build.append(compareGear);
    const farmSources=el("p","sp-muted");
    farmSources.append(document.createTextNode("장비 재정비 보상은 기력 30을 사용합니다. 호텔은 푸른 문으로 나가기 전에 선물 표시 상자에서 원하는 깨달음이 있는지 확인하세요. "),link(navData.hotel,"호텔 난이도와 보상 목록"));
    build.append(farmSources);
    if(c.catalysts?.length) build.append(el("h5","sp-subheading","촉매제"));
    if(c.catalysts?.length) build.append(el("p","sp-muted","촉매제 슬롯은 리액터 출력을 씁니다. 세 칸 비용은 1·2·4이며, 같은 촉매제를 한 파티에서 중복 장착할 수 없습니다."));
    if(c.catalysts?.length) grid(build,c.catalysts.map(([id,title,desc])=>tile("items/"+id+".webp",title,"조건부 추천",desc)));
    const party=pane(output,"party","추천 파티와 대체 캐릭터","주력·제압·지원·생존의 순서로 역할을 보여드립니다. 실제 교대 순서는 위 운용을 참고하세요.");
    grid(party,c.team.map(([id,desc])=>tile(photos(id),data.people[id][0],data.people[id][2],desc,"sp-party")));
    if(!c.rarity && c.team.some(([p])=>p==="cordelia")){
      const alternatives=el("div","sp-alternates");
      for(const id of ["tinsley",c.team.some(([p])=>p==="firtho")?"gratia":"firtho"]){
        const a=el("span"); a.append(image(photos(id)),el("span","","대체 · "+data.people[id][0])); alternatives.append(a);
      }
      party.append(alternatives);
    }
    if(c.replacements?.length){
      const changes=el("div","sp-grid");
      for(const [from,to,why] of c.replacements) if(data.people[to]) changes.append(tile(photos(to),data.people[to][0],"대체 · "+data.people[from]?.[0],why,"sp-party"));
      party.append(changes);
    }
    if(c.traits?.length) {
    const traits=pane(output,"traits","천성 주요 변화",c.traitNote||"천성은 같은 캐릭터를 다시 얻어 해금하는 강화입니다. 기본 운용을 익히는 데 필수는 아닙니다.");
    grid(traits,c.traits.map(([title,desc])=>tile(null,title,"",desc)));
    }
    const m=pane(output,"materials","육성 재료","캐릭터 돌파와 수법 강화 비용입니다. 캐릭터 경험치·장비·동기 강화비는 별도입니다.");
    const experience=el("div","sp-grid");
    experience.append(
      note("캐릭터 경험치 · 〈만물 연구〉",["어젠다","챌린지","일상 준비","실전 훈련"],"캐릭터 레벨을 올리는 경험치 책입니다. 레벨 상한에 도달하면 아래 돌파 재료가 필요합니다.","items/training-book.webp"),
      note("동기 경험치 · 책갈피",["어젠다","챌린지","일상 준비","동기 분석"],"동기의 레벨을 올리는 재료입니다. 캐릭터나 수법 레벨에는 적용되지 않습니다.","items/training-bookmark.webp"),
      note("공용 화폐 · 온스",["어젠다","챌린지","일상 준비","자금 조달"],"레벨업과 돌파, 수법 강화에 쓰입니다. 아래 온스 비용은 돌파와 수법 강화 기준이며, 경험치 재료 사용 비용은 별도입니다.","items/ounce.png")
    );
    m.append(experience);
    if(c.materials){
      const m4=c.materials;
      const paths=el("div","sp-grid");
      paths.append(
        note("수법 강화책",["어젠다","챌린지","수법 축적",m4.bookStage],"본능부터 계승까지 같은 아이덴티티 던전에서 얻습니다.",m4.skills[0][0]),
        note(m4.ascension[1][1],["어젠다","챌린지","잠재 능력 탐색",m4.fluidStage],"캐릭터 레벨 상한을 올릴 때 씁니다.",m4.ascension[1][0]),
        note(m4.skills[4][1],["어젠다","챌린지","사건 회고",m4.bossStage],"수법을 높은 단계로 강화할 때 필요한 보스 보상입니다.",m4.skills[4][0]),
        note(m4.ascension[2][1],["필드","채집"],"적 드롭은 아래 재료 카드의 적 이름을, 채집물은 필드 지도를 참고하세요.",m4.ascension[2][0])
      );
      m.append(paths);
      const guideMap=el("p","sp-muted");guideMap.append(link(navData.map,"채집 지도"));m.append(guideMap);
      m.append(el("h5","sp-subheading","돌파 전부터 Lv.70 돌파까지"));
      quantities(m,m4.ascension);
      m.append(el("h5","sp-subheading","수법 4종 Lv.1 → 10 + 패시브"),el("p","sp-muted","추가 능력치 노드 12개를 제외한 합계입니다."));
      quantities(m,m4.skills);
      if(m4.nodes?.length){
        m.append(el("h5","sp-subheading","능력치 노드 12개에 추가로 드는 재료"),el("p","sp-muted","노드까지 열면 수법·패시브·노드에 총 1,540,500 온스가 필요합니다. 돌파와 레벨업 비용은 별도입니다."));
        quantities(m,m4.nodes);
      }
    } else {
    const [identity,manual,fluid,fluidName,experiment,plant,plantName,mob,names,enemy,boss,bossName,bossStage,manualStage]=c.mats;
    const paths=el("div","sp-grid");
    paths.append(
      note(identity+" 수법 강화책",["어젠다","챌린지","수법 축적",manualStage],"본능·깨달음·챌린지·계승의 파밍 장소입니다. 같은 이름의 장착용 깨달음과는 다릅니다.",`growth/${11400000+manual*1000+1}.webp`),
      note(fluidName,["어젠다","챌린지","잠재 능력 탐색",experiment],"캐릭터 레벨 상한을 여는 속성 돌파 재료입니다.",`growth/${fluid}.webp`),
      note(bossName,["어젠다","챌린지","사건 회고",bossStage],"후반 수법 강화용 보스 재료입니다. 보상에 표시된 재료와 기력을 확인하세요.","items/"+boss+".webp"),
      note(plantName+" · "+enemy+" 드롭",["필드","채집 또는 전투"],"채집 재료와 적이 떨어뜨리는 재료입니다. 부족한 항목은 캐릭터 돌파 화면이나 채집 지도에서 찾아보세요.",`growth/${plant}.webp`)
    );
    m.append(paths);
    const farmNote=el("p","sp-muted");
    farmNote.append(link(navData.map,"채집 지도"),document.createTextNode(" · 온스는 일상 준비의 「자금 조달」, 쌍둥이 실버 스트림은 「내부 정보 교환」이나 「상념 교환」에서도 확인할 수 있습니다."));
    m.append(farmNote);
    m.append(el("h5","sp-subheading","돌파 전부터 Lv.70 돌파까지"));
    const money = "items/ounce.png";
    quantities(m,[[money,"온스",354000,"일상 준비 · 자금 조달"],[`growth/${fluid}.webp`,fluidName,47,experiment],[`growth/${plant}.webp`,plantName,93,"필드 채집"],...names.map((n,i)=>[`growth/${14020000+i*10000+mob}.webp`,n,[3,8,13,5][i],enemy])]);
    m.append(el("h5","sp-subheading","수법 4종 Lv.1 → 10 + 패시브"));
    m.append(el("p","sp-muted","추가 능력치 노드 12개를 제외한 합계입니다."));
    quantities(m,[...["본능","깨달음","챌린지","계승"].map((n,i)=>[`growth/${11400000+manual*1000+i+1}.webp`,identity+"의 "+n,[35,32,32,52][i],manualStage]),["items/"+boss+".webp",bossName,36,bossStage],["items/strands.webp","쌍둥이 실버 스트림",4,"내부 정보 교환 · 상념 교환"],[money,"온스",1204750,"일상 준비 · 자금 조달"]]);
    }
    const sources=pane(output,"sources","확인 자료");
    const refs=el("div","sp-sources");
    refs.append(link(navData.materials,"육성 재료 획득처"),link(data.officialMedia,"공식 미디어"),link(c.official|| (key==="cinderella"?data.banner:data.standard),"공식 획득 안내"),link(c.characterUrl||"https://silvernia.dev/characters/"+key+"/","캐릭터 · 한국어 기술 데이터"),link(c.buildUrl||"https://silvernia.dev/guides/builds/"+key+"/","장비 · 육성 교차 확인"));
    if(c.acquisitionSource) refs.append(link(c.acquisitionSource,"무료 합류 확인"));
    for(const [label,href] of c.extraSources||[]) refs.append(link(href,label));
    sources.append(refs,el("p","sp-muted","한국 서버 1.0 기준. 게임 및 이미지 © Elementa Games. 이미지 확인: 실버니아 서고"+(c.portraits?" · Icy Veins":"")+"."));
  };
  // Keep the roster independent of insertion order across guide data files.
  // New releases use their first live date (releaseDate: "YYYY-MM-DD"), not rerun dates.
  // Release previews stay in the separate upcoming section until added to guides.
  const rosterGroup = c => c.rarity === 4 ? 3 : c.pool === "starter" ? 2 : c.pool === "standard" ? 1 : 0;
  const firstRelease = c => (typeof c.releaseDate === "string" ? Date.parse(c.releaseDate) : 0) || 0;
  const orderedRoster = Object.entries(data.guides).sort(([, a], [, b]) =>
    rosterGroup(a) - rosterGroup(b) || firstRelease(b) - firstRelease(a)
  );
  orderedRoster.forEach(([key,c])=>{
    const [name,,role]=data.people[key];
    const b=el("button","sp-character"); b.type="button"; b.dataset.silver=key;
    b.setAttribute("aria-controls","spGuide");
    b.dataset.rarity=String(c.rarity||5);
    if(rosterGroup(c)===1) b.dataset.permanent="true";
    b.append(image(photos(key)),el("strong","",name),el("span","",c.element+" · "+role),el("small","sp-rarity","★".repeat(c.rarity||5)));
    if(c.pool==="starter") b.append(el("small","sp-muted","주인공 · 기본 지급"));
    b.addEventListener("click",()=>{
      render(key); const u=new URL(location.href); u.searchParams.set("game",slug); u.searchParams.set("character",key); u.hash="";
      history.replaceState(history.state,"",u); output.scrollIntoView({block:"start",behavior:"auto"}); output.querySelector("h3").setAttribute("tabindex","-1"); output.querySelector("h3").focus({preventScroll:true});
    });
    filters.append(b);
  });
  const controls=$(".sp-roster-tools");
  if(controls){
    let rarity="전체";
    const group=el("div","sp-rarity-picker");group.setAttribute("role","group");group.setAttribute("aria-label","희귀도");
    const search=el("input","search-input");search.type="search";search.placeholder="캐릭터 이름 검색";search.setAttribute("aria-label","실버 팰리스 캐릭터 검색");
    const count=el("p","sp-muted");count.setAttribute("role","status");
    const update=()=>{
      let shown=0;
      const query=search.value.trim().replace(/\s/g,"");
      for(const b of all(".sp-character",filters)){
        const key=b.dataset.silver;
        const label=data.people[key][0]+(data.guides[key].pool==="starter"?" 주인공 기본 지급":"");
        b.hidden=(rarity==="상시" ? !b.dataset.permanent : rarity!=="전체"&&b.dataset.rarity!==rarity)||!label.replace(/\s/g,"").includes(query);
        if(!b.hidden)shown++;
      }
      count.textContent=shown?shown+"명 표시 중":"조건에 맞는 캐릭터가 없습니다.";
      for(const b of all("button",group)) b.setAttribute("aria-pressed",String(b.dataset.filter===rarity));
    };
    for(const [value,label] of [["전체","전체"],["5","5성"],["상시","상시 5성"],["4","4성"]]){
      const b=el("button","",label);b.type="button"; b.dataset.filter=value;
      b.addEventListener("click",()=>{rarity=value;update();});group.append(b);
    }
    search.addEventListener("input",update);controls.append(group,search,count);update();
  }
  for(const [term,desc] of [
    ["동기","캐릭터에 장착하는 무기 역할의 카드입니다. 같은 아이덴티티인지 먼저 확인하세요."],
    ["장비 · 깨달음","장비는 여러 부위를 맞춰 세트 효과를 얻습니다. 깨달음은 캐릭터 운용에 별도 효과를 더합니다."],
    ["촉매제 · 리액터","촉매제를 끼우면 교대나 스킬에 조건부 효과가 붙습니다. 리액터 출력 안에서 장착하세요."],
    ["그로기 · 기습기","그로기는 적을 잠시 무력화한 상태입니다. 교대 게이지가 찼을 때의 등장 기술은 기습기입니다."]
  ]) tags.append(tile(null,term,"",desc));
  render(selected);
  window.showSilverPalace = active => {
    if(active===!panel.hidden) return;
    panel.hidden=!active;
    document.getElementById("tier-overview-section").hidden=active;
    document.getElementById("full-tier-section").hidden=active;
    if (active) {
      if(location.hash==="#sp-interface") $("#sp-interface").open=true;
      savedLinks=links.map(a=>[a.getAttribute("href"),a.textContent]);
      links[0].href="#silverPalacePanel"; links[0].textContent="공략 요약";
      links[1].href="#sp-roster"; links[1].textContent="캐릭터 공략";
      document.getElementById("setupCheckEntry").href=setupHref(selected);
    } else {
      if(savedLinks) links.forEach((a,i)=>{a.setAttribute("href",savedLinks[i][0]);a.textContent=savedLinks[i][1];});
      const u=new URL(location.href);
      if(u.searchParams.get("game")===slug){u.searchParams.delete("game");u.searchParams.delete("character");if(u.hash.startsWith("#sp-")||u.hash==="#silverPalacePanel") u.hash="";history.replaceState(history.state,"",u);}
    }
  };
})();
