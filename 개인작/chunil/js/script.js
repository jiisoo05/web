/* 전체 메뉴: 네이티브 대화상자로 키보드 포커스를 관리합니다. */
const menu = document.querySelector('#site-menu');
const menuButton = document.querySelector('.menu-btn');

if (menu && menuButton && typeof menu.showModal === 'function') {
  const closeButton = menu.querySelector('.menu-close');
  let destination = null;

  menuButton.addEventListener('click', () => {
    if (menu.open) return;
    menuButton.setAttribute('aria-expanded', 'true');
    menu.showModal();
    closeButton.focus();
  });

  closeButton.addEventListener('click', () => menu.close());
  menu.addEventListener('click', (event) => {
    if (event.target !== menu) return;
    const area = menu.getBoundingClientRect();
    const outside = event.clientX < area.left || event.clientX > area.right
      || event.clientY < area.top || event.clientY > area.bottom;
    if (outside) menu.close();
  });

  for (const link of menu.querySelectorAll('a[href^="#"]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const anchor = document.getElementById(link.hash.slice(1));
      if (!anchor) return;
      event.preventDefault();
      destination = anchor;
      menu.close();
    });
  }

  menu.addEventListener('close', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    if (!destination) {
      menuButton.focus({preventScroll: true});
      return;
    }
    const target = destination;
    destination = null;
    if (window.location.hash !== '#' + target.id) {
      window.history.pushState(null, '', '#' + target.id);
    }
    target.setAttribute('tabindex', '-1');
    target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  });
}

/* 연혁: 연도 탭, 화살표, 좌우 스와이프가 같은 선택 상태를 공유합니다. */
const historySection = document.querySelector('.history');

if (historySection) {
  const stories = [
    {
      year: '1949',
      title: '여정의 시작',
      description: '1949년 9월 30일, 천일여객자동차㈜ 설립.',
      image: 'img/history02.png',
      alt: '천일고속의 옛 단체 사진',
      caption: '오늘의 길에서 돌아보는 처음의 마음'
    },
    {
      year: '1970',
      title: '고속버스가 잇는 길',
      description: '도시와 도시를 잇고, 새로운 여정을 열어갔습니다.',
      image: 'img/history03.png',
      alt: '지난 시절 천일고속 차량',
      caption: '사람과 도시를 잇던 지난날의 모습'
    },
    {
      year: '오늘',
      title: '정성과 신뢰의 여정',
      description: '안전한 이동을 위해 오늘도 기본에 충실합니다.',
      image: 'img/figma/hero.webp',
      alt: '도로 위를 달리는 현재의 천일고속 차량',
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

  // 세 장을 미리 배치해 이미지 로딩과 설명 길이에 따른 높이 변화를 줄입니다.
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
