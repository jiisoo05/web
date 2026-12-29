(() => {
  "use strict";
  // A copy record is local to this browser, not a redeemed-code check.
  const prefix = "starlight-redeem-copy-v1:";
  const memory = new Set();
  const keyFor = (game, code) => prefix + encodeURIComponent(game) + ":" + code.trim().toUpperCase();
  const has = key => {
    if (memory.has(key)) return true;
    try { return localStorage.getItem(key) === "1"; } catch { return false; }
  };
  const update = (row, button, code, copied) => {
    row.classList.toggle("redeem-copied", copied);
    button.textContent = copied ? "✓ 복사함" : "복사";
    button.setAttribute("aria-label", code + (copied ? " 이미 복사함, 다시 복사" : " 복사"));
    button.title = copied ? "이미 복사한 코드입니다. 다시 복사할 수 있어요." : "리딤코드 복사";
  };
  function refreshKey(key) {
    for (const row of document.querySelectorAll("[data-redeem-copy-key]")) {
      if (key && row.dataset.redeemCopyKey !== key) continue;
      const button = row.querySelector("button");
      const code = row.querySelector("code");
      if (button && code) update(row, button, code.textContent, has(row.dataset.redeemCopyKey));
    }
  }
  function select(codeNode) {
    const range = document.createRange();
    range.selectNodeContents(codeNode);
    const selection = window.getSelection();
    if (!selection) return;
    selection.removeAllRanges();
    selection.addRange(range);
  }
  function record(key) {
    memory.add(key);
    try { localStorage.setItem(key, "1"); } catch { /* Session-only indicator if storage is blocked. */ }
    refreshKey(key);
  }
  window.archiveRedeemCopy = {
    bind({game, code, row, codeNode, button, status, isActive, onExpired}) {
      const key = keyFor(game, code);
      row.dataset.redeemCopyKey = key;
      update(row, button, code, has(key));
      button.addEventListener("click", async () => {
        if (!isActive()) { onExpired?.(); return; }
        let copied = false;
        try { await navigator.clipboard.writeText(code); copied = true; }
        catch {
          select(codeNode);
          try { copied = document.execCommand("copy"); } catch { /* Manual selection remains. */ }
        }
        if (copied) {
          record(key);
          status.textContent = code + " 복사 완료";
        } else {
          status.textContent = "코드를 선택했어요. Ctrl+C로 복사해 주세요.";
        }
      });
      // When the code is manually selected and copied, preserve that record too.
      codeNode.addEventListener("copy", () => {
        if (isActive() && window.getSelection()?.toString().trim() === code) {
          record(key);
          status.textContent = code + " 복사 완료";
        }
      });
    }
  };
  window.addEventListener("storage", event => {
    if (event.key === null) { memory.clear(); refreshKey(); }
    else if (event.key.startsWith(prefix)) {
      if (event.newValue === "1") memory.add(event.key);
      else memory.delete(event.key);
      refreshKey(event.key);
    }
  });
})();
