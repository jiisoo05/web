(() => {
    "use strict";
    const root = document.getElementById("officialVideoPanel");
    if (!root) return;

    const dateLabel = new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Seoul", month: "long", day: "numeric", hour: "numeric", minute: "2-digit"
    });
    const dayKey = date => new Date(date.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const validId = id => /^[A-Za-z0-9_-]{11}$/.test(id || "");
    const dateText = date => dateLabel.format(date) + " (한국 시간)";
    const channelId = id => /^UC[A-Za-z0-9_-]{22}$/.test(id || "");
    let activeGame;
    let catalog;
    let lastView = "";
    const El = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    };
    const link = (url, text, cls) => {
        const a = El("a", cls, text);
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        return a;
    };
    const videoLink = v => "https://www.youtube.com/watch?v=" + v.id;

    async function copyCode(code, button, status) {
        try {
            await navigator.clipboard.writeText(code);
            button.textContent = "복사 완료";
            status.textContent = code + " 복사 완료";
            setTimeout(() => { button.textContent = "복사"; }, 1600);
        } catch {
            const range = document.createRange();
            range.selectNodeContents(button.previousElementSibling);
            const selection = getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status.textContent = "자동 복사가 안 돼 코드를 선택했어요. Ctrl+C로 복사해 주세요.";
        }
    }

    function render() {
        const row = catalog?.[activeGame];
        if (!row) return;
        const broadcast = row.broadcast;
        const now = new Date();
        const starts = new Date(broadcast?.startsAt);
        const expires = new Date(broadcast?.expiresAt);
        const hasDate = Number.isFinite(+starts);
        const onDay = hasDate && dayKey(now) === dayKey(starts);
        const playableBroadcast = validId(broadcast?.id) && !broadcast.short;
        const regular = row.latest?.short === false && validId(row.latest.id) ? row.latest : null;
        const replay = !onDay && !regular && playableBroadcast && starts < now;
        const featured = onDay ? (playableBroadcast ? broadcast : null) : replay ? broadcast : regular;
        const activeCodes = hasDate && +now >= +starts && +now < +expires && Array.isArray(broadcast?.codes)
            ? broadcast.codes.filter(code => /^[A-Z0-9_-]{4,40}$/i.test(code))
            : [];
        const key = JSON.stringify([activeGame, onDay, featured?.id, activeCodes, +now >= +expires, +now >= +starts]);
        if (key === lastView) return;
        lastView = key;

        const meta = El("div", "official-video-meta");
        meta.append(El("span", "official-video-badge", onDay ? "오늘 공식방송" : replay ? "최근 공식방송 다시보기" : "최신 공식 영상"));
        const fallback = channelId(row.channel) ? "https://www.youtube.com/channel/" + row.channel : "";
        const info = El("div", "official-video-info");
        info.append(meta, El("h3", "", (onDay ? broadcast.title : featured?.title) || "최신 공식 영상"));
        const posted = onDay || replay ? starts : new Date(featured?.publishedAt);
        if (Number.isFinite(+posted)) info.append(El("p", "official-video-date", dateText(posted)));
        const links = El("div", "official-video-links");
        if (validId(featured?.id)) links.append(link(videoLink(featured), "유튜브에서 보기"));
        if (fallback) links.append(link(fallback, "한국 공식 채널"));
        if (!onDay && playableBroadcast && broadcast.id !== featured?.id) links.append(link(videoLink(broadcast), "최근 공식방송 다시보기"));
        info.append(links);
        const main = El("div", "official-video-main");
        if (validId(featured?.id)) {
            const thumb = link(videoLink(featured), "", "official-video-thumbnail");
            thumb.setAttribute("aria-label", (onDay || replay ? "공식방송" : "최신 영상") + " 유튜브에서 보기");
            const img = El("img");
            img.src = "https://i.ytimg.com/vi/" + featured.id + "/hqdefault.jpg";
            img.alt = "";
            img.loading = "lazy";
            img.addEventListener("error", () => { img.hidden = true; });
            const play = El("span", "official-video-play", "▶");
            play.setAttribute("aria-hidden", "true");
            thumb.append(img, play);
            main.append(thumb);
        }
        main.append(info);

        const side = El("div", "official-video-codes");
        side.append(El("h3", "", "방송 리딤코드"));
        const status = El("p", "official-video-status");
        const live = El("p", "official-video-feedback");
        live.setAttribute("role", "status");
        if (activeCodes.length) {
            status.textContent = dateText(expires) + "까지";
            side.append(status);
            const list = El("ul", "official-code-list");
            for (const code of activeCodes) {
                const li = El("li");
                const button = El("button", "", "복사");
                button.type = "button";
                button.setAttribute("aria-label", code + " 복사");
                button.addEventListener("click", () => {
                    if (Date.now() >= +expires) return render();
                    copyCode(code, button, live);
                });
                li.append(El("code", "", code), button);
                list.append(li);
                const rewards=window.renderArchiveRewards?.(window.archiveBroadcastRewards?.[activeGame]?.[code]);
                if (rewards) {
                    const rewardRow=El("li", "archive-official-rewards");
                    rewards.setAttribute("aria-label", code + " 보상");
                    rewardRow.append(rewards);
                    list.append(rewardRow);
                }
            }
            side.append(list);
            if (row.redeemUrl) side.append(link(row.redeemUrl, "공식 코드 입력"));
            if (row.redeemInstructions) side.append(El("p", "", row.redeemInstructions));
            if (broadcast.source) side.append(link(broadcast.source, "코드 출처"));
            side.append(live);
        } else {
            status.textContent = onDay && !(+now >= +expires)
                ? "공식 코드가 확인되면 여기에 표시됩니다."
                : "지금 복사할 수 있는 공식방송 코드가 없어요.";
            side.append(status);
        }

        root.replaceChildren(main, side);
        root.hidden = false;
    }

    window.showOfficialVideos = game => { activeGame = game; render(); };
    fetch("./data/official-videos.json", { cache: "no-cache" })
        .then(response => {
            if (!response.ok) throw new Error("video data unavailable");
            return response.json();
        })
        .then(data => {
            catalog = data;
            render();
            setInterval(render, 15_000);
        })
        .catch(() => { root.hidden = true; });
})();
