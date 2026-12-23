"use strict";

const setupMetrics = {
    speed:["속도",""], cr:["치명타 확률","%"], cd:["치명타 피해","%"], er:["에너지 회복효율","%"],
    hp:["HP",""], def:["방어력",""], atk:["공격력",""], elation:["환락도","%"],
    ehr:["효과 명중","%"], res:["효과 저항","%"], break:["격파 특수효과","%"], healing:["치유량 보너스","%"],
    em:["원소 마스터리",""], am:["이상 마스터리",""], ap:["이상 장악력",""],
    impact:["충격력",""], pen:["관통률","%"], regen:["에너지 자동 회복",""],
    spCharge:["필살기 충전 효율","%"], spBreak:["격파 강화",""],
    spResCr:["공명 치명타 확률","%"], spResCd:["공명 치명타 배율","%"],
    spAtkPct:["공격력 비율","%"], spHpPct:["HP 비율","%"], spDefPct:["방어력 비율","%"]
};
const setupStoreKey = "starlight-setup-recent-v1";
const silverPalaceGame="실버 팰리스";
const setupRateKeys=new Set(["cr","spResCr"]);
const fmtSetup = value => new Intl.NumberFormat("ko-KR", { maximumFractionDigits:2 }).format(value);
const setupValid = n => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= 1000000;
function setupMetric(game,key) {
    if (key==="er" && game==="원신") return ["원소 충전 효율","%"];
    if (key==="er" && game==="명조") return ["공명 효율","%"];
    if (game==="명조" && key==="cr") return ["크리티컬","%"];
    if (game==="명조" && key==="cd") return ["크리티컬 피해","%"];
    return setupMetrics[key]||[key,""];
}
function recordSetup(history,record) {
    return [record,...history.filter(x=>!(x.game===record.game && x.name===record.name))].slice(0,5);
}
function setupGoals(row,custom={}) {
    const goals={};
    if(row.preview)return goals;
    for(const key of row.fields){
        const refs=(row.refs||[]).filter(r=>r.key===key&&["종결 참고","참고 범위"].includes(r.label)&&r.numeric?.lo>0);
        if(refs.length===1 && !(setupRateKeys.has(key)&&refs[0].numeric.lo>100)) goals[key]=refs[0].numeric.lo;
        if(setupValid(custom[key])&&custom[key]>0&&(!setupRateKeys.has(key)||custom[key]<=100))goals[key]=custom[key];
    }
    return goals;
}
function evaluateSetup(game,row,values,custom={}) {
    const goals=setupGoals(row,custom), keys=Object.keys(goals);
    const checks=keys.filter(k=>setupValid(values[k])).map(k=>{
        const [name,unit]=setupMetric(game,k),goal=goals[k],value=values[k];
        const gap=Math.max(0,goal-value);
        return {k,name,goal,value,unit,gap,ratio:Math.min(1,value/goal),
            delta:fmtSetup(gap)+(unit?"%p":""),custom:custom[k]>0};
    }).sort((a,b)=>a.ratio-b.ratio);
    const missing=keys.filter(k=>!setupValid(values[k])).map(k=>setupMetric(game,k)[0]);
    const score=checks.length?Math.floor(checks.reduce((sum,x)=>sum+x.ratio,0)*100/checks.length+1e-8):null;
    const grade=score===null?"":score===100?"S":score>=90?"A":score>=75?"B":"C";
    return {checks,missing,score,grade};
}

