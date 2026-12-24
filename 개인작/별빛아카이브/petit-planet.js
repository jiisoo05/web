(() => {
  const $ = id => document.getElementById('pp-'+id);
  const panel = document.getElementById('planet');
  const nav = [...document.querySelectorAll('.nav a')];
  const q = $('q'), cards = $('cards');
  const tools = ['냄비','오븐','착즙기','만찬'];
  const icons = {요리:'🍳',물고기:'🐟',곤충:'🦋',작물:'🌱','해안 생물':'🐚',냄비:'🍲',오븐:'🥧',착즙기:'🥤',만찬:'🍽️'};
  const crops = '고추 마늘 토마토 감자 당근 양배추 가지 오이 벼 밀 옥수수 용과 멜론 파인애플 딸기 블루베리'.split(' ');
  const symbols = Object.fromEntries(crops.map((x,i)=>[x,'🌶️ 🧄 🍅 🥔 🥕 🥬 🍆 🥒 🌾 🌾 🌽 🌵 🍈 🍍 🍓 🫐'.split(' ')[i]]));
  const hints = {
    요리:'조리대에서 도구를 고르고 표시된 수량과 등급에 맞춰 넣어 주세요. 재료 여러 개는 띄어쓰기로 구분하세요. 분류로 찾은 조합은 따로 표시해요.',
    물고기:'물고기 그림자 앞에 찌를 던지고 물속으로 쑥 들어갈 때 낚싯대를 올려 주세요.',
    곤충:'잠자리채를 들고 천천히 접근한 뒤 곤충을 향해 휘둘러 주세요.',
    '해안 생물':'썰물과 밀물이 드나드는 바닷가에서 해변 채집 집게를 들고 생물을 조준해 잡으세요.',
    작물:'밭을 갈고 씨앗을 심은 뒤 물을 주세요. 재배는 사계절 가능해요. 다른 성계의 씨앗은 친구의 글렌 상점에서도 찾아보세요.'
  };
  const alias = {'쌀':'벼','계란':'달걀','채소':'야채','생선':'어류','물고기':'어류','믹서':'착즙기','바닷가재':'랍스터','블렌더':'착즙기'};
  const storage = 'archive-planet-stars-v1';
  let data, art={}, guide={}, prev, tab='요리', only=false, busy=false, stars=new Set();
  try {stars=new Set(JSON.parse(localStorage.getItem(storage)||'[]'))} catch {}
  const clean = x=>x.replace(/\s/g,'').toLowerCase();
  const add = (parent,tag,cls,str)=>{
    const el=document.createElement(tag);
    el.className=cls; el.textContent=str||''; parent.append(el); return el;
  };
  const imageKey = str=>str.normalize('NFKC').replace(/[\s·\-’'!?()（）]/g,'').toLowerCase();
  const artFor = row=>row[8] || art[tab]?.[row[0]+'|'+row[3]] || art[tab]?.[row[0]];
  const allRows = name=>name==='작물'&&guide.crops?.length?guide.crops:data[name];
  const gradeOf = row=>tab==='작물'?row[7] ?? -1:guide.grades?.[tab]?.[row[0]+'|'+row[3]] ?? guide.grades?.[tab]?.[row[0]] ?? -1;
  const gradeLabels = {
    요리:{3:'3등급 · 스페셜',2:'2등급 · 유니크',1:'1등급 · 일반'},
    작물:{4:'반짝반짝 환상',3:'스페셜 · 환상',2:'유니크 · 특이한/풍성한',1:'일반 수확',0:'비실한 수확'},
    생물:{3:'스페셜',2:'유니크',1:'일반'}
  };
  const labelFor = level=>(gradeLabels[tab]||gradeLabels.생물)[level]||'등급 미확인';
  const probabilityResult=row=>row[1]==='만찬'||Boolean(guide.from?.[row[0]]?.length);
  const iconImage = (parent,src,cls,lazy=true)=>{
    const img=add(parent,'img',cls);
    img.alt='';img.decoding='async';
    if(lazy)img.loading='lazy';
    img.src=src;
    return img;
  };
  const key = row=>JSON.stringify([tab,row[0],row[1]]);
  const options = (title,list)=>{
    const el=add($('options'),'select','');
    el.setAttribute('aria-label',title); el.add(new Option(title,''));
    for(const item of list) el.add(new Option(item,item));
    el.onchange=draw;
    return el;
  };
  function choose(name,term=''){
    tab=name; q.value=term;
    for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.tab===tab);
    $('options').replaceChildren();
    const values=i=>[...new Set(data[tab].map(x=>x[i]))].sort((a,b)=>a.localeCompare(b,'ko'));
    if(tab==='요리'){
      q.placeholder='요리나 재료 검색  ·  예) 토마토 밀';
      options('모든 도구',tools); options('모든 종류',['확률 획득','일반 요리','비밀 요리','혼합 요리','무작위']);
    } else if(tab==='작물'){
      q.placeholder='작물이나 씨앗 위치 검색';
      options('모든 작물',values(1)); options('모든 획득처',['글렌 상점','섬 상자','이웃 이벤트']);
    } else {
      q.placeholder='이름이나 서식지 검색';
      options('모든 계절',['봄','여름','가을','겨울']);
      options('시간대',['낮','밤']); options('날씨',['맑음','비','눈']);
      options('모든 지역',['헤샤','타파','아일랜드','눈맞이 시즌']);
      if(values(2).length>1)options('서식지',values(2));
    }
    const levels=[...new Set(allRows(tab).map(gradeOf).filter(v=>v>=0))].sort((a,b)=>b-a);
    if(levels.length) options('모든 등급',levels.map(labelFor)).dataset.gradeFilter='true';
    $('help').textContent=hints[tab]+(tab==='작물'?' 농사 레벨이 최고라면 환상 작물에서 반짝반짝 색상 변이가 나올 수 있어요.':tab==='요리'?' 요리 등급과 같은 요리의 완성도(★)는 달라요.':'  한국 시간으로 낮은 07~19시, 밤은 19~07시예요. 생물의 희귀도와 크기 별점(★)은 달라요.');
    drawRates();
    draw();
  }
  function eligible([n,r,p,t,w,s],[a,b,c,d,e]){
    if(tab==='요리')return (!a||r===a)&&(!b||(b==='확률 획득'?probabilityResult([n,r]):b===(w&&!w.startsWith('요리 Lv')?w:'일반 요리')));
    if(tab==='작물')return (!a||r===a)&&(!b||p.includes(b));
    return (!a||s==='연중'||s.includes(a))&&(!b||t==='종일'||t===b)&&(!c||w==='모든 날씨'||w===c)
      &&(!d||r.includes(d)||(['헤샤','타파'].includes(d)&&r==='전체 지역'))&&(!e||p===e);
  }
  function groups(term){
    const crop=allRows('작물').find(r=>clean(r[0])===term)||data.작물.find(r=>r[0]===term);
    if(crop)return [crop[1],...({'고추':['빨간 야채'],'토마토':['빨간 야채'],'당근':['노란 야채'],'양배추':['초록 야채'],'오이':['초록 야채'],'딸기':['빨간 과일']}[term]||[])];
    const fish=data.물고기.find(r=>clean(r[0])===term);
    if(fish)return ['어류',fish[2]==='바다'?'바닷물고기':'민물고기'];
    return [];
  }
  // Match named ingredients before category substitutions, using each slot once.
  function match(row,terms){
    const all=clean(row.slice(0,7).join(' '));
    if(!terms.length||clean(row[0]).includes(terms.join(''))||terms.length===1&&all.includes(terms[0]))return 0;
    if(tab!=='요리')return terms.every(x=>all.includes(x))?0:-1;
    const slots=row[2].split(' + ').flatMap(x=>Array(x.includes('×2')?2:1).fill(clean(x)));
    const meta=clean([row[0],row[1],row[4],row[5]].join(' '));
    function fit(i,rest){
      if(i===terms.length)return 0;
      const term=terms[i], word=alias[term]||term;
      if(!groups(word).length && (meta.includes(term)||meta.includes(word)))return fit(i+1,rest);
      let best=Infinity;
      rest.forEach((part,j)=>{
        const direct=part.includes(term)||part.includes(word);
        if(!direct&&!groups(word).some(g=>part.includes(g)))return;
        best=Math.min(best,(direct?0:1)+fit(i+1,rest.filter((_,k)=>j!==k)));
      });
      return best;
    }
    const score=fit(0,slots);
    return Number.isFinite(score)?score:-1;
  }
  function card(row,score){
    const [name,group,what,when,weather,season]=row, box=add(cards,'article','pp-item');
    const top=add(box,'div','pp-row');
    const visual=add(top,'span','pp-icon');
    visual.setAttribute('aria-hidden','true');
    const src=artFor(row);
    const fallback=()=>{visual.textContent=symbols[name]||icons[group]||icons[tab];};
    if(src) iconImage(visual,src,'pp-item-image').addEventListener('error',fallback,{once:true});
    else fallback();
    const title=add(top,'div','pp-title');
    add(title,'small','',tab==='요리'?[group,weather].filter(Boolean).join(' · '):group);
    add(title,'h3','',name);
    if(tab==='요리'&&probabilityResult(row))add(title,'small','pp-drop-badge',group==='만찬'?'확률 획득 · 환상의 만찬':'조리 시 상위 결과로도 획득');
    if(tab==='작물'&&row[6]&&row[6]!==name)add(title,'small','pp-crop-base',row[6]+' 수확물');
    const star=add(top,'button','pp-star');
    const paint=()=>{
      const set=stars.has(key(row));
      star.textContent=set?'★':'☆';star.setAttribute('aria-pressed',set);star.setAttribute('aria-label',name+' 즐겨찾기');
    };
    paint();
    star.onclick=()=>{
      const k=key(row);
      if(stars.has(k))stars.delete(k);else stars.add(k);
      try{localStorage.setItem(storage,JSON.stringify([...stars]))}catch{$('total').textContent='이 창에서만 별표를 유지해요.'}
      if(only)draw();else paint();
    };
    const tags=add(box,'div','pp-tags');
    const tag=(x,cls='')=>add(tags,'span',cls,x);
    if(tab==='요리'){
      if(group==='만찬')tag('요리 Lv.4부터 '+what+' 계열 조리 시 확률 획득','pp-gold');
      else what.split(' + ').forEach((x,i)=>{
        if(i)add(tags,'b','','+');
        const chip=tag(x,x.includes('최상급')?'pp-gold':x.includes('특상급')?'pp-purple':'');
        const icon=art.ingredients?.[imageKey(x.replace(/\s*×\s*\d+/g,''))];
        if(icon){
          chip.classList.add('pp-ingredient');
          const img=iconImage(chip,icon,'pp-ingredient-image');
          chip.prepend(img);
          img.addEventListener('error',()=>img.remove(),{once:true});
        }
      });
      add(box,'p','pp-note',[score?'분류로 일치':'','기력 +'+when,season].filter(Boolean).join(' · '));
      if(name==='진저브레드 쿠키'){
        add(box,'p','pp-note','별 선물 축제 한정 비법 · 아시아 서버 한국 시간 12월 25일 07:00~12월 28일 06:59에 모바이와 대화해 배워요.');
      }
      const from=guide.from?.[name];
      const into=guide.upgradeInto?.[name];
      if(from?.length || into || (group!=='만찬' && guide.recipeType?.[name])){
        const panel=add(box,'details','pp-chance');
        add(panel,'summary','',from?.length?'확률 획득 경로':into?'상위 결과와 만찬':'환상의 만찬 조건');
        if(from?.length)add(panel,'p','','요리 Lv.2부터 '+from.join(' · ')+' 조리 시 확률 획득. 원본 요리도 먼저 해금해야 해요.');
        if(into){
          add(panel,'p','','이 요리를 만들면 요리 Lv.2부터 ‘'+into+'’가 확률로 나올 수 있어요.');
          const target=add(panel,'button','pp-link','상위 요리 보기');
          target.onclick=()=>{only=false;choose('요리',into);$('tabs').scrollIntoView({block:'start'});};
        }
        if(group!=='만찬'&&guide.recipeType?.[name])add(panel,'p','','만찬은 '+guide.recipeType[name]+' 계열을 요리 Lv.4부터 조리할 때 노릴 수 있어요. 확률표는 위에서 확인하세요.');
      }
      const sources=[];
      for(const x of what.split(' + ')){
        const ingredient=x.split(' ')[0], crop=data.작물.find(c=>c[0]===ingredient);
        if(crop)sources.push(ingredient+' · '+crop[2]+'에서 씨앗 획득 → '+crop[3]+' 후 첫 수확');
        if(['우유','달걀','고기'].includes(ingredient))sources.push(ingredient+' · 글렌 상점 잡화·식재료에서 구매');
        if(['곡물류','과일류','야채류'].some(v=>x.includes(v)))for(const v of ['곡물류','과일류','야채류'])if(x.includes(v))sources.push(v+' · '+data.작물.filter(c=>c[1]===v).map(c=>c[0]).join(', '));
        if(/어류|물고기/.test(x))sources.push(x.includes('바닷')?'바다에서 낚시':x.includes('민물')?'강과 호수에서 낚시':'민물이나 바다에서 낚시');
        if(/해산물|조개류|게류|새우류|성게|랍스터/.test(x))sources.push('해안 생물 · 조간대에서 집게로 채집한 뒤 조리대에서 사용 가능한 분류를 확인하세요.');
      }
      if(weather==='혼합 요리')sources.push('자유 조리에서 다른 레시피와 겹치지 않는 재료로 시도하세요.');
      if(weather==='비밀 요리'&&name!=='진저브레드 쿠키')sources.push('조리 전에 해당 비밀 레시피를 먼저 해금하세요.');
      if(sources.length){
        const details=add(box,'details','');
        add(details,'summary','','재료와 조리 팁');
        for(const line of new Set(sources))add(details,'p','',line);
        if(name==='진저브레드 쿠키'){
          const link=add(add(details,'p',''),'a','','별 선물 축제 참여 방법');
          link.href='https://gameta.gg/petit-planet/ko/events/jingle-its-starry-surprise-day/';
        }
      }
    }else if(tab==='작물'){
      tag('연중 재배');tag('성장 '+when);tag('수확 '+weather);
      add(box,'p','pp-note','씨앗 · '+what);
      const b=add(box,'button','pp-link','이 작물로 요리 찾기 →');
      b.onclick=()=>{only=false;choose('요리',row[6]||name);$('tabs').scrollIntoView({block:'start'})};
    }else{
      tag(what);tag(season);tag(when==='종일'?'하루 종일':when==='낮'?'낮 07~19시':'밤 19~07시');tag(weather==='모든 날씨'?weather:weather+' 오는 날');
      add(box,'p','pp-note',tab==='곤충'?'잠자리채':tab==='해안 생물'?'해변 채집 집게':(what==='바다'?'바닷물고기':'민물고기')+' · 낚싯대');
    }
  }
  function draw(){
    if(!data)return;
    const controls=[...$('options').children];
    const filters=controls.filter(el=>el.dataset.gradeFilter!=='true').map(el=>el.value);
    const pickedGrade=controls.find(el=>el.dataset.gradeFilter==='true')?.value;
    const terms=q.value.trim().toLowerCase().split(/[\s,+]+/).filter(Boolean);
    const rows=allRows(tab);
    const hits=rows.filter(row=>(!only||stars.has(key(row)))&&eligible(row,filters)&&(!pickedGrade||labelFor(gradeOf(row))===pickedGrade))
      .map(row=>[row,match(row,terms),gradeOf(row)]).filter(x=>x[1]>=0)
      .sort((a,b)=>b[2]-a[2]||(tab==='요리'?Number(b[0][1]==='만찬')-Number(a[0][1]==='만찬'):0)||a[1]-b[1]||a[0][0].localeCompare(b[0][0],'ko'));
    $('stars').setAttribute('aria-pressed',only);
    $('stars').textContent=(only?'★':'☆')+' 즐겨찾기';
    $('total').textContent=tab+' '+hits.length+' / '+rows.length;
    cards.replaceChildren();
    if(!hits.length)add(cards,'p','pp-empty',only?'이 조건에 맞는 즐겨찾기가 없어요. 별표 버튼으로 저장해 보세요.':'일치하는 항목이 없어요. 검색어나 필터를 바꿔 보세요.');
    if(!guide.grades)return hits.forEach(hit=>card(...hit));
    let previous=null;
    const counts=hits.reduce((out,[,,rank])=>{out[rank]=(out[rank]||0)+1;return out;},{});
    for(const [row,score,rank] of hits){
      if(rank!==previous){
        const heading=add(cards,'h2','pp-grade-header pp-grade-'+rank,labelFor(rank));
        heading.dataset.grade=String(rank);
        add(heading,'small','',counts[rank]+'개');
        previous=rank;
      }
      card(row,score);
      cards.lastElementChild.dataset.grade=String(rank);
    }
  }
  function drawRates(){
    const host=$('rates');
    if(!host)return;
    host.replaceChildren();host.hidden=tab!=='요리'||!guide.upgradeRates?.length;
    if(host.hidden)return;
    const box=add(host,'details','pp-rate-box');
    add(box,'summary','','확률 요리 안내 · 상위 요리와 환상의 만찬');
    add(box,'p','','상위 요리는 요리 Lv.2부터 지정된 원본 레시피를 조리할 때 나와요. 환상의 만찬 8종은 요리 Lv.4부터 같은 계열을 조리할 때 나와요. 같은 요리의 2★ 완성도, 조미료 대성공은 별도예요.');
    const t=(title,columns,rows)=>{
      const table=add(box,'table','');
      add(table,'caption','',title);
      const thead=add(table,'thead',''); const head=add(thead,'tr','');
      columns.forEach(v=>add(head,'th','',v).scope='col');
      const body=add(table,'tbody','');
      rows.forEach(([level,...probs])=>{const tr=add(body,'tr','');add(tr,'th','','Lv.'+level).scope='row';probs.forEach(p=>add(tr,'td','',p+'%'));});
    };
    t('지정 상위 요리',['요리 실력','확률'],guide.upgradeRates);
    const columns=['요리 실력','0~19회','20~99회','100회 이상'];
    t('환상의 만찬 · 수프·음료수를 제외한 6계열',columns,guide.feastRates);
    t('환상의 만찬 · 수프·음료수',columns,guide.feastSoupRates);
  }
  async function init(){
    if(data||busy)return;
    busy=true;
    try{
      const [response, artwork, grades]=await Promise.all([
        fetch('./data/petit-planet.json'),
        fetch('./data/petit-planet-images.json').then(r=>r.ok?r.json():{}).catch(()=>({})),
        fetch('./data/petit-planet-grades.json').then(r=>r.ok?r.json():{}).catch(()=>({}))
      ]);
      if(!response.ok)throw Error();
      data=await response.json();
      art=artwork; guide=grades;
      for(const name of Object.keys(data)){
        const b=add($('tabs'),'button','');
        const sample=Object.values(art[name]||{})[0];
        if(sample)iconImage(b,sample,'pp-tab-image',false);
        else add(b,'span','pp-tab-emoji',icons[name]).setAttribute('aria-hidden','true');
        add(b,'span','',name);
        b.dataset.tab=name;b.onclick=()=>choose(name);
      }
      q.oninput=draw;
      $('stars').onclick=()=>{only=!only;draw()};
      $('reset').onclick=()=>{only=false;choose(tab)};
      choose(tab);
    }catch{
      $('total').textContent='도감을 불러오지 못했어요. ';
      add($('total'),'button','','다시 시도').onclick=init;
    }finally{busy=false}
  }
  window.showPlanet=active=>{
    if(active===!panel.hidden)return;
    panel.hidden=!active;
    document.body.classList.toggle('planet-mode',active);
    const url=new URL(location.href);
    if(active){
      prev=nav.map(a=>[a.hash,a.textContent]);
      nav[0].href='#pp-tabs';nav[0].textContent='생활 도감';
      nav[1].href='#pp-find';nav[1].textContent='도감 검색';
      url.searchParams.set('game','petit-planet');url.searchParams.delete('character');
      init();
    }else{
      nav.forEach((a,i)=>{[a.href,a.textContent]=prev[i]});
      url.searchParams.delete('game');
    }
    url.hash='';history.replaceState(history.state,'',url);
  };
})();

// Hide the time-limited official reward automatically, even if a visitor leaves the tab open.
(() => {
  const panel = document.getElementById('pp-archibao-event');
  if (!panel) return;
  const deadline = Date.parse('2026-12-25T11:00:00+09:00');
  const update = () => { panel.hidden = Date.now() >= deadline; };
  update();
  const timer = setInterval(() => { update(); if (panel.hidden) clearInterval(timer); }, 15000);
})();
