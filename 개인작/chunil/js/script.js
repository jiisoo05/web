// 공고의 접수 시작일과 마감일을 한국 시간 기준으로 모두 포함합니다.
const recruitShortcut = document.querySelector('.recruit-shortcut');
if (recruitShortcut) {
  const label = recruitShortcut.querySelector('.recruit-label');
  const periods = [...document.querySelectorAll('#recruit .recruit-lead')]
    .map(lead => [...lead.querySelectorAll('time[datetime]')].map(time => time.dateTime));
  const koreaDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

  function refreshRecruitShortcut() {
    const today = koreaDate.format(new Date());
    const hiring = periods.some(([start, end]) => start <= today && today <= end);
    recruitShortcut.classList.toggle('is-hiring', hiring);
    label.textContent = hiring ? '채용중' : '채용공고';
  }

  refreshRecruitShortcut();
  window.addEventListener('pageshow', refreshRecruitShortcut);
  document.addEventListener('visibilitychange', refreshRecruitShortcut);
  window.setInterval(refreshRecruitShortcut, 60000);
}

// 화면 중앙을 지나는 장면에 맞춰 왼쪽 노선도를 갱신합니다.
const route = document.querySelector('.talent-route');
if (route) {
  const links = [...route.querySelectorAll('a')];
  const stops = links.map(link => document.querySelector(link.hash));
  let active = -1;
  let queued = false;
  function markStop() {
    queued = false;
    let index = 0;
    stops.forEach((stop, i) => {
      if (stop.getBoundingClientRect().top <= innerHeight * .5) index = i;
    });
    if (index === active) return;
    active = index;
    route.style.setProperty('--progress', index / (links.length - 1));
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleStop() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(markStop);
  }
  window.addEventListener('scroll', scheduleStop, {passive:true});
  window.addEventListener('resize', scheduleStop);
  window.addEventListener('load', scheduleStop);
  markStop();
}

/* 연혁: 연도 탭, 화살표, 좌우 스와이프가 같은 선택 상태를 공유합니다. */
const historySection = document.querySelector('.history');

