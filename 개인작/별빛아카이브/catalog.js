// 게임별 도감을 전환할 때 검색과 분류 상태를 함께 초기화한다.
let catalogTab = 0;
function catalogGroups() {
    const game = previewGames[currentGame];
    return [["캐릭터", characters], [game.weapon, game.weapons], [game.set, game.sets], ...game.extra];
}
function configureCatalog() {
    const preview = !!previewGames[currentGame];
    showRankNote();
    const section = document.querySelector("#full-tier-section");
    const summary = document.querySelector("#tier-overview-section");
    const roles = document.querySelector("#roleTabs");
    summary.classList.toggle("hidden", preview);
    document.querySelector('.nav a[href="#tier-overview-section"]').classList.toggle("hidden",preview);
    roles.classList.toggle("hidden", preview);
    section.classList.toggle("hidden", !preview);
    section.querySelector(".section-kicker").textContent = "FULL RANKING";
    section.querySelector(".section-title").textContent = currentGame + " 캐릭터 티어";
    section.querySelector(".section-description").textContent = preview
       ? "캐릭터를 선택하면 추천 장비, 스탯과 파티 공략을 확인할 수 있습니다."
       : "검색과 운명의 길 필터로 원하는 캐릭터를 찾아보세요.";
    document.querySelector("#viewAllButton").innerHTML = '전체 티어표 자세히 보기 <span class="arrow">→</span>';
    const tabs = document.querySelector("#catalogTabs");
    tabs.classList.toggle("hidden", !preview);
    tabs.innerHTML = preview ? catalogGroups().map(([label,items],i) =>
        `<button type="button" data-category="${i}" class="role-tab">${escapeHTML(label)} · ${items.length}</button>`).join("") : "";
    selectedRole = "전체";
    roles.querySelectorAll("button").forEach(b=>{
        b.classList.toggle("active", b.dataset.role === selectedRole);
        b.setAttribute("aria-pressed", String(b.dataset.role === selectedRole));
    });
    if (!preview) createOverview();
    showCategory(0);
}
function showCategory(index) {
    catalogTab = index;
    const input = document.querySelector("#searchInput");
    input.value = "";
    const group = previewGames[currentGame] && catalogGroups()[index];
    if (group) {
        document.querySelector("#full-tier-section .section-title").textContent = currentGame + (index ? " " + group[0] + " 도감" : " 캐릭터 티어");
        document.querySelector("#full-tier-section .section-description").textContent = index ? "이름이나 분류로 검색해 보세요." : "캐릭터를 선택하면 추천 장비, 스탯과 파티 공략을 확인할 수 있습니다.";
    }
    document.querySelector("#rankNote").hidden = index !== 0;
    input.placeholder = (group ? group[0] : "캐릭터") + " 이름 검색...";
    input.setAttribute("aria-label", input.placeholder);
    document.querySelectorAll("#catalogTabs button").forEach((button,i)=>{
        button.classList.toggle("active",index === i);
        button.setAttribute("aria-pressed", String(index === i));
    });
    updatePathFilter(group ? group[1] : characters);
    createFullTierList();
}
function renderCatalog(list,search,category) {
    const [,items] = catalogGroups()[catalogTab];
    const normalize = value => value.toLowerCase().replace(/[\s·•]/g,"");
    const results = items.filter(item => (category === "전체" || item.path === category) &&
        normalize([item.name,item.alias,item.element].join(" ")).includes(normalize(search)));
    list.innerHTML = results.length ? `<div class="catalog-grid">${results.map(item=>{
        const label = escapeHTML(item.name);
        const tag = catalogTab ? "div" : "button";
        return `<${tag} class="catalog-item" ${catalogTab ? "" : `type="button" data-character="${label}"`}>
            ${guideImage(item.image,"","catalog-image")}
            <span><strong>${label}</strong><small>${escapeHTML([item.path,item.element].filter(Boolean).join(" · "))}</small></span>
        </${tag}>`;
    }).join("")}</div>` : '<div class="empty-message">검색 결과가 없습니다. 다른 이름으로 검색해 보세요.</div>';
}
