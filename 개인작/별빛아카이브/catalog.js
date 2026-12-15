// 게임 전환 시 티어 요약부터 표시하고 이전 게임의 필터를 초기화합니다.
function configureCatalog() {
    showRankNote();
    const section = document.getElementById("full-tier-section");
    const roles = document.getElementById("roleTabs");
    section.classList.add("hidden");
    section.querySelector(".section-title").textContent = currentGame + " 캐릭터 티어";
    const category = currentGame === "스타레일" ? "운명의 길" : currentGame === "젠레스 존 제로" ? "특성" : "무기 종류";
    section.querySelector(".section-description").textContent = "검색과 " + category + " 필터로 원하는 캐릭터를 찾아보세요.";
    const toggle = document.getElementById("viewAllButton");
    toggle.innerHTML = '전체 티어표 자세히 보기 <span class="arrow">→</span>';
    toggle.setAttribute("aria-expanded", "false");
    selectedRole = "전체";
    roles.classList.toggle("hidden", !characterRoles[currentGame]);
    roles.querySelectorAll("button").forEach(button => {
        const active = button.dataset.role === selectedRole;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("searchInput").value = "";
    updatePathFilter();
    document.getElementById("pathFilter").setAttribute("aria-label", category);
    createOverview();
    createFullTierList();
}