if (historySection) {
  const stories = [
    {
      year: '1949',
      title: '여정의 시작',
      description: '1949년 9월 30일, 천일여객자동차㈜가 문을 열었습니다. 사람과 사람을 잇는 천일의 여정이 시작됐습니다.',
      image: 'img/history01.png',
      alt: '옛 거리에 서 있는 버스',
      caption: '천일의 첫걸음, 거리 위의 버스'
    },
    {
      year: '1970',
      title: '도시와 도시를 잇다',
      description: '천일이 고속버스 운행을 시작했습니다. 고향으로 돌아가는 길에도, 낯선 도시로 떠나는 길에도 천일이 함께했습니다.',
      image: 'img/history03.png',
      alt: '터미널에 정차한 옛 고속버스',
      caption: '다음 출발을 기다리는 고속버스'
    },
    {
      year: '1977',
      title: '더 큰 신뢰를 향해',
      description: '1977년 6월 23일, 한국증권거래소에 주식을 상장했습니다. 승객과 함께 걸어온 길에 주주들도 동행하게 됐습니다.',
      image: 'img/history02.png',
      alt: '한자리에 모인 사람들의 옛 단체 사진',
      caption: '천일의 역사를 함께 써 온 사람들'
    },
    {
      year: '2021',
      title: '이동에 편리함을 더하다',
      description: '차량 내 무료 와이파이 서비스를 안내했습니다. 이동 중에도 안부를 전하고, 도착지에서 갈 곳을 찾아볼 수 있도록 했습니다.',
      image: 'img/history04.png',
      alt: '도로 위를 달리는 흰색과 노란색 버스',
      caption: '차 안에서도 이어지는 일상'
    },
    {
      year: '오늘',
      title: '변함없는 마음으로',
      description: '출발 전 차량을 살피고, 한 분 한 분을 맞이합니다. 오늘도 천일고속은 안전하고 편안한 여정을 준비합니다.',
      image: 'img/figma/hero.webp',
      alt: '푸른 하늘 아래 도로를 달리는 고속버스',
      caption: '사람과 사람을 잇는 길, 천일고속'
    }
  ];

  const tabs = [...historySection.querySelectorAll('[data-history]')];
  const deck = historySection.querySelector('.history-deck');
  const panel = historySection.querySelector('.history-main');
  const status = historySection.querySelector('#history-status');
  const viewport = document.createElement('div');
  viewport.className = 'history-window';
  panel.before(viewport);

  historySection.style.setProperty('--story-steps', stories.length - 1);

  // 모든 슬라이드를 미리 배치해 이미지 로딩과 설명 길이에 따른 높이 변화를 줄입니다.
  const slides = stories.map((story, index) => {
    const slide = index === 0 ? panel : panel.cloneNode(true);
    if (index) slide.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    const photo = slide.querySelector('.history-photo img');
    photo.src = story.image;
    photo.alt = story.alt;
    slide.querySelector('.history-preview img').src = stories[(index + 1) % stories.length].image;
    slide.querySelector('.history-year').textContent = story.year;
    slide.querySelector('h3').textContent = story.title;
    slide.querySelector('.history-text p:last-child').textContent = story.description;
    slide.querySelector('figcaption').textContent = story.caption;
    slide.setAttribute('aria-hidden', String(index !== 0));
    viewport.append(slide);
    return slide;
  });

  let current = 0;
  let touchStart = null;

  function showStory(next, focus = false) {
    const index = (next + stories.length) % stories.length;
    if (focus) tabs[index].focus();
    if (index === current) return;

    for (const slide of slides) slide.classList.remove('slide-in', 'slide-out');
    viewport.style.setProperty('--drift', next > current ? '-8%' : '8%');
    viewport.style.setProperty('--from', next > current ? '100%' : '-100%');
    slides[current].classList.add('slide-out');
    slides[current].setAttribute('aria-hidden', 'true');
    slides[index].classList.add('slide-in');
    slides[index].setAttribute('aria-hidden', 'false');
    historySection.style.setProperty('--story-index', index);
    current = index;
    for (const [i, tab] of tabs.entries()) tab.setAttribute('aria-pressed', String(i === index));
    status.textContent = stories[index].year + ' ' + stories[index].title;
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => showStory(Number(tab.dataset.history)));
    tab.addEventListener('keydown', (event) => {
      const key = event.key;
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
      event.preventDefault();
      const index = Number(tab.dataset.history);
      showStory(key === 'Home' ? 0 : key === 'End' ? stories.length - 1 : index + (key === 'ArrowLeft' ? -1 : 1), true);
    });
  }

  historySection.querySelector('.history-prev').addEventListener('click', () => showStory(current - 1));
  historySection.querySelector('.history-next').addEventListener('click', () => showStory(current + 1));

  deck.addEventListener('touchstart', (event) => {
    const t = event.touches[0];
    touchStart = event.touches.length === 1 ? {x:t.clientX,y:t.clientY} : null;
  }, {passive: true});

  deck.addEventListener('touchcancel', () => { touchStart = null; }, {passive:true});
  deck.addEventListener('touchend', (event) => {
    if (!touchStart || !event.changedTouches.length) return;
    const touch = event.changedTouches[0];
    const x = touch.clientX - touchStart.x;
    const y = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.4) showStory(current + (x < 0 ? 1 : -1));
  }, {passive:true});
}

/* 요소가 처음 화면에 들어올 때만 연출합니다. */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -5% 0px' });

  const groups = [
    ['.history-text', ':scope > *'],
    ['.service-title', 'p, h2, .service-more'],
    ['.service-parcel-copy', ':scope > *'],
    ['.service-info', 'h3, p'],
    ['.service-talent-heading', ':scope > *'],
    ['.service-value-copy', ':scope > *']
  ];
  for (const [section, lines] of groups) {
    for (const group of document.querySelectorAll(section)) {
      group.querySelectorAll(lines).forEach((line, index) => {
        line.classList.add('journey-copy');
        line.style.setProperty('--line-delay', (index * 115) + 'ms');
      });
    }
  }
  const targets = [
    '.journey-copy', '.history-frame', '#quick-title',
    '.quick-item', '.news h2', '.news-list li', '.history-title',
    '.service-photo', '.service-values li',
    '#recruit-title', '.recruit-lead > div', '.recruit-action',
    '.recruit-guide h4', '.recruit-guide > p', '.recruit-guide dl > div',
    '.guide-links', '.benefits header', '.benefits li', '.site-footer'
  ];
  for (const element of document.querySelectorAll(targets.join(', '))) {
    element.classList.add('reveal');
    observer.observe(element);
  }
}