function computeSetup(game,row,values,custom={}) {
    const entered=row.fields.filter(key=>setupValid(values[key]));
    if (!entered.length) return null;
    const silver=game==="스타레일" && row.name.replace(/\s/g,"")==="은랑LV.999";
    const report={title:row.preview?"출시 전 참고용 점검":row.name+" 세팅 점검",
        next:row.preview?"출시판에서 조건과 능력치가 달라질 수 있어요."
            :"공략의 우선 스탯과 아래 입력값을 확인해 보세요. 파티나 장비 조건이 다르면 참고 수치도 달라져요.",
        values:entered.map(k=>{
            const [label,unit]=setupMetric(game,k);
            let note="";
            if (k==="cr" && values.cr>=100) note="입력한 상태에선 치명타 확률이 이미 100%에 도달했어요.";
            if (silver && k==="speed") note=values.speed>=160
                ?"A2 행적을 열었다면 환락도 증가 효과가 발동하는 구간이에요."
                :"현재 수치로는 속도 160 조건에 못 미쳐요.";
            return {key:k,label,value:fmtSetup(values[k])+unit,note};
        }),
        refs:(row.refs||[]).filter(r=>entered.includes(r.key)).map(r=>{
            const n=r.numeric,val=values[r.key];
            const unit=setupMetric(game,r.key)[1], measures=unit==="%"?"%p":"";
            let comparison="";
            if(n && !row.preview && (r.operator==="gt"||r.operator==="gte")){
                const met=r.operator==="gt"?val>n.lo:val>=n.lo;
                comparison=met?"입력값은 수치 조건을 충족해요."
                    :r.operator==="gt"&&val===n.lo?"기준과 같아요. "+r.value+"여야 해요."
                    :"수치 조건 미충족 · "+r.value+" 필요";
            }else if(n && !row.preview){
                if (val<n.lo) comparison="표시된 비교값보다 "+fmtSetup(n.lo-val)+measures+" 낮음";
                else if(n.hi!==null && val>n.hi) comparison="표시된 범위보다 "+fmtSetup(val-n.hi)+measures+" 높음";
                else comparison=n.hi!==null?"표시된 참고 범위 안":"표시된 비교값 이상";
            }
            return {...r,comparison};
        })
    };
    if (silver && setupValid(values.speed)) {
        if (values.speed<160){
            report.title="행적 발동까지 속도 "+fmtSetup(160-values.speed)+" 더 필요해요";
            report.next="먼저 전투 중 속도 160을 맞춰 주세요. 아래 등급은 별도로 설정한 목표값을 기준으로 계산해요.";
        } else {
            report.title="속도 행적 조건을 채웠어요";
            report.next=values.cr>=100 ? "치명타 확률이 충분하니 다음 유물은 치명타 피해와 속도를 비교해 보세요." :
                "실제로 딜을 넣는 상태의 치명타 확률도 확인해 보세요. 추가 버프가 켜지면 100%를 넘지 않는지 같이 살펴보세요.";
        }
    }else if (!row.preview && entered.includes("cr") && values.cr>=100){
        report.next="입력한 상태에선 치명타 확률 100%를 넘기는 옵션에 더 투자할 필요가 없어요. 다른 우선 스탯을 확인해 보세요.";
    }else if(!row.preview){
        const ownTip=row.guide?.find(x=>x.label==="다음 조정"||x.label==="먼저 확인")||(game===silverPalaceGame?row.guide?.[0]:null);
        if(ownTip) report.next=ownTip.text;
    }
    report.speed=values.speed;
    report.rating=evaluateSetup(game,row,values,custom);
    if(!row.preview&&game==="원신"&&row.guide?.some(x=>x.text.includes("1:2"))&&setupValid(values.cr)&&setupValid(values.cd)){
        const cr=Math.min(100,values.cr),cd=values.cd;
        const gap=2*cr-cd;
        report.balance="치명타 중심 세팅의 전투 중 1:2 비율을 기준으로, "+
            (gap>0?"현재 확률을 유지하면 치명타 피해를 "+fmtSetup(gap)+"%p 더 올려보세요.":
            gap<0&&cr<100?"현재 피해를 유지하면 치명타 확률을 "+fmtSetup(Math.min(100-cr,-gap/2))+"%p 더 올려보세요.":
            "두 수치가 균형을 이루거나 확률 상한에 도달했어요.")+" 이 비율은 등급에 포함되지 않아요.";
    }
    return report;
}

