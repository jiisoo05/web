(() => {
  "use strict";
  const section = document.getElementById("general-redeem");
  const details = document.getElementById("general-redeem-list");
  if (!section || !details) return;
  const summary = document.getElementById("general-redeem-summary");
  const content = document.getElementById("general-redeem-content");
  const date = new Intl.DateTimeFormat("ko-KR", {timeZone:"Asia/Seoul", month:"long", day:"numeric", hour:"2-digit", minute:"2-digit", hourCycle:"h23"});
  const make = (tag,text,cls) => {
    const el=document.createElement(tag);
    if(text) el.textContent=text;
    if(cls) el.className=cls;
    return el;
  };
  const link = (url,text) => {
    if (!/^https:\/\//.test(url || "")) return null;
    const a=make("a",text);
    a.href=url;
    a.target="_blank";
    a.rel="noopener noreferrer";
    return a;
  };
  const deadline = row => (row.expiresAt || row.reviewAfter) ? Date.parse(row.expiresAt || row.reviewAfter) : Infinity;
  const usable = (row,now) => /^[A-Z0-9]{4,32}$/i.test(row.code || "") && row.status !== "reported-expired" && now < deadline(row);
  let game,catalog,videoCatalog,loadFailed=false,last="";
  function render() {
    if (!game) return;
    const entry=catalog?.games?.[game];
    const now=Date.now();
    const broadcasts=new Set((videoCatalog?.[game]?.broadcast?.codes || []).map(code=>code.toUpperCase()));
    const codes=(entry?.codes || []).filter(row=>usable(row,now)&&!broadcasts.has(row.code.toUpperCase())).sort((a,b)=>deadline(a)-deadline(b));
    const key=JSON.stringify([game,!!catalog,loadFailed,codes.map(row=>row.code)]);
    if(key===last)return;
    last=key;
    summary.textContent=game+" 일반 리딤코드"+(entry?" · "+codes.length+"개":"");
    const support=make("div","","general-redeem-support");
    const redeem=link(entry?.redeemUrl,"공식 코드 입력");
    if(redeem) support.append(redeem);
    if(entry?.instructions) support.append(make("p",entry.instructions));
    const guide=make("p",entry?"확인일 "+catalog.checkedOn+" · 공개 자료 기준이에요. 만료일 미공개 코드는 조기 종료되거나 계정마다 결과가 다를 수 있어요.":"코드 목록을 불러오는 중이에요.","general-redeem-muted");
    if(loadFailed)guide.textContent="코드 목록을 불러오지 못했어요. 새로고침해 주세요.";
    const list=make("ul","","general-redeem-grid");
    const status=make("p","","general-redeem-status");
    status.setAttribute("role","status");
    for(const row of codes){
      const li=make("li");
      const head=make("div","","general-redeem-code");
      const code=make("code",row.code);
      const copy=make("button","복사");
      copy.type="button";
      copy.setAttribute("aria-label",row.code+" 일반 리딤코드 복사");
      copy.addEventListener("click",async()=>{
        if(!usable(row,Date.now())) return render();
        try{
          await navigator.clipboard.writeText(row.code);
          status.textContent=row.code+" 복사 완료";
          copy.textContent="복사 완료";
          setTimeout(()=>{copy.textContent="복사";},1400);
        }catch{
          const range=document.createRange();
          range.selectNodeContents(code);
          const selected=window.getSelection();
          selected.removeAllRanges();
          selected.addRange(range);
          status.textContent="코드를 선택했어요. Ctrl+C로 복사해 주세요.";
        }
      });
      head.append(code,copy);
      li.append(head);
      const visual=window.renderArchiveRewards?.(row.items);
      if(visual)li.append(visual);
      else if(row.reward)li.append(make("p",row.reward));
      const expiration=row.expiresAt?date.format(new Date(row.expiresAt))+"까지 (한국 시간)":row.expirationNote||"만료일 미공개";
      li.append(make("p",(row.kind || (row.official?"공식 공개":"커뮤니티 목록"))+" · "+expiration,"general-redeem-muted"));
      if(row.note)li.append(make("p",row.note,"general-redeem-muted"));
      const source=link(row.source||entry.source,"출처");
      if(source)li.append(source);
      list.append(li);
    }
    if(entry&&!codes.length) guide.textContent="현재 확인된 일반 리딤코드가 없어요. 방송 리딤코드는 공식 영상 영역에서 확인해 주세요.";
    content.replaceChildren(support,guide,list,status);
  }
  window.showGeneralRedeem = next => {
    if(next!==game){
      game=next;
      if(game==="쁘띠플래닛") document.getElementById("planet").before(section);
      else document.getElementById("official-video-section").after(section);
    }
    render();
    if(location.hash==="#general-redeem")details.open=true;
  };
  window.addEventListener("hashchange",()=>{if(location.hash==="#general-redeem")details.open=true;});
  const read = path => fetch(path,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("data unavailable");return r.json();});
  Promise.all([read("./data/general-redeem.json"),read("./data/official-videos.json").catch(()=>({}))])
    .then(([all,videos])=>{catalog=all;videoCatalog=videos;render();setInterval(render,15_000);})
    .catch(()=>{loadFailed=true;render();});
})();
