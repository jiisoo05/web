document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger);

  //Lenis는 마우스 휠 스크롤을 부드럽게 만들어 준다
  //GSAP ScrollTigger와 같이쓰면 스크롤 애니메이션도 더 자연스럽게 붙는다
  const lenis = new Lenis({
    //자동실행 대신 우리가 직접 프레임을 돌리게 한다
    autoRaf: false,
    //스크롤이 살짝 따라오는 시간을 정한다
    duration: 0.8,
    //들어온 값을 그대로 써서 일정한 속도감을 만든다
    easing: (t) => t,
    //마우스 휠 스크롤을 부드럽게 만든다
    smoothWheel: true,
    //터치 스크롤도 lenis흐름과 맞춘다
    syncTouch: true,
  });

  // 매 프레임마다 lenis와 scrolltrigger를 같이 업데이트 해야 스크롤 애니메이션이 어긋나지 않음
  function raf(time) {
    //지금 프레임의 시간을 lenis에게 알려준다
    lenis.raf(time);
    //ScrollTrigger가 현재 스크롤 위치를 다시 계산하게 한다
    ScrollTrigger.update();
    //다음 화면 프레임에서도 같은일을 반복한다
    requestAnimationFrame(raf);
  }
  //브라우저 애니메이션 프레임 루프를 시작한다
  requestAnimationFrame(raf);

  const siteHeader = document.getElementById('site_header');
  const menuToggle = document.getElementById('menu_toggle');
  const mobilePanel = document.querySelector('.mobile_panel');
  const navLinks = document.querySelectorAll('.mobile_nav a, .primary_nav a');

  //직전 스크롤 위치를 저장해서 방향을 비교한다
  let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    //해더가 없으면 더 진행하지 않는다
    if (!siteHeader) return;

    //lenis가 알려준 현재 스크롤 위치를 짧은 이름으로 담는다
    const y = scroll;

    //아래로 충분히 내렸고 첫 화면을 지난 상태면 헤더를 위로 숨긴다
    if (y > lastY + 4 && y > 120) {
      siteHeader.style.transform = 'translateY(-100%)'
    } else if (y < lastY - 4) {
      //원래 자리로 되돌린다
      siteHeader.style.transform = 'translateY(0)'
    }
    //다음 비교를 위해 현재 위치를 저장
    lastY = y;

    //스크롤이 움직였으니 현재 섹션메뉴 표시도 다시 맞춘다
    updateActiveFromViewport();
  });

  //모바일 메뉴 버튼을 누르면 메뉴 패널이 열리고 닫힌다
  if (menuToggle && mobilePanel) {
    menuToggle.addEventListener('click', () => {
      //is_open 클래스를 켜거나 끄고 , 결과를 true,false로 받는다
      const isOpen = mobilePanel.classList.toggle('is_open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    })
  }
  //메뉴 링크를 누를 뒤에는 모바일 메뉴를 닫아 화면을 다시 넓게 보여줌
  function closeMobileMenu() {
    if (!menuToggle || !mobilePanel) return;
    mobilePanel.classList.remove('is_open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  const sectionMap = [
    '#hero',
    '#projects',
    '#info',
    '#showcase',
    '#gallery',
    '#stats',
    '#contact',
  ]

  //화면의 42%지점에 가장 가까운 섹션을 현재 섹션으로 판단한다
  //맨아래 근처에는 contact 메뉴가 끝까지 active로 보이게 따로 처리한다
  function updateActiveFromViewport() {
    //문서 맨 아래에 가까운지 확인
    const isNearBottom = window.screenY + window.innerHeight >= document.documentElement.scrollHeight - 80;
    //맨 아래라면 마지막 contact 메뉴를 켠다
    if (isNearBottom) {
      setActiveByHref('#contact');
      return;
    }
    //화면 위에서 42% 내려온 지점을 현재 섹션 판단 기준으로 쓴다
    const checkPoint = window.innerHeight * 0.42;
    //아직 못찾았을 때 기본 active는 hero로 둔다
    let activeHref = '#hero';
    //가장 가까운 섹션을 찾기 위해 큰 숫자로 시작한다
    let actvieDistance = Infinity;
    //섹션 목록을 하나씩 돌면서 기준점과의 거리를 비교한다
    sectionMap.forEach((id) => {
      const section = document.querySelector(id);
      //섹션이 없으면 이번 항목을 건너뛴다
      if (!section) return;

      //화면 안에서 섹션의 현재 위치를 가져온다
      const rect = section.getBoundingClientRect();
      //기준점이 섹션안에 들어와 있는지 확인한다
      const isInside = rect.top <= checkPoint && rect.bottom >= checkPoint;
      //섹션 안이면 거리0, 밖이면 위/아래 경계중 더 가까운 거리로 계산
      const distance = isInside ? 0 : Math.min(Math.abs(rect.top - checkPoint), Math.abs(rect.bottom - checkPoint));

      //이번 섹션이 지금싸지 본 섹션보다 기준점에 더 가까우면 교체
      if (distance < actvieDistance) {
        //가장 가까운 거리 값을 갱신
        actvieDistance = distance;
        //active 로 켤 href도 이번 섹션 id로 바꾼다
        activeHref = id;
      }
      setActiveByHref(activeHref);
    });

  }

  function setActiveByHref(href) {
    //모든 메뉴 링크를 하나씩 확인한다
    navLinks.forEach((link) => {
      //현재 링크의 href가 켜야할 섹션 href와 같은지 비교
      const isSameLick = link.getAttribute('href') === href;
      //같은 링크면 active를 켜고 아니면 끈다
      link.classList.toggle('is_active', isSameLick);
    })
  }
  setActiveByHref('#hero');

  gsap.timeline({ default: { duration: 0.8, ease: 'power2.out' } })
    .to('.hero_title', { y: 0, opacity: 1 })
    .to('.hero_sub', { y: 0, opacity: 1 }, '<0.12')
    .to('.hero_cta', { y: 0, opacity: 1 }, '<0.12');




  document.querySelectorAll('.magnet_zone').forEach((zone) => {
    const btn = zone.querySelector('.cta_btn');
    //버튼이 없으면 자석 효과를 줄 대상도 없으니 멈춘다
    if (!btn) return;
    zone.addEventListener('mousemove', (e) => {
      //zone의 화면 위치와 크기를 가져온다
      const rect = zone.getBoundingClientRect();
      //마우스가 zone 중앙에서 가로로 얼마나 떨어졌는지 계산
      const x = e.clientX - (rect.left + rect.width / 2);
      //마우스가 zone 중앙에서 세로로 얼마나 떨어졌는지 계산
      const y = e.clientY - (rect.top + rect.height / 2);
      //계산한 거리의 10%만큼만 버튼을 움직여 과하지 않게 만든다
      btn.style.transform = `translate(${x * 0.1}px,${y * 0.1}px)`
    });

    zone.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0,0)`;
    })
  });


  //maquee는 같은 글자 줄을 여러개 복사해서 끝없이 흐르는 것 처럼 보이게 한다
  function marquee() {
    document.querySelectorAll('.maquee_wrap').forEach((wrap) => {
      const row = wrap.querySelector('.marquee_row');
      //기준 줄이 없으면 복사할 것도 없으니 건너띈다
      if (!row) return;

      //한 줄의 실제 가로 길이 저장
      const rowWidth = row.scrollWidth;

      for (let i = 1; i < 10; i += 1) {
        //기준 줄을 복사해서 wrapper 안에 추가
        wrap.appendChild(row.cloneNode(true));
      }
      const rows = wrap.querySelectorAll('.marquee_row');
      //현재 가로 이동 위치 저장
      let x = 0;

      //한 프레임마다 글자 줄을 조금씩 이동시키는 함수
      function step() {
        //reverse 클래스가 있으면 오른쪽, 없으면 왼쪽으로 움직임
        const dir = wrap.classList.contains('reverse') ? -1 : 1;
        //방향에 맞춰 현재 위치를 1px 씩 움직임
        x += dir;

        //모든 복제 줄의 위치를 각각 다시 계산
        rows.forEach((item, index) => {
          //현재 줄은 기본 위치에 자기순서만큼 rowWidth를 더해 배치
          let offset = x + index * rowWidth;
          //왼쪽으로 나가서 완전히 사라진 줄은 맨 오른쪽 뒤로 보낸다
          if (dir === -1 && offset <= -rowWidth) {
            offset += rowWidth * rows.length;
          } else if (dir === 1 && offset >= rowWidth) {
            //오른쪽으로 나가서 완전히 사라진 줄은 맨 왼쪽 앞으로 보낸다
            offset -= rowWidth * rows.length;
          }
          //계산한 위치를 실제 화면 이동으로 적용
          item.style.transform = `translateX(${offset}px)`;
        });

        //다음 프레임에서도 계속 움직이게 예약
        requestAnimationFrame(step);
      }
      //이 marquee 줄의 애니메이션을 시작
      requestAnimationFrame(step);
    });
  }
  //페이지에 있는 marquee들 실제로 실행
  marquee();

  //프로젝트 카드가 화면에 들어오면 아래에서 위로 나타난다
  gsap.to('.feature_card', {
    y: 0,
    opacity: 1,
    ease: 'power2.out',
    stagger: 0.22,
    scrollTrigger: {
      trigger: '.feature_list',
      start: 'top 55%',
      // - onEnter, onLeave, onEnterBack, and onLeaveBack
      //내려갈때 재생, 위로 벗어나면 다시 되감기
      toggleActions: "play reverse play reverse",
    }
  });

  //문장을 단어 단위 span으로 쪼갠다
  //이렇게해야 단어마다 시간차 애니메이션을 줄 수 있다
  function splitWords(selector, wordClass) {
    //selector에 맞는 텍스트 요소를 모두 찾는다
    document.querySelectorAll(selector).forEach((textEl) => {
      //textEl 요소 안의 텍스트를 가져와 앞뒤 공백을 제거한뒤에 공백 기준으로 나누어 배열로 만드는 코드
      const words = textEl.textContent.trim().split(/\s+/);
      textEl.innerHTML = words.map((word) => `<span class="${wordClass}">${word}</span>`).join(' ')
    });
  }

  //카드 제목의 strong 영역을 하나씩 처리
  document.querySelectorAll('.feature_card h3 strong').forEach((titEl) => {
    const lines = titEl.querySelectorAll('.title_line');
    lines.forEach((line) => {
      const words = line.textContent.trim().split(/\s+/);
      line.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(' ')
    });
  });
  //설명 문장도 motion_word 단어 span으로 나눔
  splitWords('.mtauto p.motion_phrase', 'motion_word')

  //카드 큰 제목은 단어가 하나씩 차례로 등장
  gsap.from('.feature_card .word', {
    y: 22,
    opacity: 0,
    ease: 'power2.out',
    stagger: 0.08,
    duration: 0.8,
    scrollTrigger: {
      trigger: '.feature_list',
      start: 'top 55%',
      // - onEnter, onLeave, onEnterBack, and onLeaveBack
      //내려갈때 재생, 위로 벗어나면 다시 되감기
      toggleActions: "play reverse play reverse",
    }
  });

  //카드 설명 문장도 단어 단위로 살짝 늦게 따라오게 만든다
  gsap.from('.feature_card .motion_word', {
    y: 18,
    opacity: 0,
    ease: 'power2.out',
    stagger: 0.035,
    duration: 0.7,
    scrollTrigger: {
      trigger: '.feature_list',
      start: 'top 55%',
      // - onEnter, onLeave, onEnterBack, and onLeaveBack
      //내려갈때 재생, 위로 벗어나면 다시 되감기
      toggleActions: "play reverse play reverse",
    }
  });

  //카드 위에 마우스를 올리면 빛이 따라다니는 것처럼 보이는 레이어를 만든다
  document.querySelectorAll('.feature_card').forEach((card) => {
    const glass = document.createElement('div');
    glass.className = 'glass_reflect';
    card.appendChild(glass);
    //카드 위에서 마우스가 움직일때마다 빛 위치를 바꾼다
    card.addEventListener('mousemove', (e) => {
      //카드의 화면 위치와 크기를 가져온다
      const rect = card.getBoundingClientRect();
      //마우스 x좌표 y좌표를 카드 안쪽 기준으로 바꾼다
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // 마우스 위치를 중심으로 노란 빛이 퍼지는 배경을 만든다.
      glass.style.background = `
      radial-gradient(
        circle at ${x}px ${y}px,
        rgba(240,222,68, 0.2),
        rgba(196,196,68, 0) 30%
      )
    `;
    });
    card.addEventListener('mouseleave', () => {
      glass.style.background = 'transparent';
    })
  });

  //카드 안쪽 레이어를 마우스 위치에 맞춰 살짝 기울인다
  //rotateX rotateY만 바꾸기
  document.querySelectorAll('.tit_card').forEach((card) => {
    const layer = card.querySelector('.tit_layer');
    //레이어가 없으면 이카드는 건너띈다
    if (!layer) return;

    //카드 위에서 마우스를 움직일때 기울기 값을 계산
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      //카드 안에서 마우스가 가로로 몇퍼센트 위치인지 계산
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      //console.log(px, py);
      //위아래 위치를 rotateX, Y 각도로 바꾼다
      const rx = (px - 0.5) * 15;
      const ry = (py - 0.5) * -22;
      //계산한 각도를 안쪽 레이어 transform에 적용
      layer.style.transform = `translateZ(0) rotateX(${rx}deg) rotateY(${ry}deg)`;

      card.addEventListener('mouseleave', () => {
        layer.style.transform = `translateZ(0) rotateX(0deg) rotateY(0deg)`;
      })
    });
  });

  const stickyBox = document.querySelector('.sticky_box');
  const processCards = gsap.utils.toArray('.info_section .projects_all .card');

  processCards.forEach((card, index) => {
    //카드 순서에 맞는 이미지 경로를 만든다
    const imgUrl = `asset/info${index + 1}.png`;

    //카드가 화면 중앙에 들어오는 순간 감지
    ScrollTrigger.create({
      trigger: card,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => changeBg(imgUrl),
      onEnterBack: () => changeBg(imgUrl),
    });
  });

  //sticky 박스의 이미지를 바로 바꾸면 딱딱해서 살짝 줄였다가 다시 키우며 교체
  function changeBg(imgUrl) {
    if (!stickyBox) return;

    gsap.to(stickyBox, {
      opacity: 0.72,
      scale: 0.88,
      duration: 0.2,
      onComplete: () => {
        stickyBox.style.backgroundImage = `url(${imgUrl})`;
        gsap.to(stickyBox, {
          opacity: 1,
          scale: 1,
          duration: 0.45,
        });
      }
    });
  }

  //처음 화면에 들어오기 전 기본 sticky 이미지를 1번으로 세팅
  changeBg(`asset/info1.png`);

  const pinBg = document.getElementById('pin_bg');
  const photos = gsap.utils.toArray('.photo');

  //showcase섹션은 화면을 고정한 상태에서 사진들이 차례대로 올라온다
  const pinTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.pin_scene',
      start: 'top top',
      //1800px 스크롤 하는 동안 타임라인이 진행된다
      end: '+=1800',
      //섹션을 화면에 고정해서 사진이 올라오는 무대를 만든다
      pin: true,
      //스크롤 위치와 애니메이션 진행도를 연결
      scrub: true,
      // pin이 시작될 때 생길 수 있는 튐을 줄인다.
      anticipatePin: 1,
      // 새로고침이나 리사이즈 때 값을 다시 계산한다.
      invalidateOnRefresh: true,
      // 내려갈 때만 재생하고, 다시 위에서 진입하면 초기화한다.
      toggleActions: 'play none none reset',
    }
  });

  //배경 이미지를 살짝 흐리고 키워서 뒤로 밀리는 느낌을 만든다
  pinTl.to(pinBg, {
    filter: 'blur(12px)',
    scale: 1.06,
    duration: 1,
    ease: 'none',
  });

  //사진마다 살짝 다른 각도와 giltch 효과를 줘서 디자인 갤러리 처럼 겹쳐 보이게 한다
  photos.forEach((photo, index) => {
    //사진이 등장하기 직전에 레이어 순서와 giltch 클래스를 조정
    pinTl.add(() => {
      //뒤에 나온 사진이 앞쪽에 쌓이도록 z-index 올림
      photo.style.zIndex = String(100 + index);
      photo.classList.add('glitch');
      //0.4초뒤에 glitch클래스를 제거해 효과를 끝낸다
      gsap.delayedCall(0.4, () => photo.classList.remove('glitch'));
    }, index * 0.22);

    //사진을 숨겨진 시작 상태에서 보이는 상태로 이동시킨다
    pinTl.fromTo(photo, {
      opacity: 0,
      y: 1080,
      scale: 0.4,
      filter: 'blur(6px)',
      rotate: (index % 2) ? 4 : -4,
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      rotate: (index % 2) ? 5 : -5,
      duration: 0.85,
      ease: 'power3.out',//빠르게 올라온 뒤 부드럽게 멈추게 한다
    }, index * 0.22)
  });

  //사진 묶음 전체를 마지막에 조금 위로 올려 장면이 마무리되는 느낌을 준다
  pinTl.to('.float_wrap', {
    yPercent: -6,
    duration: 0.8,
    ease: 'none',
  }, '>0.1');


  //가로 스크롤 섹션에서 실제로 옆으로 움직여야 되는 거리를 계산
  //track 전체 너비에서 화면에 이미 보이는 너비를 빼면 이동 거리만 남음
  function totalWidth() {
    const wrap = document.querySelector('.horizontal_section');
    const track = document.querySelector('.track');
    //필요한 요소가 없으면 이동 거리도 0으로 처리
    if (!wrap || !track) return 0;

    //전체 트랙 너비에서 현재 화면에 보이는 너비를 빼서 이동할 거리만 남긴다
    return Math.max(0, track.scrollWidth - wrap.clientWidth);
  }

  //horizontal_section은 세로 스크롤을 가로 이동으로 바꿔 보여줌
  const horizontalTween = gsap.to('.track', {
    //트랙을 왼쪽으로 이동시켜 오른쪽 카드들이 보이게 한다
    x: () => -totalWidth(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.horizontal_section',
      start: 'top top',
      //실제 이동 거리보다 더길게 잡아 앞뒤 여백 스크롤을 만든다
      end: () => '+=' + (totalWidth() + window.innerWidth * 0.45),
      //섹션을 화면에 고정해서 사진이 올라오는 무대를 만든다
      pin: true,
      //스크롤 위치와 애니메이션 진행도를 연결
      scrub: true,
      // pin이 시작될 때 생길 수 있는 튐을 줄인다.
      anticipatePin: 1,
      // 새로고침이나 리사이즈 때 값을 다시 계산한다.
      invalidateOnRefresh: true,
      // 내려갈 때만 재생하고, 다시 위에서 진입하면 초기화한다.
      toggleActions: 'play none none reset',
    }
  });

  // 케이스 이미지가 모두 같은 방식으로 나오면 지루해서, 여러 등장 방식을 돌려쓴다.
  const imageMotionPresets = [
    {
      x: 0,
      y: 96,
      scale: 0.86,
      rotate: -8,
      filter: 'blur(10px)',
      duration: 0.9,
      ease: 'power3.out',
    },
    {
      x: 120,
      y: 34,
      scale: 0.92,
      rotate: 9,
      filter: 'blur(8px)',
      duration: 1,
      ease: 'back.out(1.25)',
    },
    {
      x: -96,
      y: 70,
      scale: 1.08,
      rotate: -12,
      filter: 'blur(12px)',
      duration: 0.95,
      ease: 'power2.out',
    },
    {
      x: 24,
      y: -76,
      scale: 0.9,
      rotate: 11,
      filter: 'blur(14px)',
      duration: 1.05,
      ease: 'expo.out',
    },
  ];

  const imageMotionOffset = Math.floor(Math.random() * imageMotionPresets.length);

  //각 case_panel 안에서 텍스트는 순서대로, 이미지는 서로 다른 방향에서 등장
  document.querySelectorAll('.case_panel').forEach((article, articleIndex) => {
    const copyItems = article.querySelectorAll('.case_kicker,.case_copy h2,.case_copy p,.case_meta li');
    const caseImages = article.querySelectorAll('.case_image');

    //텍스트 요소들을 아래에서 위로 순서대로 등장 시킨다
    gsap.fromTo(copyItems, {
      y: 36,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        //현재 아티클을 기준으로 등장 타이밍을 잡는다
        trigger: article,
        //가로 스크롤 애니메이션 안에서 위치를 계산한다
        containerAnimation: horizontalTween,
        //패널 왼쪽이 화면 70% 지점에 오면 시작한다
        start: 'left 70%',
        // 다시 왼쪽으로 벗어나면 되감기만 한다.
        toggleActions: 'play none none reverse',
      }
    });

    //패널 안의 이미지들을 하나씩 다른 preset으로 등장
    caseImages.forEach((caseImage, imageIndex) => {
      //랜덤 시작점과 패널/이미지 순서를 섞어 사용할 preset 번호를 만든다
      const presetIndex = (imageMotionOffset + articleIndex + imageIndex) % imageMotionPresets.length;
      //실제로 적용할 모션 preset을 꺼낸다
      const preset = imageMotionPresets[presetIndex];
      //css에 이미 잡힌 기본 회전값을 읽어둔다
      const baseRotate = parseFloat(gsap.getProperty(caseImage, 'rotate')) || 0;
      gsap.fromTo(caseImage, {
        x: preset.x,
        y: preset.y,
        opacity: 0,
        scale: preset.scale,
        rotate: baseRotate + preset.rotate,
        filter: preset.filter,
      }, {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
        rotate: baseRotate,
        filter: 'blur(0px)',
        delay: imageIndex * 0.08,
        duration: preset.duration,
        ease: preset.ease,
        scrollTrigger: {
          trigger: article,
          containerAnimation: horizontalTween,
          //이미지 순서가 뒤로 갈수록 조금 더 늦게 시작한다
          start: `left ${70 - imageIndex * 6}%`,
          // 뒤로 스크롤하면 이미지를 다시 숨긴다.
          toggleActions: 'play none none reverse',
        }
      })
    })
  });

  //이미지나 폰트가 늦게 로드되면 섹션 위치가 달라질 수 있다
  //그때 스크롤 트리거 위치 계산을 다시 맞춰주는 함수
  function refreshScrollScenes() {
    //시작점과 끝점을 다시 계산하게 한다
    ScrollTrigger.refresh();
    //위치가 바뀐 뒤 active 메뉴도 다시 맞춤
    updateActiveFromViewport();
  }
  window.addEventListener('resize', () => {
    refreshScrollScenes();
  });
  window.addEventListener('load', () => {
    refreshScrollScenes();
    setTimeout(refreshScrollScenes, 500);
    //document.fonts가 있는 브라우저라면 폰트 로딩도 기다린다
    if (document.fonts) {
      //폰트가 모두 준비된 뒤 스크롤트리거 위치를 다시 맞춘다
      document.fonts.ready.then(refreshScrollScenes);
    }
  });

  const statCounters = [...document.querySelectorAll('[data-count-to]')].map((el) => ({
    el,
    end: parseInt(el.getAttribute('data-count-to'), 10),
    padLength: parseInt(el.getAttribute('data-pad') || '0', 10),
    state: { val: 0 },
  }));
  const statsSection = document.querySelector('.stats_section');
  let hasPlayedStats = false;

  // 숫자 앞에 0을 붙여야 할 때 data-pad 값만큼 자리수를 맞춘다.
  function setStatValue(counter, value) {
    // 소수점이 생긴 애니메이션 값을 정수로 내린다.
    counter.el.textContent = String(Math.floor(value)).padStart(counter.padLength, '0');
  }

  // 카운터를 다시 00부터 시작할 수 있게 초기화한다.
  function resetStatCounters() {
    // 카운터가 다시 재생될 수 있도록 재생 기록을 꺼둔다.
    hasPlayedStats = false;

    // 준비된 카운터를 모두 처음 상태로 되돌린다.
    statCounters.forEach((counter) => {
      // 진행 중이던 숫자 애니메이션이 있으면 멈춘다.
      gsap.killTweensOf(counter.state);
      // 내부 숫자 상태를 0으로 바꾼다.
      counter.state.val = 0;
      // 화면에 보이는 숫자도 00 상태로 맞춘다.
      setStatValue(counter, 0);
    });
  }

  // 통계 섹션이 보이면 00에서 목표 숫자까지 올라가게 만든다.
  function playStatCounters() {
    // 이미 한 번 재생했다면 같은 위치에서 중복 실행하지 않는다.
    if (hasPlayedStats) return;
    // 지금부터는 재생한 상태로 표시한다.
    hasPlayedStats = true;

    // 각 숫자 카운터를 목표값까지 올린다.
    statCounters.forEach((counter) => {
      // 혹시 남아 있는 이전 애니메이션을 먼저 멈춘다.
      gsap.killTweensOf(counter.state);
      // 시작 숫자를 0으로 맞춘다.
      counter.state.val = 0;
      // 화면 표시도 0으로 초기화한다.
      setStatValue(counter, 0);

      // state.val 값을 목표 숫자까지 부드럽게 증가시킨다.
      gsap.to(counter.state, {
        // HTML data-count-to에 적어둔 목표 숫자까지 간다.
        val: counter.end,
        // 숫자가 올라가는 전체 시간을 정한다.
        duration: 1.35,
        // 끝에 가까울수록 부드럽게 느려지게 한다.
        ease: 'power2.out',
        // 값이 바뀔 때마다 화면 숫자도 같이 바꾼다.
        onUpdate() {
          // 현재 애니메이션 값을 화면에 표시한다.
          setStatValue(counter, counter.state.val);
        },
        // 애니메이션이 끝나면 정확한 목표 숫자로 한 번 더 맞춘다.
        onComplete() {
          // 반올림 오차 없이 마지막 숫자를 고정한다.
          setStatValue(counter, counter.end);
        },
      });
    });
  }

  // ScrollTrigger가 놓치는 상황을 줄이려고 실제 화면에 보이는지도 직접 확인한다.
  function playStatCountersIfVisible() {
    // 통계 섹션이 없으면 확인할 대상이 없으니 멈춘다.
    if (!statsSection) return;

    // 통계 섹션이 현재 화면에서 어디에 있는지 가져온다.
    const rect = statsSection.getBoundingClientRect();
    // 섹션이 화면 안쪽에 어느 정도 들어왔는지 판단한다.
    const isStatsVisible = rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.12;

    // 실제로 보이는 상태라면 카운터를 실행한다.
    if (isStatsVisible) {
      // 중복 실행 방지는 playStatCounters 안에서 처리한다.
      playStatCounters();
    }
  }

  // ScrollTrigger와 IntersectionObserver를 같이 써서 카운터가 안 보이는 상황을 줄인다.
  if (statCounters.length && statsSection) {
    // 페이지 시작 시 숫자를 00으로 맞춘다.
    resetStatCounters();

    // ScrollTrigger로 통계 섹션 진입을 감지한다.
    ScrollTrigger.create({
      // 통계 섹션을 감지 기준으로 삼는다.
      trigger: statsSection,

      start: 'top top',
      // 섹션 bottom이 화면 위를 지나면 종료로 본다.
      end: 'bottom top',
      // 아래로 들어올 때 카운터를 재생한다.
      onEnter: playStatCounters,
      // 위로 다시 들어올 때도 카운터를 재생한다.
      onEnterBack: playStatCounters,
      // 스크롤 중에도 보이는지 한 번 더 확인한다.
      onUpdate: playStatCountersIfVisible,
      // ScrollTrigger가 새로 계산될 때도 보이는지 확인한다.
      onRefresh: playStatCountersIfVisible,
      // 통계 섹션보다 위로 완전히 돌아가면 다시 00으로 초기화한다.
      onLeaveBack: resetStatCounters,
    });

    // 브라우저가 IntersectionObserver를 지원하면 보조 감지를 하나 더 붙인다.
    if ('IntersectionObserver' in window) {
      // 실제 화면 교차 여부를 감시할 observer를 만든다.
      const statsObserver = new IntersectionObserver((entries) => {
        // entries 중 하나라도 화면에 들어왔는지 확인한다.
        if (entries.some((entry) => entry.isIntersecting)) {
          // 화면에 들어왔다면 카운터를 재생한다.
          playStatCounters();
        }
      }, {
        // 18% 정도만 보여도 진입으로 판단한다.
        threshold: 0.18,
        // 아래쪽은 조금 일찍 벗어난 것으로 보게 여백을 준다.
        rootMargin: '0px 0px -10% 0px',
      });

      // 통계 섹션을 실제 감시 대상으로 등록한다.
      statsObserver.observe(statsSection);
    }
  }
  //마지막 cta버튼도 화면에 들어오면 자연스럽게 나타난다
  gsap.to('.cta_section .cta_btn', {
    x: 0,
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.cta_section',
      start:'top 80%',
      toggleActions:'play none none reset',
    }
  })
});//end