if (typeof document !== "undefined") (() => {
    const $=id=>document.getElementById("setup-"+id);
    const make=(tag,text,cls)=>{
        const n=document.createElement(tag);
        if(text!==undefined) n.textContent=text;
        if(cls)n.className=cls;
        return n;
    };
    const entry=(title,contents)=>{
        const box=make("div"),dd=make("dd");
        dd.append(...contents);
        box.append(make("dt",title),dd);
        return box;
    };
    const option=(label,value)=>{
        const n=make("option",label);
        n.value=value;
        return n;
    };
    const normal=s=>s.normalize("NFKC").toLocaleLowerCase("ko").replace(/[^\p{L}\p{N}]/gu,"");
    const byName=(game,name)=>catalog[game]?.find(row=>row.name===name);
    const game=$("game"),select=$("name"),search=$("search"),fields=$("fields"),form=$("form"),result=$("result");
    let catalog={},current=null,history=[],storageReady=true;
    try{
        const saved=JSON.parse(localStorage.getItem(setupStoreKey)||"[]");
        if(Array.isArray(saved)) history=saved.filter(x=>x && typeof x.game==="string" && typeof x.name==="string" && x.values && typeof x.values==="object").slice(0,5);
    }catch{storageReady=false;}
    function persist(){
        if (!storageReady) return false;
        try { localStorage.setItem(setupStoreKey,JSON.stringify(history));return true; }
        catch { storageReady=false;return false; }
    }
    function renderHistory(){
        $("history-count").textContent=history.length+" / 5";
        $("history-message").textContent=!storageReady?
            "브라우저 저장을 쓸 수 없어 이 탭이 열려 있는 동안만 기록이 남아요."
            :history.length?"캐릭터를 누르면 저장한 세팅을 다시 볼 수 있어요.":"저장한 캐릭터가 아직 없어요.";
        $("history").replaceChildren(...history.map(x=>{
            const li=make("li"), open=make("button",x.name), del=make("button","삭제");
            open.type=del.type="button";
            open.append(make("span",x.game+" · "+Object.entries(x.values).filter(([,n])=>setupValid(n)).map(([key,n])=>setupMetric(x.game,key)[0]+" "+fmtSetup(n)+setupMetric(x.game,key)[1]).slice(0,2).join(" · ")));
            del.setAttribute("aria-label",x.name+" 기록 삭제");
            open.addEventListener("click",()=>{
                if(!byName(x.game,x.name)) return;
                game.value=x.game;
                search.value="";
                refreshChoices(x.name);
                showProfile(x.values,x.targets);
                showResult(computeSetup(game.value,current,x.values,x.targets));
                $("form-message").textContent="저장한 세팅을 불러왔어요.";
            });
            del.addEventListener("click",()=>{
                history=history.filter(r=>r!==x);
                persist();
                renderHistory();
                $("history-title").setAttribute("tabindex","-1");
                $("history-title").focus({preventScroll:true});
            });
            li.append(open,del);
            return li;
        }));
    }
    function refreshChoices(preferred=select.value){
        const pool=catalog[game.value]||[],q=normal(search.value);
        const found=pool.filter(row=>normal(row.name).includes(q));
        select.replaceChildren(...found.map(row=>option(row.name+(row.preview?" (출시 전)":""),row.name)));
        select.disabled=!found.length;
        if(found.some(row=>row.name===preferred)) select.value=preferred;
        $("load").textContent=found.length ? (q?found.length+"개 검색 결과":pool.length+"개 캐릭터·형태") : "검색 결과가 없어요.";
    }
    function renderSilverGear(data){
        const panel=$("gear-panel");
        panel.hidden=!data?.length;
        panel.open=false;
        $("gear-content").replaceChildren(...(data||[]).map(item=>{
            const cell=make("article",undefined,"setup-gear-item");
            cell.append(make("small",item.label+" · "+item.badge,"setup-hint"),make("h3",item.name));
            if(item.image){
                const icon=make("img");icon.src=item.image;icon.alt="";icon.width=54;icon.height=54;icon.loading="lazy";cell.append(icon);
            }
            if(item.slots?.length){
                const slots=make("ul",undefined,"setup-gear-slots");
                for(const {label,image} of item.slots){
                    const part=make("li"),pic=make("img");pic.src=image;pic.alt="";pic.width=46;pic.height=46;pic.loading="lazy";
                    part.append(pic,make("span",label));slots.append(part);
                }
                cell.append(slots);
            }
            if(item.description)cell.append(make("p",item.description));
            return cell;
        }));
    }
    function showProfile(values={},targets={}){
        current=byName(game.value,select.value);
        result.hidden=true;
        $("form-message").textContent="";
        $("stat-card").hidden=!current;
        $("guide").hidden=!current?.guide?.length;
        $("archive").href=game.value===silverPalaceGame?"./?game=silver-palace":"./";
        renderSilverGear(current?.gear);
        if(!current) return;
        const isSilverPalace=game.value===silverPalaceGame;
        document.getElementById("stat-context").textContent=isSilverPalace
            ?"능력치 화면에서 확인되는 항목만 입력하세요. 비율 칸에는 % 수치를, 격파 강화는 단위 없이 입력하면 돼요. 일반 치명타와 공명 치명타는 별개예요."
            :"아는 수치만 입력해도 돼요. 파티 버프가 들어간 상태와 전투 전 수치를 섞지 마세요.";
        $("goal-help").textContent=isSilverPalace
            ?"아직 공통 종결 수치가 정해지지 않아 직접 입력한 목표로만 등급을 계산해요. 장비 발동 조건은 결과에서 별도로 확인할 수 있어요."
            :"공략에 수치가 있는 항목은 권장 범위의 시작값을 사용해요. 파티나 장비에 맞게 목표를 직접 입력할 수 있어요. 기준이 없는 항목은 평가에서 제외해요.";
        $("character").textContent=current.name==="은랑LV.999"?"은랑 Lv.999":current.name;
        $("character-meta").textContent=[game.value,current.meta].filter(Boolean).join(" · ");
        $("character-role").textContent=current.role;
        $("preview").hidden=!current.preview;
        const portrait=$("portrait");
        portrait.hidden=!current.image;
        delete portrait.dataset.portraitRarity;
        portrait.removeAttribute("title");
        if(["4","5","A","S"].includes(String(current.rarity))) {
            portrait.dataset.portraitRarity=["5","S"].includes(String(current.rarity))?"5":"4";
            portrait.title=game.value==="젠레스 존 제로"?current.rarity+"급":current.rarity+"성";
        }
        portrait.onload=()=>{portrait.hidden=false;};
        portrait.onerror=()=>{portrait.hidden=true;};
        if(current.image)portrait.src=current.image;
        else portrait.removeAttribute("src");
        $("example").hidden=current.name!=="은랑LV.999" || game.value!=="스타레일";
        fields.replaceChildren(...current.fields.map(key=>{
            const [text,unit]=setupMetric(game.value,key),input=make("input"),label=make("label",text);
            const id="setup-stat-"+key;
            input.id=id;
            input.name=key;
            input.type="number";
            input.step="any";
            input.min=key==="speed"?"1":"0";
            input.max="1000000";
            input.inputMode="decimal";
            input.placeholder="수치 입력";
            if(setupValid(values[key]))input.value=String(values[key]);
            label.htmlFor=id;
            if(unit)label.append(make("span",unit,"setup-optional"));
            label.append(input);
            return label;
        }));
        const defaults=setupGoals(current);
        $("goal-box").hidden=!!current.preview;
        $("goal-box").open=!current.preview&&!Object.keys(defaults).length;
        $("goals").replaceChildren(...current.fields.map(key=>{
            const [name,unit]=setupMetric(game.value,key);
            const label=make("label",name+" 목표"+(unit?" (%)":"")),input=make("input");
            input.type="number";input.min="0.01";input.step="any";input.max=setupRateKeys.has(key)?"100":"1000000";
            input.inputMode="decimal";input.name=key;input.placeholder=defaults[key]?"공략 "+fmtSetup(defaults[key]):"직접 설정";
            if(setupValid(targets[key]))input.value=String(targets[key]);
            label.append(input);
            return label;
        }));
        $("guide-content").replaceChildren(...current.guide.map(x=>entry(x.label,[make("p",x.text)])));
        const source=$("guide-source");
        source.hidden=!(current.source||current.guideUrl);
        source.textContent=current.guideUrl?"별빛 아카이브 전체 공략 보기":"공략 참고 출처";
        if(!source.hidden)source.href=current.guideUrl||current.source;
    }
    function showResult(report){
        if(!report)return;
        const {checks,missing,score,grade}=report.rating;
        const panel=$("assessment");
        panel.replaceChildren();
        panel.hidden=!!current.preview;
        if(score!==null){
            const head=make("div",undefined,"grade-head");
            const summary=make("div");
            summary.append(make("strong",(missing.length?"부분 평가":"목표 달성률")+" · "+score+"%"),
                make("p",checks.length+"개 평가 항목 중 "+checks.filter(x=>!x.gap).length+"개 목표 달성","setup-hint"));
            head.append(make("span",grade,"grade-letter grade-"+grade),summary);
            panel.append(head);
            const first=checks[0];
            const silver=current.name.replace(/\s/g,"")==="은랑LV.999"&&game.value==="스타레일";
            const speedFirst=silver&&setupValid(report.speed)&&report.speed<160;
            if(!speedFirst){
                report.title=first.gap?first.name+" "+first.delta+" 더 올려보세요":"평가한 스탯이 모두 목표에 도달했어요";
                if(first.gap)report.next=first.name+" 목표는 "+fmtSetup(first.goal)+first.unit+"예요. 목표 대비 가장 부족한 항목부터 표시했어요.";
                else report.next="파티 버프를 적용한 상태에서도 필요한 조건을 충족하는지 확인해 보세요.";
            }
            if(missing.length)panel.append(make("p","미입력 · "+missing.join(", ")+"은 등급에서 제외했어요.","setup-hint"));
        }else if(!current.preview){
            if(game.value===silverPalaceGame){
                report.next+=(report.refs.length?" 장비의 수치 조건은 아래에서 따로 볼 수 있어요.":"")+" 등급은 ‘목표 설정’에서 수치를 직접 넣으면 표시돼요.";
            }else{
                report.title="비교할 목표를 설정해 주세요";
                report.next="입력한 스탯에 공통 권장 수치가 없어요. 위의 ‘목표 설정’에서 원하는 값을 넣고 다시 점검해 주세요.";
            }
            if(report.balance){report.title="치명타 균형 점검";report.next=report.balance+" 등급을 보려면 목표 설정에서 비교할 수치를 입력해 주세요.";}
        }
        const list=$("breakdown");
        list.replaceChildren();
        for(const x of checks){
            const meter=make("progress");meter.max=1;meter.value=x.ratio;
            meter.setAttribute("aria-label",x.name+" 목표 달성률");
            const item=report.values.find(v=>v.key===x.k);
            const line=make("div",undefined,"grade-line");
            line.append(make("span",item.value+" / "+fmtSetup(x.goal)+x.unit+(x.custom?" · 직접 설정":" · 공략 목표")),
                make("strong",x.gap?"+"+x.delta+" 필요":"목표 달성",x.gap?"grade-gap":"grade-ok"));
            list.append(entry(x.name,[line,meter,...(item.note?[make("p",item.note)]:[])]));
        }
        for(const item of report.values.filter(v=>!checks.some(x=>x.k===v.key))){
            list.append(entry(item.label,[make("strong",item.value),make("span"," · 평가 제외","setup-optional"),...(item.note?[make("p",item.note)]:[])]));
        }
        if(report.balance&&score!==null&&!checks.some(x=>x.k==="cr"||x.k==="cd"))list.append(entry("치명타 확률과 피해",[make("p",report.balance)]));
        $("result-title").textContent=report.title;
        $("next").textContent=report.next;
        $("criteria").hidden=score===null;
        $("reference-box").hidden=!report.refs.length;
        $("reference-box").open=game.value===silverPalaceGame&&report.refs.length>0;
        $("reference-results").replaceChildren(...report.refs.map(r=>{
            const contents=[make("strong",(r.set?r.set+" · ":"")+r.value)];
            if(r.comparison)contents.push(make("p",r.comparison+(r.set?"":" · 필수 컷이 아닌 공략 참고")));
            if(r.note)contents.push(make("p",r.note));
            return entry(setupMetric(game.value,r.key)[0]+" · "+r.label,contents);
        }));
        result.hidden=false;
        result.focus();
    }
    function readValues(container=fields){
        return Object.fromEntries([...container.querySelectorAll("input")].filter(i=>i.value!==""&&i.validity.valid).map(i=>[i.name,i.valueAsNumber]));
    }
    $("goals").addEventListener("invalid",()=>{$("goal-box").open=true;},true);
    form.addEventListener("submit",e=>{
        e.preventDefault();
        if(!current)return;
        const values=readValues(),targets=readValues($("goals")),report=computeSetup(game.value,current,values,targets);
        if(!report){
            $("form-message").textContent="스탯을 하나 이상 입력해 주세요.";
            fields.querySelector("input")?.focus();
            return;
        }
        history=recordSetup(history,{game:game.value,name:current.name,values,targets});
        const didSave=persist();
        renderHistory();
        $("form-message").textContent=didSave?"최근 점검에 저장했어요.":"이 탭에서만 기록할 수 있어요.";
        showResult(report);
    });
    form.addEventListener("input",()=>{result.hidden=true;$("form-message").textContent="";});
    $("example").addEventListener("click",()=>{
        const example={speed:158,cr:90,cd:140};
        showProfile(example);
        showResult(computeSetup(game.value,current,example));
        $("form-message").textContent="예시 결과예요. 최근 점검에는 저장하지 않았어요.";
    });
    game.addEventListener("change",()=>{
        search.value="";
        refreshChoices(game.value==="스타레일"?"은랑LV.999":"");
        showProfile();
    });
    search.addEventListener("input",()=>{
        const previous=current?.name;
        refreshChoices();
        if (select.value!==previous) showProfile();
    });
    select.addEventListener("change",()=>showProfile());
    fetch("./data/setup-roster.json",{cache:"no-cache"})
        .then(r=>{if(!r.ok)throw new Error();return r.json();})
        .then(data=>{
            catalog=data;
            const order=["스타레일","원신","명조","젠레스 존 제로",silverPalaceGame].filter(g=>catalog[g]?.length);
            if(!order.length)throw new Error();
            game.replaceChildren(...order.map(g=>option(g,g)));
            const params=new URLSearchParams(location.search);
            const requested=params.get("game")==="silver-palace"?silverPalaceGame:params.get("game");
            if(order.includes(requested))game.value=requested;
            const selectedId=params.get("character");
            const requestedCharacter=(catalog[game.value]||[]).find(c=>selectedId&&(c.id===selectedId||c.name===selectedId));
            game.disabled=search.disabled=false;
            refreshChoices(requestedCharacter?.name||(game.value==="스타레일"?"은랑LV.999":""));
            showProfile();
            history=history.filter(x=>byName(x.game,x.name));
            renderHistory();
        })
        .catch(()=>{$("load").textContent="캐릭터 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.";});
})();