// 주소로 특정 섹션을 열거나 뒤로 돌아왔을 때는 읽던 위치를 유지합니다.
function playRoadIntro() {
  const intro = document.querySelector('.road-intro');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || motion.matches || location.hash || scrollY ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
    intro?.remove();
    return;
  }

  const hero = intro.parentElement;
  const video = intro.querySelector('video');
  const button = intro.querySelector('button');
  const controller = new AbortController();
  const { signal } = controller;
  const content = hero.querySelectorAll('.hero-header, .hero-text');
  let startY;
  let timer = setTimeout(finish, 2400);
  let frame;

  // 세로 화면에서 멀리 있던 버스를 따라가다가 사진의 초점에 맞춥니다.
  function trackBus() {
    const t = video.currentTime;
    const pan = Math.min(1, Math.max(0, (t - 1.6) / 3.3));
    const focus = 49 - 13 * pan * pan * (3 - 2 * pan);
    video.style.objectPosition = focus.toFixed(2) + '% 65%';

    // 재생 시간 기준으로 마지막 1초만 부드럽게 감속합니다.
    const remaining = video.duration - t;
    if (remaining < 1) {
      const progress = Math.min(1, 1 - remaining);
      const rate = 1 - .65 * progress * progress * (3 - 2 * progress);
      if (Math.abs(video.playbackRate - rate) >= .03) video.playbackRate = rate;
    }
    frame = requestAnimationFrame(trackBus);
  }

  function finish() {
    if (signal.aborted) return;
    controller.abort();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    content.forEach(el => el.inert = false);
    if (document.activeElement === button) hero.querySelector('.hero-logo').focus({ preventScroll: true });
    if (intro.hidden || motion.matches) {
      video.pause();
      intro.remove();
      return;
    }
    intro.inert = true;
    hero.classList.toggle('intro-skipped', !video.ended);
    hero.classList.add('intro-release');
    const holdWheel = event => {
      if (!event.ctrlKey && event.deltaY > 0) event.preventDefault();
    };
    hero.addEventListener('wheel', holdWheel, { passive: false });
    function cleanup() {
      hero.removeEventListener('wheel', holdWheel);
      video.pause();
      intro.remove();
    }
    const fallback = setTimeout(cleanup, 1300);
    intro.addEventListener('animationend', () => {
      clearTimeout(fallback);
      cleanup();
    }, { once: true });
  }

  video.addEventListener('playing', () => {
    if (scrollY || location.hash || document.activeElement !== document.body) return finish();
    clearTimeout(timer);
    timer = setTimeout(finish, 12000);
    intro.hidden = false;
    trackBus();
    content.forEach(el => el.inert = true);
  }, { signal, once: true });
  video.addEventListener('error', finish, { signal });
  video.addEventListener('ended', finish, { signal });
  motion.addEventListener('change', finish, { signal });
  window.addEventListener('scroll', finish, { signal, once: true });
  window.addEventListener('pagehide', finish, { signal });
  window.addEventListener('keydown', event => {
    if (['Escape', 'ArrowDown', 'PageDown', ' '].includes(event.key) && !intro.hidden) {
      event.preventDefault();
      finish();
    } else if (intro.hidden) finish();
  }, { signal });
  intro.addEventListener('wheel', event => {
    if (event.deltaY <= 0 || event.ctrlKey) return;
    event.preventDefault();
    finish();
  }, { passive: false, signal });
  intro.addEventListener('touchstart', event => {
    startY = event.touches[0].clientY;
  }, { passive: true, signal });
  intro.addEventListener('touchmove', event => {
    if (event.touches.length === 1 && startY - event.touches[0].clientY > 24) finish();
  }, { passive: true, signal });
  intro.addEventListener('click', finish, { signal });
  video.muted = true;
  video.src = video.dataset.src;
  video.play().catch(finish);
}
playRoadIntro();
