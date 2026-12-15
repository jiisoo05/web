// 게임별 도감을 전환할 때 검색과 분류 상태를 함께 초기화한다.
let catalogTab = 0;
function catalogGroups() {
    const game = previewGames[currentGame];
    return [["캐릭터", characters], [game.weapon, game.weapons], [game.set, game.sets], ...game.extra];
}
function configureCatalog() {
    const preview = !!previewGames[currentGame];
    const section = document.querySelector("#full-tier-section");
    const summary = document.querySelector("#tier-overview-section");
    const roles = document.querySelector("#roleTabs");
    summary.classList.toggle("hidden", preview);
    document.querySelector('.nav a[href="#tier-overview-section"]').classList.toggle("hidden",preview);
    roles.classList.toggle("hidden", preview);
    section.classList.toggle("hidden", !preview);
    section.querySelector(".section-kicker").textContent = preview ? "IMAGE ARCHIVE" : "FULL RANKING";
    section.querySelector(".section-title").textContent = currentGame + (preview ? " 도감" : " 캐릭터 티어");
    section.querySelector(".section-description").textContent = preview
       ? "캐릭터를 누르면 상세 공략 시안을 볼 수 있어요. 장비와 파티 조합, 수치는 배치 확인용 예시예요."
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

// 이미지 검수용 시안. 실제 티어, 파티 및 장비 추천 데이터와 분리한다.
function previewDetail(c) {
    const game = previewGames[currentGame];
    const genshin = currentGame === "원신";
    const wuwa = currentGame === "명조";
    const seed = characters.indexOf(c);
    const pick = (rows,count) => Array.from({length:Math.min(count,rows.length)},(_,i)=>rows[(seed+i)%rows.length]);
    const weapons = pick(game.weapons.filter(item=>!genshin && !wuwa || item.path === c.path),3);
    const signature = c.id && game.weapons.find(item=>item.code === 13000+c.id);
    if (signature) weapons.splice(0,3,signature,...weapons.filter(v=>v!==signature).slice(0,2));
    const sets = pick(game.sets,2);
    let pieces, labels, stats;
    if (genshin) {
        labels = ["생명의 꽃","죽음의 깃털","시간의 모래","공간의 성배","이성의 왕관"];
        const full = game.sets.filter(x=>x.path===labels[0] && game.sets.filter(v=>v.name===x.name).length===5);
        sets.splice(0,2,...pick(full,2));
        pieces = labels.map(slot=>game.sets.find(x=>x.name===sets[0].name && x.path===slot));
        stats = ["HP","공격력","공격력% ",c.element+" 원소 피해","치명타 확률"];
    } else if (wuwa) {
        pieces = pick(game.extra.find(([label])=>label==="에코")[1],5);
        labels = ["메인 에코","에코 2","에코 3","에코 4","에코 5"];
        stats = ["크리티컬",c.element+" 피해",c.element+" 피해","공격력%","공격력%"];
    } else {
        labels = [1,2,3,4,5,6].map(n=>"디스크 "+n);
        pieces = labels.map((_,i)=>sets[Number(i>=4)]);
        stats = ["HP","공격력","방어력","치명타 확률","공격력%","에너지 자동 회복"];
    }
    const team = [c,...pick(characters.filter(x=>x!==c && x.image!==c.image && ![x.name,c.name].every(n=>n.startsWith("방랑자 ·"))),genshin?3:2)];
    const icons = (rows,title) => rows?.length ? `<h3 class="guide-subtitle">${escapeHTML(title)}</h3><div class="preview-icons">${rows.map(x=>`<div>${guideImage(x.image,"")}<span>${escapeHTML(x.name)}</span></div>`).join("")}</div>` : "";
    const text = ["첫 번째 무기 예시예요. 캐릭터의 주력 스킬과 어울리는 효과를 소개할 자리예요.","대체 장비로 바꿀 때 달라지는 스탯과 운용 방법을 비교해요.","획득 경로와 강화 단계에 따른 차이를 정리할 자리예요."];
    return `<section class="detail-info-card detail-stats-full">
        <h2>부위별 추천 주옵션</h2>
        <div class="stat-table-scroll"><table class="stat-wide-table"><thead><tr>${labels.map(x=>`<th>${x}</th>`).join("")}</tr></thead>
        <tbody><tr>${pieces.map((x,i)=>`<td>${guideImage(x.image,x.name,"stat-table-icon")}<span>${escapeHTML(stats[i])}</span></td>`).join("")}</tr></tbody></table></div>
        <div class="substat-priority"><strong>부옵션 우선순위</strong><div>${["치명타 확률","치명타 피해","공격력"].map((s,i)=>`<span class="substat-chip"><b>${i+1}</b>${s}</span>`).join("")}</div></div>
    </section>
    <div class="detail-recommendations">
        <section class="detail-info-card"><h2>추천 ${game.weapon}</h2>
           <div class="guide-cones">${weapons.map((x,i)=>`<article class="guide-cone">${guideImage(x.image,x.name)}<div><div class="guide-cone-meta"><span class="guide-rarity">${i?"대체":"우선"}</span><strong>${escapeHTML(x.name)}</strong></div><p>${text[i]}</p></div></article>`).join("")}</div>
        </section>
        <section class="detail-info-card"><h2>추천 ${game.set}</h2>
            ${sets.map((x,i)=>`<div class="guide-set-heading">${guideImage(x.image,x.name)}<div><strong>${escapeHTML(x.name)}</strong><span>${i?"두 번째 세트":"첫 번째 세트"}</span></div></div>
            ${i===0 && (genshin||wuwa)?icons(pieces,genshin?"세트 구성":"에코 편성 예시"):""}
            <p class="guide-long-text">${i?"대체 조합을 선택할 때 챙길 부옵션과 교체 기준을 살펴봐요.":"세트 효과가 발동하는 조건과 스킬 사용 순서를 정리해요."}</p>`).join("")}
        </section>
    </div>
    <section class="detail-info-card detail-party-full"><h2>추천 파티 조합</h2>
        <div class="guide-party-members" style="--members:${team.length}">${team.map(x=>`<button type="button" class="guide-party-member" data-character="${escapeHTML(x.name)}">${guideImage(x.image,"")}<strong>${escapeHTML(x.name)}</strong></button>`).join("")}</div>
        <h3 class="guide-subtitle">파티원 및 대체 캐릭터 설명</h3>
        <div class="guide-party-note"><strong>${escapeHTML(c.name)} 중심의 편성 예시</strong><p>파티원 초상화를 누르면 해당 캐릭터의 스킬과 장비를 확인할 수 있어요.</p></div>
    </section>
    <section class="detail-info-card detail-growth"><h2>육성 정보</h2>
       <h3 class="guide-subtitle">스킬과 특성</h3>
       <div class="preview-skills">${c.skills.map(x=>`<article class="growth-skill"><div class="growth-skill-heading">${guideImage(x.image,"","growth-skill-icon")}<div><small>${escapeHTML(x.path)}</small><strong>${escapeHTML(x.name)}</strong></div></div></article>`).join("")}</div>
       ${icons(c.bonus,game.bonus)}${icons(c.tree,"스킬 트리")}
       <h3 class="guide-subtitle">필수 / 종결 스탯 예시</h3>
       <div class="growth-table-wrap"><table class="growth-table"><thead><tr><th>구분</th><th>공격력</th><th>치명타 확률</th><th>치명타 피해</th></tr></thead><tbody><tr><th>필수</th><td>1,800</td><td>60%</td><td>120%</td></tr><tr><th>종결</th><td>2,400</td><td>80%</td><td>160%</td></tr></tbody></table></div>
       ${c.art||c.card?`<details class="preview-art"><summary>캐릭터 일러스트 보기</summary>${guideImage(c.card,c.name,"preview-artwork")}${guideImage(c.art,c.name,"preview-artwork")}</details>`:""}
    </section>`;
}
