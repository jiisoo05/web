// 역할은 특성·무기와 독립적이며 한 캐릭터가 여러 탭에 표시될 수 있습니다.
const mainRole = "메인 딜러", subRole = "서브 딜러", supportRole = "서포터", sustainRole = "생존 지원";
const roleTabsByGame = {
    "스타레일": [mainRole, subRole, "버퍼·디버퍼", sustainRole],
    "명조": [mainRole, subRole, supportRole, sustainRole],
    "원신": [mainRole, subRole, supportRole, sustainRole],
    "젠레스 존 제로": [mainRole, subRole, supportRole, "격파", "방어"]
};

function wuwaRoles({ name, role, tags }) {
    const roles = [];
    if (role === mainRole || tags.includes(mainRole) || name === "단근") roles.push(mainRole);
    if (role.startsWith(subRole) || role === "딜러·지원 겸용") roles.push(subRole);
    if (/지원|버퍼/.test(role)) roles.push(supportRole);
    if (tags.includes("생존 치료") || role.startsWith("힐러")) roles.push(sustainRole);
    return roles;
}

function zzzRoles({ name, specialty, role }) {
    const roles = [];
    if (specialty === "격파" || specialty === "방어") roles.push(specialty);
    if (specialty === "지원" || specialty === "방어" || role.includes("지원")) roles.push(supportRole);
    if (["버니스", "비비안", "오피&「도깨비불」", "「트리거」", "펄크라", "그레이스", "야나기"].includes(name)) roles.push(subRole);
    if (["강공", "명파", "단조", "이상"].includes(specialty) && !["버니스", "비비안", "벨리나", "오피&「도깨비불」"].includes(name)) roles.push(mainRole);
    return roles;
}

// 원신은 장외 피해, 반응 지원, 생존 역할을 개별 공략 기준으로 구분합니다.
const genshinGroups = {
    [mainRole]: [
        "가명","각청","감우","나비아","네페르","노엘","느비예트","다이루크","라이덴 쇼군","라이오슬리","레이저","로엔","스커크",
        "리니","마비카","말라니","미탸","바레사","바르카","방랑자","베스나","사이노","산드로네","세토스","소","시카노인 헤이조",
        "아라타키 이토","아를레키노","알하이탐","엠버","연비","요이미야","유라","유메미즈키 미즈키","응광","이파","자백",
        "차스카","카미사토 아야카","카미사토 아야토","카베","클레","클로린드","키니치","타르탈리아","타이나리","프레미네","플린스","호두"
    ],
    [subRole]: [
        "감우","나히다","데히야","두린","라이덴 쇼군","로자리아","리사","마비카","미탸","북두","시카노인 헤이조","알베도","치오리",
        "야란","야에 미코","에밀리","에스코피에","에일로이","오데트","올로룬","응광","이네파","중운","케이아","콜레이","콜롬비나",
        "쿠죠 사라","쿠키 시노부","토마","푸리나","피슬","행추","향릉"
    ],
    [supportRole]: [
        "고로","나히다","남연","니콜","닐루","달리아","도리","두린","라우마","라이덴 쇼군","레일라","로자리아","리넷","리사",
        "린네아","마비카","모나","미카","발레리","백출","베넷","벤티","보댜니차","사유","산고노미야 코코미","설탕","슈브르즈",
        "시그윈","시틀라리","신염","신학","실로닌","아이노","알료샤","야호다","얀사","에스코피에","엠버","오데트","올로룬","요요",
        "운근","일루가","종려","중운","진","카에데하라 카즈하","카치나","캔디스","콜레이","콜롬비나","쿠죠 사라","키라라","파루잔",
        "푸리나","프루네","한운","행추"
    ],
    [sustainRole]: [
        "남연","노엘","니콜","달리아","데히야","도리","디오나","레일라","린네아","미카","바바라","발레리","백출","베넷","보댜니차",
        "사유","산고노미야 코코미","샤를로트","슈브르즈","시그윈","시틀라리","신염","실로닌","알료샤","야호다","얀사","에스코피에",
        "연비","요요","유메미즈키 미즈키","이네파","이파","종려","진","치치","쿠키 시노부","키라라","토마","한운","행추"
    ]
};
function genshinRoles({name}) {
    if (/^(아이테르|루미네) /.test(name)) {
        return /\((바위|얼음)\)$/.test(name) ? [subRole, supportRole] : [supportRole];
    }
    return Object.keys(genshinGroups).filter(role => genshinGroups[role].includes(name));
}

function buildCharacterRoles() {
    const result = {};
    for (const [game, book, classify] of [
        ["스타레일", starRailGuides, c => c.roles],
        ["명조", wuwaBook.characters, wuwaRoles],
        ["원신", genshinBook.characters, genshinRoles],
        ["젠레스 존 제로", zzzBook.characters, zzzRoles]
    ]) {
        result[game] = Object.fromEntries(Object.entries(book).map(([name,c]) => [name, classify(c)]));
    }
    return result;
}

// 게임 전환 시 티어 요약부터 표시하고 이전 게임의 필터를 초기화합니다.
function configureCatalog() {
    showRankNote();
    showPrereleaseTiers();
    window.showOfficialVideos?.(currentGame);
    const setupEntry = document.getElementById("setupCheckEntry");
    if (setupEntry) setupEntry.href = "./setup-check.html?game=" + encodeURIComponent(currentGame);
    const section = document.getElementById("full-tier-section");
    const roles = document.getElementById("roleTabs");
    section.classList.add("hidden");
    section.querySelector(".section-title").textContent = currentGame + " 캐릭터 티어";
    const category = currentGame === "스타레일" ? "운명의 길" : currentGame === "젠레스 존 제로" ? "특성" : "무기 종류";
    section.querySelector(".section-description").textContent = "역할별로 보거나 검색과 " + category + " 필터로 원하는 캐릭터를 찾아보세요.";
    const toggle = document.getElementById("viewAllButton");
    toggle.innerHTML = '전체 티어표 자세히 보기 <span class="arrow">→</span>';
    toggle.setAttribute("aria-expanded", "false");
    selectedRole = "전체";
    roles.replaceChildren(...["전체", ...roleTabsByGame[currentGame]].map(role => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "role-tab";
        button.dataset.role = role;
        button.textContent = role;
        button.classList.toggle("active", role === selectedRole);
        button.setAttribute("aria-pressed", String(role === selectedRole));
        return button;
    }));
    document.getElementById("searchInput").value = "";
    updatePathFilter();
    document.getElementById("pathFilter").setAttribute("aria-label", category);
    createOverview();
    createFullTierList();
}
