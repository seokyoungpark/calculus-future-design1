/**
 * ============================================================
 * 미적분 × 미래 디자인 — 메인 스크립트
 * HTML / CSS / JS 분리 · 함수별 모듈 구성
 * ============================================================
 */

'use strict';

/* ============================================================
   1. 데이터 — 실생활 예시 & 미래 디자인 카드
   ============================================================ */

/** 실생활 미적분 활용 예시 */
const EXAMPLE_DATA = [
  {
    title: '① 건축 디자인',
    subtitle: '곡선 건축물',
    desc: '곡면을 미적분으로 계산하여 구조 안정성과 공간 활용을 높입니다. 곡률이 큰 부분의 응력 분포를 적분으로 분석하고, 최적의 곡면을 설계합니다.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    fallback: 'architecture'
  },
  {
    title: '② 의료기기',
    subtitle: '의수 · 의료기기',
    desc: '인체 곡선을 미분하여 표면의 기울기를 분석하고, 적분으로 부피와 착용감을 계산합니다. 환자별 맞춤형 의수 디자인에 활용됩니다.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
    fallback: 'medical'
  },
  {
    title: '③ 자동차 디자인',
    subtitle: '자동차',
    desc: '공기저항을 줄이기 위한 곡면 설계에 미적분이 필수입니다. 속도 변화율(미분)과 유선형 곡면의 적분 계산으로 연비와 안전성을 동시에 확보합니다.',
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    fallback: 'car'
  },
  {
    title: '④ 스마트폰 디자인',
    subtitle: '스마트폰',
    desc: '곡면 디자인과 인체공학적 그립감은 곡률(미분)과 표면적(적분) 계산으로 최적화됩니다. 손에 닿는 곡면의 각도를 수학적으로 설계합니다.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    fallback: 'phone'
  },
  {
    title: '⑤ 항공기',
    subtitle: '비행기',
    desc: '날개의 곡률과 양력 계산은 미적분의 대표적 응용입니다. 공기 흐름의 변화율을 미분으로, 양력을 적분으로 계산하여 비행 성능을 극대화합니다.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80',
    fallback: 'plane'
  },
  {
    title: '⑥ AI 로봇',
    subtitle: '로봇',
    desc: '관절 운동을 미분으로 속도·가속도를 제어하고, 적분으로 이동 경로와 자세를 계산합니다. 부드럽고 정밀한 동작 설계의 핵심입니다.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    fallback: 'robot'
  }
];

/** 미래 디자인 제안 */
const FUTURE_DATA = [
  {
    name: 'AI 의료기기',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    desc: '실시간 생체 신호를 분석하여 질병을 조기에 감지하는 웨어러블 진단 기기.',
    value: '의료 접근성 향상, 조기 진단으로 생명 구조',
    principle: '신호 변화율(미분) · 누적 데이터(적분)',
    detail: '센서 데이터를 미분하여 순간적인 심박 변화를 분석하고, 적분을 이용하여 누적 스트레스 지수를 계산하여 더욱 정확한 건강 상태를 예측합니다.'
  },
  {
    name: '자율주행 휠체어',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    desc: '장애물을 스스로 회피하고 최적 경로를 찾는 지능형 이동 보조 기기.',
    value: '이동권 보장, 독립적 생활 지원',
    principle: '속도·가속도(미분) · 이동 거리(적분)',
    detail: '속도와 가속도를 미분으로 실시간 계산하여 급격한 움직임을 방지하고, 적분으로 이동 거리와 배터리 소모를 예측하여 안전한 경로를 설계합니다.'
  },
  {
    name: '친환경 건축',
    image: 'https://images.unsplash.com/photo-1518005029751-eb5a5dc50b30?w=800&q=80',
    desc: '자연 채광과 통풍을 최적화한 곡면형 에너지 효율 건축물.',
    value: '탄소 배출 감소, 지속 가능한 도시',
    principle: '곡면 표면적(적분) · 일사량 변화(미분)',
    detail: '건물 곡면의 표면적을 적분으로 계산하여 에너지 손실을 최소화하고, 시간에 따른 일사량 변화를 미분하여 최적의 창문 배치를 설계합니다.'
  },
  {
    name: '스마트 의수',
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80',
    desc: '뇌파·근전도 신호로 자연스럽게 움직이는 차세대 보철.',
    value: '장애인 삶의 질 향상, 사회 참여 확대',
    principle: '관절 각속도(미분) · 동작 궤적(적분)',
    detail: '관절 각도의 변화율을 미분하여 자연스러운 손동작을 재현하고, 적분으로 전체 동작 궤적을 계산하여 사용자 의도에 맞는 정밀 제어를 구현합니다.'
  },
  {
    name: '드론',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
    desc: '재난 구조·배송·농업에 활용되는 자율 비행 플랫폼.',
    value: '재난 대응, 물류 혁신, 농업 효율화',
    principle: '비행 경로(적분) · 자세 제어(미분)',
    detail: '비행 속도를 적분하여 정확한 위치를 계산하고, 자세 변화율을 미분으로 실시간 보정하여 바람과 장애물 속에서도 안정적인 비행을 유지합니다.'
  },
  {
    name: '웨어러블 기기',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
    desc: '신체 곡면에 밀착되는 차세대 건강 모니터링 밴드.',
    value: '예방 의료, 건강 관리 민주화',
    principle: '인체 곡률(미분) · 착용 면적(적분)',
    detail: '손목 곡선의 기울기를 미분하여 센서 접촉면을 최적화하고, 적분으로 착용 면적과 압력 분포를 계산하여 장시간 착용해도 편안한 디자인을 만듭니다.'
  }
];

/** SVG 일러스트 대체 (이미지 로드 실패 시) */
const SVG_FALLBACKS = {
  architecture: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><path d="M20 70 Q60 10 100 70" stroke="#0071e3" stroke-width="2"/><line x1="20" y1="70" x2="100" y2="70" stroke="#6e6e73"/></svg>',
  medical: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><circle cx="60" cy="35" r="20" stroke="#0071e3" stroke-width="2"/><path d="M40 55 Q60 75 80 55" stroke="#0071e3" stroke-width="2"/></svg>',
  car: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><path d="M15 50 Q30 30 60 30 Q90 30 105 50 L100 55 L20 55 Z" stroke="#0071e3" stroke-width="2" fill="rgba(0,113,227,0.1)"/></svg>',
  phone: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><rect x="45" y="10" width="30" height="60" rx="4" stroke="#0071e3" stroke-width="2"/></svg>',
  plane: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><path d="M10 45 L110 45 M60 45 L60 25 M60 45 L90 35 M60 45 L90 55" stroke="#0071e3" stroke-width="2"/></svg>',
  robot: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><rect x="40" y="20" width="40" height="35" rx="4" stroke="#0071e3" stroke-width="2"/><circle cx="50" cy="35" r="4" fill="#0071e3"/><circle cx="70" cy="35" r="4" fill="#0071e3"/></svg>',
  default: '<svg viewBox="0 0 120 80" fill="none"><rect width="120" height="80" fill="#e8f0fe"/><circle cx="60" cy="40" r="25" stroke="#0071e3" stroke-width="2"/></svg>'
};

/* ============================================================
   2. 유틸리티
   ============================================================ */

/** 숫자 포맷 (소수점 4자리) */
function formatNumber(num) {
  return Number(num).toFixed(4);
}

/** 이미지 로드 실패 시 SVG 대체 */
function handleImageError(img, fallbackKey) {
  img.style.display = 'none';
  const wrap = img.parentElement;
  if (wrap.querySelector('.svg-fallback')) return;
  const div = document.createElement('div');
  div.className = 'svg-fallback';
  div.innerHTML = SVG_FALLBACKS[fallbackKey] || SVG_FALLBACKS.default;
  wrap.appendChild(div);
}

/** localStorage 키 */
const STORAGE_KEY = 'calculus_design_ideas';

/**
 * 캔버스를 컨테이너 크기에 맞게 리사이즈 (모바일·데스크톱 공통)
 * @param {HTMLCanvasElement} canvas
 * @param {number} aspectRatio - width/height (기본 1)
 * @returns {{ width: number, height: number }}
 */
function resizeCanvasToContainer(canvas, aspectRatio = 1) {
  const wrap = canvas.parentElement;
  if (!wrap) return { width: canvas.width, height: canvas.height };

  const maxWidth = wrap.clientWidth || window.innerWidth - 48;
  const width = Math.max(280, Math.min(maxWidth, 480));
  const height = Math.round(width / aspectRatio);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  return { width, height };
}

/** 요소 크기 변경 감지 (orientationchange, 모바일 리사이즈) */
function observeResize(element, callback) {
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => callback());
    observer.observe(element);
    return observer;
  }
  window.addEventListener('resize', callback);
  window.addEventListener('orientationchange', () => {
    setTimeout(callback, 150);
  });
  return null;
}

/** 캔버스 포인터 좌표 (터치·마우스 통합) */
function getCanvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY,
    cssX: clientX - rect.left,
    cssY: clientY - rect.top
  };
}

/* ============================================================
   3. 전역 UI — 스크롤, 네비, 다크모드, 애니메이션
   ============================================================ */

/** 스크롤 진행률 표시 */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  }, { passive: true });
}

/** 네비게이션 스크롤 효과 & 모바일 토글 */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/** 다크모드 토글 (localStorage 저장) */
function initDarkMode() {
  const toggle = document.getElementById('darkModeToggle');
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

/** 맨 위로 버튼 */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/** Intersection Observer — 스크롤 페이드인 */
function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach(el => observer.observe(el));
}

/** 탐험 시작 버튼 — 부드러운 스크롤 */
function initExploreButton() {
  document.getElementById('exploreBtn').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('examples').scrollIntoView({ behavior: 'smooth' });
  });
}

/* ============================================================
   4. 카드 렌더링 — 예시 & 미래 디자인
   ============================================================ */

function renderExampleCards() {
  const grid = document.getElementById('examplesGrid');
  grid.innerHTML = EXAMPLE_DATA.map(item => `
    <article class="example-card reveal">
      <div class="example-card-image">
        <img src="${item.image}" alt="${item.subtitle}" loading="lazy"
             data-fallback="${item.fallback}">
      </div>
      <div class="example-card-body">
        <h3>${item.title} · ${item.subtitle}</h3>
        <p>${item.desc}</p>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => handleImageError(img, img.dataset.fallback));
  });

  initRevealAnimations();
}

function renderFutureCards() {
  const grid = document.getElementById('futureGrid');
  grid.innerHTML = FUTURE_DATA.map(item => `
    <article class="future-card reveal">
      <div class="future-card-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="future-card-body">
        <span class="future-tag">미래 제품</span>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <p><strong>사회적 가치:</strong> ${item.value}</p>
        <p><strong>미적분 원리:</strong> ${item.principle}</p>
        <p>${item.detail}</p>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => handleImageError(img, 'default'));
  });

  initRevealAnimations();
}

/* ============================================================
   5. Hero 3D — 회전체 애니메이션 (Three.js LatheGeometry)
   ============================================================ */

function initHero3D() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 1.5, 4);

  function updateSize() {
    const wrap = canvas.parentElement;
    const w = wrap.clientWidth || 320;
    const h = wrap.clientHeight || w;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  updateSize();
  observeResize(canvas.parentElement, updateSize);

  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault(), false);
  canvas.addEventListener('webglcontextrestored', updateSize, false);

  // Hero용 프로필 — 곡선 형태 (원기둥이 아닌 독특한 회전체)
  const heroProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.3, 0),
    new THREE.Vector2(0.55, 0.4),
    new THREE.Vector2(0.35, 0.8),
    new THREE.Vector2(0.15, 1.2),
    new THREE.Vector2(0.45, 1.6),
    new THREE.Vector2(0.1, 2.0),
    new THREE.Vector2(0, 2.0)
  ];

  const geometry = new THREE.LatheGeometry(heroProfile, 64);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x0071e3,
    transparent: true,
    opacity: 0.75,
    roughness: 0.15,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1
  });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(3, 5, 4);
  scene.add(dirLight);

  function animate() {
    requestAnimationFrame(animate);
    mesh.rotation.y += 0.008;
    renderer.render(scene, camera);
  }
  animate();
}

/* ============================================================
   6. Polygon 내부 적분 — y축 회전 (원판법 / 디스크법)
   다각형 내부만 회전 · 외부·캔버스 전체 회전 금지
   ============================================================ */

/**
 * 점 (x,y)이 다각형 내부에 있는지 (Ray casting)
 * @param {number} x
 * @param {number} y
 * @param {{x:number,y:number}[]} polygon
 */
function pointInPolygon(x, y, polygon) {
  let inside = false;
  const n = polygon.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    const crosses = (yi > y) !== (yj > y);
    if (crosses && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

/** 수평선 y와 다각형 변의 교점 x 목록 */
function edgeCrossingsAtY(polygon, y) {
  const xs = [];
  const n = polygon.length;
  for (let i = 0; i < n; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % n];

    if (Math.abs(a.y - y) < 1e-9) xs.push(a.x);
    if (Math.abs(b.y - y) < 1e-9) xs.push(b.x);

    const yMin = Math.min(a.y, b.y);
    const yMax = Math.max(a.y, b.y);
    if (y <= yMin + 1e-9 || y > yMax - 1e-9) continue;
    if (Math.abs(b.y - a.y) < 1e-12) continue;

    const t = (y - a.y) / (b.y - a.y);
    if (t > 1e-9 && t < 1 - 1e-9) {
      xs.push(a.x + t * (b.x - a.x));
    }
  }
  return xs.filter(x => x >= -1e-9);
}

/**
 * 높이 y에서 다각형 내부의 반경 범위 (회전축 x=0 기준)
 * @returns {{ inner: number, outer: number }}
 */
function radialBoundsAtY(polygon, y) {
  const xs = edgeCrossingsAtY(polygon, y).sort((a, b) => a - b);
  let outer = 0;

  if (pointInPolygon(1e-8, y, polygon)) {
    for (const x of xs) {
      if (x >= 0 && pointInPolygon(x + 1e-8, y, polygon)) {
        outer = Math.max(outer, x);
      }
    }
    for (const p of polygon) {
      if (Math.abs(p.y - y) < 1e-9 && p.x >= 0) {
        outer = Math.max(outer, p.x);
      }
    }
    return { inner: 0, outer };
  }

  if (xs.length < 2) {
    return { inner: 0, outer: 0 };
  }

  const unique = [...new Set(xs.map(x => +x.toFixed(10)))].sort((a, b) => a - b);
  let inner = Infinity;

  for (let i = 0; i < unique.length - 1; i++) {
    const mid = (unique[i] + unique[i + 1]) / 2;
    if (pointInPolygon(mid, y, polygon)) {
      inner = Math.min(inner, unique[i]);
      outer = Math.max(outer, unique[i + 1]);
    }
  }

  if (inner === Infinity) return { inner: 0, outer: 0 };
  return { inner: Math.max(0, inner), outer: Math.max(0, outer) };
}

/** 다각형 내부를 y축 기준으로 회전할 때 LatheGeometry용 외곽 프로필 생성 */
function buildLatheProfileFromPolygon(polygon) {
  if (!polygon || polygon.length < 3) return null;

  const ys = polygon.map(p => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const steps = Math.max(40, polygon.length * 8);
  const dy = (maxY - minY) / steps || 1;

  const samples = [];
  for (let i = 0; i <= steps; i++) {
    const y = minY + i * dy;
    const { inner, outer } = radialBoundsAtY(polygon, y);
    if (outer > 1e-6) {
      samples.push({ x: outer, y, inner });
    }
  }

  if (samples.length < 2) return null;

  const merged = [];
  for (const s of samples) {
    const last = merged[merged.length - 1];
    if (last && Math.abs(last.y - s.y) < 1e-9) {
      last.x = Math.max(last.x, s.x);
      last.inner = Math.min(last.inner, s.inner);
    } else {
      merged.push({ x: s.x, y: s.y, inner: s.inner });
    }
  }

  const profile = [];
  const yStart = merged[0].y;
  const yEnd = merged[merged.length - 1].y;
  const startBounds = radialBoundsAtY(polygon, yStart);
  const endBounds = radialBoundsAtY(polygon, yEnd);

  if (startBounds.inner < 1e-4 && pointInPolygon(1e-8, yStart, polygon)) {
    profile.push({ x: 0, y: yStart });
  } else if (startBounds.outer > 1e-6) {
    profile.push({ x: startBounds.inner, y: yStart });
  }

  merged.forEach(p => profile.push({ x: p.x, y: p.y }));

  if (endBounds.inner < 1e-4 && pointInPolygon(1e-8, yEnd, polygon)) {
    profile.push({ x: 0, y: yEnd });
  } else if (endBounds.outer > 1e-6) {
    profile.push({ x: endBounds.inner, y: yEnd });
  }

  const cleaned = profile.filter((p, i) => {
    if (i === 0) return true;
    const prev = profile[i - 1];
    return Math.abs(prev.x - p.x) > 1e-9 || Math.abs(prev.y - p.y) > 1e-9;
  });

  if (cleaned.length < 2) return null;
  return cleaned;
}

/** LatheGeometry용 Vector2 배열 */
function polygonToLatheVectors(polygon) {
  const profile = buildLatheProfileFromPolygon(polygon);
  if (!profile) return null;
  return profile.map(p => new THREE.Vector2(p.x, p.y));
}

/* ============================================================
   7. 2D 단면 그리기 (Canvas)
   ============================================================ */

const DrawingCanvas = (function () {
  let AXIS_X = 60;       // 회전축(y축) x 위치 — 리사이즈 시 비율로 재계산
  let SCALE = 80;        // 픽셀 → 논리 단위 변환
  let canvas, ctx;
  let points = [];
  let closed = false;
  let hoverPoint = null;
  let integrated = false;  // 적분 완료 후 강조 표시

  /** 캔버스 크기·축·스케일 갱신 */
  function updateLayout() {
    if (!canvas) return;
    const { width } = resizeCanvasToContainer(canvas, 1);
    AXIS_X = Math.round(width * 0.14);
    SCALE = Math.round((width - AXIS_X - 20) / 4.5);
    redraw();
  }

  /** CSS 좌표 → 내부 논리 좌표 (x=반경, y=높이↑) */
  function toLogicalFromCss(cssX, cssY) {
    return toLogical(cssX, cssY);
  }

  /** 캔버스 좌표 → 논리 좌표 (x=반경, y=높이↑) — CSS 픽셀 기준 */
  function toLogical(cx, cy) {
    const h = parseFloat(canvas.style.height) || canvas.height;
    return {
      x: Math.max(0, (cx - AXIS_X) / SCALE),
      y: (h - cy) / SCALE
    };
  }

  /** 논리 → 캔버스 CSS 좌표 */
  function toCanvas(lx, ly) {
    const h = parseFloat(canvas.style.height) || canvas.height;
    return {
      x: AXIS_X + lx * SCALE,
      y: h - ly * SCALE
    };
  }

  /** 캔버스 전체 다시 그리기 */
  function redraw() {
    const dpr = canvas.width / parseFloat(canvas.style.width || 1);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // 배경 그리드
    ctx.strokeStyle = 'rgba(0,113,227,0.08)';
    ctx.lineWidth = 1;
    for (let x = AXIS_X; x < w; x += SCALE / 2) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += SCALE / 2) {
      ctx.beginPath(); ctx.moveTo(AXIS_X, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // 회전축 (y축) — 점선
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(AXIS_X, 0);
    ctx.lineTo(AXIS_X, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // 축 라벨
    ctx.fillStyle = '#6e6e73';
    ctx.font = '11px -apple-system, sans-serif';
    ctx.fillText('회전축 (y)', AXIS_X + 6, 16);

    if (points.length === 0) {
      ctx.restore();
      return;
    }

    // 도형 채우기 (닫힌 경우) — Polygon 내부만 반투명 파란색
    if (closed && points.length >= 3) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = integrated
        ? 'rgba(0, 113, 227, 0.45)'
        : 'rgba(0, 113, 227, 0.25)';
      ctx.fill();

      if (integrated) {
        ctx.strokeStyle = 'rgba(0, 113, 227, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // 외곽선
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    if (closed) ctx.closePath();
    else if (hoverPoint) ctx.lineTo(hoverPoint.x, hoverPoint.y);

    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 점 표시
    points.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, i === 0 ? 7 : 5, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? '#0071e3' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#0071e3';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    ctx.restore();
  }

  /** 두 점 사이 거리 */
  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  /** 포인터 입력 처리 (마우스 + 터치) */
  function handlePointer(clientX, clientY) {
    const pt = getCanvasPoint(canvas, clientX, clientY);
    const cssX = pt.cssX;
    const cssY = pt.cssY;

    if (cssX < AXIS_X + 4) return null;

    return { x: cssX, y: cssY, raw: pt };
  }

  function onPointerDown(e) {
    if (closed) return;
    e.preventDefault();
    const pos = handlePointer(e.clientX, e.clientY);
    if (!pos) return;

    const { x, y } = pos;

    if (points.length >= 3 && dist({ x, y }, points[0]) < 18) {
      closed = true;
      hoverPoint = null;
      redraw();
      return;
    }

    points.push({ x, y });
    redraw();
  }

  function onPointerMove(e) {
    if (closed || points.length === 0) return;
    const pos = handlePointer(e.clientX, e.clientY);
    if (!pos) return;
    hoverPoint = { x: pos.x, y: pos.y };
    redraw();
  }

  function onPointerUp() {
    /* pointerdown에서 처리 — 터치 중복 방지 */
  }

  /** 레거시 클릭 — pointer 이벤트 미지원 브라우저 대비 */
  function onClick(e) {
    if (window.PointerEvent) return;
    onPointerDown(e);
  }

  function onMove(e) {
    if (window.PointerEvent) return;
    onPointerMove(e);
  }

  /** 사용자 Polygon 꼭짓점 (논리 좌표 — 반경, 높이) */
  function getLogicalPolygon() {
    if (!closed || points.length < 3) return null;
    return points.map(p => toLogical(p.x, p.y));
  }

  /** Polygon 내부만 회전하는 LatheGeometry 프로필 */
  function extractProfile() {
    const polygon = getLogicalPolygon();
    if (!polygon) return null;
    return polygonToLatheVectors(polygon);
  }

  /** 부피 계산용 plain 프로필 + 원본 polygon */
  function getLogicalProfile() {
    const polygon = getLogicalPolygon();
    if (!polygon) return null;
    const profile = buildLatheProfileFromPolygon(polygon);
    return profile ? profile.map(p => ({ x: p.x, y: p.y })) : null;
  }

  function setIntegratedHighlight(on) {
    integrated = on;
    redraw();
  }

  function undoPoint() {
    if (closed) { closed = false; integrated = false; }
    else if (points.length > 0) points.pop();
    hoverPoint = null;
    const inset = document.getElementById('profileInset');
    if (inset) inset.hidden = true;
    redraw();
  }

  function clear() {
    points = [];
    closed = false;
    hoverPoint = null;
    integrated = false;
    const inset = document.getElementById('profileInset');
    if (inset) inset.hidden = true;
    redraw();
  }

  function isReady() {
    return closed && points.length >= 3;
  }

  function init() {
    canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    /* Pointer Events — 모바일 터치 + PC 마우스 통합 */
    canvas.addEventListener('pointerdown', onPointerDown, { passive: false });
    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerup', onPointerUp, { passive: true });
    canvas.addEventListener('pointercancel', () => { hoverPoint = null; redraw(); });
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', () => { hoverPoint = null; redraw(); });

    document.getElementById('undoPointBtn').addEventListener('click', undoPoint);
    document.getElementById('clearCanvasBtn').addEventListener('click', clear);

    updateLayout();
    observeResize(canvas.parentElement, updateLayout);
  }

  return {
    init,
    extractProfile,
    getLogicalProfile,
    getLogicalPolygon,
    isReady,
    clear,
    setIntegratedHighlight,
    toCanvasFromLogical: (poly) => poly.map(p => toCanvas(p.x, p.y)),
    getAxisX: () => AXIS_X
  };
})();

/* ============================================================
   8. 부피 계산 — Polygon 내부 원판법 (π∫(R²−r²)dy)
   ============================================================ */

/** 실제 부피 — 다각형 내부를 y축 기준 디스크(또는 원환) 적분 */
function computeExactVolumeFromPolygon(polygon) {
  const ys = polygon.map(p => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const steps = 500;
  const dy = (maxY - minY) / steps || 1;
  let volume = 0;

  for (let i = 0; i < steps; i++) {
    const y = minY + (i + 0.5) * dy;
    const { inner, outer } = radialBoundsAtY(polygon, y);
    if (outer > 1e-9) {
      volume += Math.PI * (outer * outer - inner * inner) * dy;
    }
  }
  return volume;
}

/** 근사 부피 — n개 원판(또는 원환)으로 Polygon 내부 적분 */
function computeApproxVolumeFromPolygon(polygon, n) {
  const ys = polygon.map(p => p.y);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const dy = (maxY - minY) / n || 1;
  let volume = 0;

  for (let i = 0; i < n; i++) {
    const y = minY + (i + 0.5) * dy;
    const { inner, outer } = radialBoundsAtY(polygon, y);
    if (outer > 1e-9) {
      volume += Math.PI * (outer * outer - inner * inner) * dy;
    }
  }
  return volume;
}

/* ============================================================
   9. 3D 회전체 — Three.js LatheGeometry + 적분 애니메이션
   ============================================================ */

const Revolution3D = (function () {
  let renderer, scene, camera, controls;
  let canvas, placeholder;
  let sliceCount = 10;
  let animating = false;
  let sliceMeshes = [];
  let finalMesh = null;

  /** 3D 장면 초기화 */
  function initScene() {
    canvas = document.getElementById('threeCanvas');
    placeholder = document.getElementById('threePlaceholder');
    if (!canvas || typeof THREE === 'undefined') return;

    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    resize();

    /* 모바일 Safari WebGL 컨텍스트 손실 복구 */
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    }, false);
    canvas.addEventListener('webglcontextrestored', () => {
      resize();
    }, false);

    scene = new THREE.Scene();
    scene.background = null;

    camera = new THREE.PerspectiveCamera(45, 1, 0.01, 100);
    camera.position.set(2.5, 2, 3.5);

    if (typeof THREE.OrbitControls !== 'undefined') {
      controls = new THREE.OrbitControls(camera, canvas);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      };
    }

    // 조명 — Apple 스타일
    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x88bbff, 0.35);
    fillLight.position.set(-3, 2, -2);
    scene.add(fillLight);

    animate();
    observeResize(canvas.parentElement, resize);
  }

  function resize() {
    if (!canvas || !renderer) return;
    const wrap = canvas.parentElement;
    const size = Math.max(260, wrap.clientWidth || 320);
    wrap.style.minHeight = `${size}px`;
    renderer.setSize(size, size, false);
    if (camera) {
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    }
    if (controls) controls.update();
  }

  function animate() {
    requestAnimationFrame(animate);
    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  /** 유리 느낌 재질 */
  function createMaterial() {
    return new THREE.MeshPhysicalMaterial({
      color: 0x0071e3,
      transparent: true,
      opacity: 0.72,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      side: THREE.DoubleSide
    });
  }

  /** 장면 초기화 (메쉬 제거) */
  function clearScene() {
    sliceMeshes.forEach(m => {
      scene.remove(m);
      m.geometry.dispose();
    });
    sliceMeshes = [];
    if (finalMesh) {
      scene.remove(finalMesh);
      finalMesh.geometry.dispose();
      finalMesh = null;
    }
  }

  /**
   * 적분 애니메이션 — Polygon 내부만 n개 원판/원환으로 쌓음
   * @param {{x:number,y:number}[]} polygon — 사용자 Polygon (논리 좌표)
   * @param {THREE.Vector2[]} profileVectors — LatheGeometry 프로필
   * @param {number} n — 조각 개수
   */
  async function animateIntegration(polygon, profileVectors, n) {
    if (animating) return;
    animating = true;
    clearScene();
    placeholder.classList.add('hidden');
    showProfileInset(polygon, true);

    const ys = polygon.map(p => p.y);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const totalHeight = maxY - minY;
    const sliceHeight = totalHeight / n;
    const material = createMaterial();
    const centerY = (minY + maxY) / 2;

    for (let i = 0; i < n; i++) {
      const yCenter = minY + (i + 0.5) * sliceHeight;
      const { inner, outer } = radialBoundsAtY(polygon, yCenter);

      if (outer < 0.001) continue;

      let mesh;
      if (inner > 0.015) {
        const geo = new THREE.RingGeometry(inner, outer, 48);
        geo.rotateX(-Math.PI / 2);
        mesh = new THREE.Mesh(geo, material.clone());
        mesh.position.y = yCenter - centerY;
        mesh.scale.set(0.01, 0.01, 0.01);
      } else {
        const geo = new THREE.CylinderGeometry(outer, outer, sliceHeight, 48, 1, false);
        mesh = new THREE.Mesh(geo, material.clone());
        mesh.position.y = yCenter - centerY;
        mesh.scale.set(0.01, 1, 0.01);
      }

      scene.add(mesh);
      sliceMeshes.push(mesh);

      await new Promise(resolve => {
        const start = performance.now();
        const duration = 120;
        const isRing = inner > 0.015;
        function grow(now) {
          const t = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          if (isRing) mesh.scale.set(ease, ease, ease);
          else mesh.scale.set(ease, 1, ease);
          if (t < 1) requestAnimationFrame(grow);
          else resolve();
        }
        requestAnimationFrame(grow);
      });

      await new Promise(r => setTimeout(r, 30));
    }

    await new Promise(r => setTimeout(r, 400));

    sliceMeshes.forEach(m => {
      m.material.opacity = 0.3;
    });

    await new Promise(r => setTimeout(r, 300));

    const latheGeo = new THREE.LatheGeometry(profileVectors, 100);
    finalMesh = new THREE.Mesh(latheGeo, createMaterial());
    finalMesh.position.y = -centerY;
    finalMesh.scale.set(0, 0, 0);
    scene.add(finalMesh);

    sliceMeshes.forEach(m => {
      scene.remove(m);
      m.geometry.dispose();
      m.material.dispose();
    });
    sliceMeshes = [];

    await new Promise(resolve => {
      const start = performance.now();
      const duration = 600;
      function scaleUp(now) {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        finalMesh.scale.set(ease, ease, ease);
        if (t < 1) requestAnimationFrame(scaleUp);
        else resolve();
      }
      requestAnimationFrame(scaleUp);
    });

    animating = false;
  }

  /** 3D 패널 좌하단 — 2D 단면 + 회전 프로필 동시 표시 */
  function showProfileInset(polygon, visible) {
    const inset = document.getElementById('profileInset');
    const insetCanvas = document.getElementById('profileInsetCanvas');
    if (!inset || !insetCanvas) return;

    if (!visible || !polygon) {
      inset.hidden = true;
      return;
    }

    inset.hidden = false;
    const size = 100;
    insetCanvas.width = size;
    insetCanvas.height = size;
    const ctx = insetCanvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);

    const ys = polygon.map(p => p.y);
    const xs = polygon.map(p => p.x);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const maxX = Math.max(...xs, 0.01);
    const pad = 8;
    const scale = (size - pad * 2) / Math.max(maxX, maxY - minY || 1);

    const tx = (x, y) => ({
      px: pad + x * scale,
      py: size - pad - (y - minY) * scale
    });

    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(0, 0, size, size);

    ctx.setLineDash([3, 2]);
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, size - pad);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    polygon.forEach((p, i) => {
      const { px, py } = tx(p.x, p.y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 113, 227, 0.35)';
    ctx.fill();
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const profile = buildLatheProfileFromPolygon(polygon);
    if (profile) {
      ctx.beginPath();
      profile.forEach((p, i) => {
        const { px, py } = tx(p.x, p.y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = '#34c759';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = '#6e6e73';
    ctx.font = '9px sans-serif';
    ctx.fillText('2D 단면', pad, 12);
  }

  /** 부피 결과 UI 업데이트 — Polygon 내부 적분 기준 */
  function showVolumeResults(polygon, n) {
    const exact = computeExactVolumeFromPolygon(polygon);
    const approx = computeApproxVolumeFromPolygon(polygon, n);
    const error = Math.abs(exact - approx);
    const errorRate = exact > 0 ? (error / exact) * 100 : 0;

    const resultsEl = document.getElementById('volumeResults');
    resultsEl.hidden = false;

    document.getElementById('approxVolume').textContent = formatNumber(approx);
    document.getElementById('exactVolume').textContent = formatNumber(exact);
    document.getElementById('volumeError').textContent = formatNumber(error);
    document.getElementById('errorRate').textContent = formatNumber(errorRate);

    document.getElementById('volumeNote').textContent =
      `선택한 Polygon 내부만 ${n}개의 원판으로 나누어 적분했습니다. ` +
      `근사 부피는 실제 부피에 ${formatNumber(errorRate)}% 오차를 보입니다. ` +
      `조각 수를 늘리면 오차가 줄어듭니다 — 이것이 적분의 의미입니다.`;

    resultsEl.classList.remove('visible');
    void resultsEl.offsetWidth;
    resultsEl.classList.add('visible', 'reveal');
  }

  function init() {
    initScene();

    // 조각 개수 선택
    document.querySelectorAll('.slice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slice-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        sliceCount = parseInt(btn.dataset.slices, 10);
      });
    });

    // 적분하기 버튼
    document.getElementById('integrateBtn').addEventListener('click', async () => {
      if (!DrawingCanvas.isReady()) {
        alert('먼저 회전축 오른쪽에 단면을 그리고, 시작점을 클릭하여 도형을 닫아주세요.');
        return;
      }

      const polygon = DrawingCanvas.getLogicalPolygon();
      const profileVectors = DrawingCanvas.extractProfile();

      if (!polygon || !profileVectors || profileVectors.length < 2) {
        alert('유효한 단면을 그려주세요. 회전축 오른쪽 영역만 채워져야 합니다.');
        return;
      }

      DrawingCanvas.setIntegratedHighlight(true);
      await animateIntegration(polygon, profileVectors, sliceCount);
      showVolumeResults(polygon, sliceCount);
    });
  }

  return { init };
})();

/* ============================================================
   9. 원리 섹션 — 인터랙티브 데모
   ============================================================ */

/** ① 베지어 곡선 + 기울기(미분) */
function initBezierDemo() {
  const canvas = document.getElementById('bezierCanvas');
  const p1Slider = document.getElementById('bezierP1');
  const p2Slider = document.getElementById('bezierP2');
  const slopeEl = document.getElementById('bezierSlope');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let cssW = 360;
  let cssH = 240;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 360 / 240);
    cssW = size.width;
    cssH = size.height;
    p1Slider.max = cssW - 20;
    p2Slider.max = cssW - 20;
    draw();
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    ctx.clearRect(0, 0, w, h);

    const p0 = { x: 30, y: h - 40 };
    const p1 = { x: parseInt(p1Slider.value, 10), y: 40 };
    const p2 = { x: parseInt(p2Slider.value, 10), y: h - 80 };
    const p3 = { x: w - 30, y: h - 40 };

    // 곡선
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.bezierCurveTo(p1.x, p1.y, p2.x, p2.y, p3.x, p3.y);
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 3;
    ctx.stroke();

    // 제어점
    [[p0, '#0071e3'], [p1, '#ff9500'], [p2, '#ff9500'], [p3, '#0071e3']].forEach(([p, c]) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    // t=0.5에서의 접선 (미분)
    const t = 0.5;
    const mt = 1 - t;
    const px = mt ** 3 * p0.x + 3 * mt ** 2 * t * p1.x + 3 * mt * t ** 2 * p2.x + t ** 3 * p3.x;
    const py = mt ** 3 * p0.y + 3 * mt ** 2 * t * p1.y + 3 * mt * t ** 2 * p2.y + t ** 3 * p3.y;
    const dx = 3 * mt ** 2 * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t ** 2 * (p3.x - p2.x);
    const dy = 3 * mt ** 2 * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t ** 2 * (p3.y - p2.y);
    const slopeNum = Math.abs(dx) > 0.001 ? -dy / dx : null;

    ctx.beginPath();
    if (slopeNum !== null) {
      ctx.moveTo(px - 40, py - slopeNum * -40);
      ctx.lineTo(px + 40, py + slopeNum * -40);
    } else {
      ctx.moveTo(px, py - 40);
      ctx.lineTo(px, py + 40);
    }
    ctx.strokeStyle = '#34c759';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    slopeEl.textContent = slopeNum !== null ? slopeNum.toFixed(3) : '∞';
  }

  p1Slider.addEventListener('input', draw);
  p2Slider.addEventListener('input', draw);
  layout();
  observeResize(canvas.parentElement, layout);
}

/** ② 모션 디자인 — 위치·속도·가속도 그래프 */
function initMotionDemo() {
  const canvas = document.getElementById('motionCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;
  let cssW = 360;
  let cssH = 200;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 360 / 200);
    cssW = size.width;
    cssH = size.height;
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    ctx.clearRect(0, 0, w, h);

    const graphs = [
      { fn: x => Math.sin(x) * 0.4 + 0.5, color: '#0071e3', label: '위치' },
      { fn: x => Math.cos(x) * 0.4, color: '#34c759', label: '속도' },
      { fn: x => -Math.sin(x) * 0.4, color: '#ff9500', label: '가속도' }
    ];

    graphs.forEach((g, idx) => {
      const yOff = idx * (h / 3) + h / 6;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const val = g.fn((x / w) * Math.PI * 4 + t) * (h / 6);
        if (x === 0) ctx.moveTo(x, yOff - val);
        else ctx.lineTo(x, yOff - val);
      }
      ctx.strokeStyle = g.color;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    t += 0.02;
    requestAnimationFrame(draw);
  }
  layout();
  observeResize(canvas.parentElement, layout);
  draw();
}

/** ③ 3D 렌더링 — 조명 각도 시각화 */
function initRenderDemo() {
  const canvas = document.getElementById('renderCanvas');
  const slider = document.getElementById('lightAngle');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let cssW = 360;
  let cssH = 240;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 360 / 240);
    cssW = size.width;
    cssH = size.height;
    draw();
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    ctx.clearRect(0, 0, w, h);

    const angle = (parseInt(slider.value, 10) * Math.PI) / 180;
    const lx = Math.cos(angle);
    const ly = Math.sin(angle);

    // 곡면 (반원)
    const cx = w / 2;
    const cy = h / 2 + h * 0.08;
    const r = Math.min(w, h) * 0.28;

    for (let i = 0; i <= 60; i++) {
      const a = Math.PI + (i / 60) * Math.PI;
      const nx = Math.cos(a);
      const ny = -Math.sin(a);
      const dot = Math.max(0, nx * lx + ny * ly);
      const brightness = 0.3 + dot * 0.7;

      ctx.beginPath();
      ctx.arc(cx, cy, r, a, a + Math.PI / 60);
      ctx.strokeStyle = `rgba(0, 113, 227, ${brightness})`;
      ctx.lineWidth = 4;
      ctx.stroke();
    }

    // 법선 벡터 표시
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + lx * 30, cy - r - ly * 30);
    ctx.strokeStyle = '#ff9500';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 조명 방향
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + lx * 50, cy + ly * 50);
    ctx.strokeStyle = '#ffd60a';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  slider.addEventListener('input', draw);
  layout();
  observeResize(canvas.parentElement, layout);
}

/** ④ 최적화 — 곡률 변경 시 표면적·재료량 */
function initOptimizeDemo() {
  const canvas = document.getElementById('optimizeCanvas');
  const slider = document.getElementById('curveAmount');
  const areaEl = document.getElementById('surfaceArea');
  const materialEl = document.getElementById('materialUsage');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let cssW = 360;
  let cssH = 180;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 360 / 180);
    cssW = size.width;
    cssH = size.height;
    draw();
  }

  function draw() {
    const w = cssW;
    const h = cssH;
    const curve = parseInt(slider.value, 10) / 100;
    ctx.clearRect(0, 0, w, h);

    const pts = [];
    for (let i = 0; i <= 50; i++) {
      const x = (i / 50) * w;
      const y = h / 2 + Math.sin((i / 50) * Math.PI) * curve * 60;
      pts.push({ x, y });
    }

    ctx.beginPath();
    ctx.moveTo(0, h);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 113, 227, 0.2)';
    ctx.fill();
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 표면적 근사 (곡선 길이)
    let length = 0;
    for (let i = 1; i < pts.length; i++) {
      length += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    const area = (length * h * 0.3).toFixed(1);
    const material = (area * (0.8 + curve * 0.4)).toFixed(1);

    areaEl.textContent = `${area} cm²`;
    materialEl.textContent = `${material} g`;
  }

  slider.addEventListener('input', draw);
  layout();
  observeResize(canvas.parentElement, layout);
}

function initPrinciples() {
  initBezierDemo();
  initMotionDemo();
  initRenderDemo();
  initOptimizeDemo();
}

/* ============================================================
   9b. 미적분 개념 — 애니메이션 & 퀴즈
   ============================================================ */

/** ④ 실제 활용 분야 데이터 */
const CONCEPT_FIELDS = [
  { icon: '🚗', name: '자동차 설계', desc: '공기저항과 곡면을 미분·적분으로 최적화합니다.' },
  { icon: '🏛️', name: '건축', desc: '곡선 구조의 안정성과 공간 활용을 계산합니다.' },
  { icon: '🏥', name: '의료기기', desc: '인체 곡선에 맞춘 맞춤형 디자인에 활용됩니다.' },
  { icon: '✈️', name: '항공기', desc: '날개 곡률과 양력을 정밀하게 설계합니다.' },
  { icon: '🤖', name: 'AI 로봇', desc: '관절 속도·경로를 미분·적분으로 제어합니다.' },
  { icon: '📱', name: '스마트폰', desc: '곡면 디자인과 인체공학을 수학적으로 설계합니다.' },
  { icon: '🎮', name: '게임 그래픽', desc: '캐릭터 움직임과 곡면 렌더링에 사용됩니다.' },
  { icon: '🎨', name: '3D 디자인', desc: '표면적·부피 계산으로 정밀한 모델을 만듭니다.' }
];

/** ⑤ 퀴즈 데이터 */
const QUIZ_DATA = [
  {
    question: '미분은 주로 무엇을 구하는 방법일까요?',
    options: ['전체 넓이', '순간의 변화량·기울기', '색깔의 밝기', '무게의 합'],
    answer: 1,
    explain: '미분은 아주 짧은 순간의 변화량이나 기울기를 구하는 방법입니다. 자동차의 순간 속도도 미분으로 구할 수 있어요!'
  },
  {
    question: '적분을 이용하면 무엇을 구할 수 있을까요?',
    options: ['순간 속도', '접선의 기울기', '넓이와 부피', '온도 변화율'],
    answer: 2,
    explain: '적분은 무수히 많은 작은 조각을 더해 전체 넓이나 부피를 구합니다. 체험 코너에서 직접 확인해 보세요!'
  },
  {
    question: '미분과 적분의 관계로 가장 알맞은 것은?',
    options: ['서로 전혀 관련 없다', '미분은 변화, 적분은 누적·전체', '적분만 디자인에 쓰인다', '미분은 넓이만 구한다'],
    answer: 1,
    explain: '미분은 변화를 이해하고, 적분은 그 변화들을 모아 전체를 계산합니다. 둘은 짝처럼 함께 쓰입니다!'
  }
];

/** 활용 분야 카드 렌더링 */
function renderConceptFields() {
  const el = document.getElementById('conceptFields');
  if (!el) return;
  el.innerHTML = CONCEPT_FIELDS.map(f => `
    <div class="field-card reveal">
      <div class="field-icon">${f.icon}</div>
      <h4>${f.name}</h4>
      <p>${f.desc}</p>
    </div>
  `).join('');
  initRevealAnimations();
}

/** ① 미분 애니메이션 — 자동차·곡선·접선 */
function initConceptDerivDemo() {
  const canvas = document.getElementById('conceptDerivCanvas');
  const speedEl = document.getElementById('derivSpeed');
  const slopeEl = document.getElementById('derivSlope');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let cssW = 360;
  let cssH = 220;
  let t = 0;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 360 / 220);
    cssW = size.width;
    cssH = size.height;
  }

  /** 곡선 y = f(x) */
  function curveY(x) {
    const nx = x / cssW;
    return cssH * 0.72 - Math.sin(nx * Math.PI * 1.2) * cssH * 0.22 - nx * cssH * 0.08;
  }

  function curveDy(x) {
    const nx = x / cssW;
    const dnx = 1 / cssW;
    return (curveY(x + 2) - curveY(x - 2)) / 4;
  }

  function draw() {
    ctx.clearRect(0, 0, cssW, cssH);

    /* 도로 */
    ctx.fillStyle = 'rgba(0,113,227,0.06)';
    ctx.fillRect(0, cssH * 0.55, cssW, cssH * 0.45);

    /* 곡선 */
    ctx.beginPath();
    for (let x = 0; x <= cssW; x += 2) {
      if (x === 0) ctx.moveTo(x, curveY(x));
      else ctx.lineTo(x, curveY(x));
    }
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 3;
    ctx.stroke();

    const px = (Math.sin(t * 0.02) * 0.5 + 0.5) * (cssW - 40) + 20;
    const py = curveY(px);
    const slope = curveDy(px);
    const angle = Math.atan(slope);

    /* 접선 */
    const len = 55;
    ctx.beginPath();
    ctx.moveTo(px - Math.cos(angle) * len, py - Math.sin(angle) * len);
    ctx.lineTo(px + Math.cos(angle) * len, py + Math.sin(angle) * len);
    ctx.strokeStyle = '#34c759';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    /* 자동차 (점 + 아이콘) */
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);
    ctx.fillStyle = '#0071e3';
    ctx.beginPath();
    ctx.rect(-14, -8, 28, 16);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(4, -5, 8, 6);
    ctx.restore();

    /* 속도·기울기 표시 */
    const speed = Math.abs(slope) * 120 + 20;
    if (speedEl) speedEl.textContent = speed.toFixed(0);
    if (slopeEl) slopeEl.textContent = slope.toFixed(2);

    t++;
    requestAnimationFrame(draw);
  }

  layout();
  observeResize(canvas.parentElement, layout);
  draw();
}

/** ② 적분 — 직사각형 넓이 애니메이션 */
function initConceptAreaDemo() {
  const canvas = document.getElementById('conceptAreaCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let cssW = 200;
  let cssH = 160;
  let n = 1;
  let frame = 0;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 200 / 160);
    cssW = size.width;
    cssH = size.height;
  }

  function fn(x) {
    const t = x / cssW;
    return cssH * 0.85 - t * t * cssH * 0.55;
  }

  function draw() {
    ctx.clearRect(0, 0, cssW, cssH);
    frame++;
    if (frame % 40 === 0 && n < 20) n++;

    ctx.beginPath();
    for (let x = 0; x <= cssW; x++) {
      if (x === 0) ctx.moveTo(x, fn(x));
      else ctx.lineTo(x, fn(x));
    }
    ctx.lineTo(cssW, cssH);
    ctx.lineTo(0, cssH);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,113,227,0.08)';
    ctx.fill();

    const bars = n;
    const dx = cssW / bars;
    for (let i = 0; i < bars; i++) {
      const x = i * dx;
      const h = cssH - fn(x + dx / 2);
      ctx.fillStyle = `rgba(0, 113, 227, ${0.25 + (i / bars) * 0.35})`;
      ctx.fillRect(x, fn(x + dx / 2), dx - 1, h);
    }

    ctx.beginPath();
    for (let x = 0; x <= cssW; x++) {
      if (x === 0) ctx.moveTo(x, fn(x));
      else ctx.lineTo(x, fn(x));
    }
    ctx.strokeStyle = '#0071e3';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (n >= 20 && frame % 120 === 0) n = 1;

    requestAnimationFrame(draw);
  }

  layout();
  observeResize(canvas.parentElement, layout);
  draw();
}

/** ② 적분 — 원판 부피 애니메이션 */
function initConceptVolumeDemo() {
  const canvas = document.getElementById('conceptVolumeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let cssW = 200;
  let cssH = 160;
  let disks = 1;
  let frame = 0;

  function layout() {
    const size = resizeCanvasToContainer(canvas, 200 / 160);
    cssW = size.width;
    cssH = size.height;
  }

  function radiusAt(y) {
    const t = y / cssH;
    return (cssW * 0.38) * (1 - t * 0.5);
  }

  function draw() {
    ctx.clearRect(0, 0, cssW, cssH);
    frame++;
    if (frame % 35 === 0 && disks < 14) disks++;

    const cx = cssW * 0.55;
    const totalH = cssH * 0.75;
    const baseY = cssH * 0.88;
    const sliceH = totalH / 14;

    /* 회전축 */
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = 'rgba(0,113,227,0.4)';
    ctx.beginPath();
    ctx.moveTo(cx - cssW * 0.42, baseY);
    ctx.lineTo(cx - cssW * 0.42, baseY - totalH - 8);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < disks; i++) {
      const y = baseY - (i + 0.5) * sliceH;
      const r = radiusAt(i * sliceH);
      ctx.fillStyle = `rgba(0, 113, 227, ${0.2 + (i / 14) * 0.4})`;
      ctx.strokeStyle = '#0071e3';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, y, r, sliceH * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    if (disks >= 14 && frame % 100 === 0) disks = 1;

    requestAnimationFrame(draw);
  }

  layout();
  observeResize(canvas.parentElement, layout);
  draw();
}

/** ⑤ 퀴즈 초기화 */
function initConceptQuiz() {
  const wrap = document.getElementById('quizWrap');
  if (!wrap) return;

  wrap.innerHTML = QUIZ_DATA.map((q, qi) => `
    <div class="quiz-item" data-quiz="${qi}">
      <p class="quiz-q">Q${qi + 1}. ${q.question}</p>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <button type="button" class="quiz-opt" data-q="${qi}" data-opt="${oi}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="quizFb${qi}"></div>
    </div>
  `).join('');

  wrap.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = parseInt(btn.dataset.q, 10);
      const oi = parseInt(btn.dataset.opt, 10);
      const item = wrap.querySelector(`[data-quiz="${qi}"]`);
      const fb = document.getElementById(`quizFb${qi}`);
      const q = QUIZ_DATA[qi];
      if (item.classList.contains('answered-correct') || item.classList.contains('answered-wrong')) return;

      const opts = item.querySelectorAll('.quiz-opt');
      opts.forEach(o => o.disabled = true);

      if (oi === q.answer) {
        btn.classList.add('correct');
        item.classList.add('answered-correct');
        fb.className = 'quiz-feedback ok show';
        fb.textContent = '✓ 정답! ' + q.explain;
      } else {
        btn.classList.add('wrong');
        opts[q.answer].classList.add('correct');
        item.classList.add('answered-wrong');
        fb.className = 'quiz-feedback no show';
        fb.textContent = '아쉬워요. ' + q.explain;
      }
    });
  });
}

/** 마무리 — 곡선 라인 애니메이션 */
function initFinaleLines() {
  const canvas = document.getElementById('finaleLines');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let t = 0;

  function resize() {
    canvas.width = canvas.offsetWidth * Math.min(devicePixelRatio, 2);
    canvas.height = canvas.offsetHeight * Math.min(devicePixelRatio, 2);
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const dpr = w / (canvas.offsetWidth || 1);
    ctx.save();
    ctx.scale(dpr, dpr);
    const cw = canvas.offsetWidth;
    const ch = canvas.offsetHeight;

    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(0, 113, 227, ${0.06 + i * 0.02})`;
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= cw; x += 4) {
        const y = ch * 0.5 + Math.sin(x * 0.008 + t * 0.015 + i) * 40 + i * 25;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
    t++;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

function initConcepts() {
  renderConceptFields();
  initConceptDerivDemo();
  initConceptAreaDemo();
  initConceptVolumeDemo();
  initConceptQuiz();
  initFinaleLines();
}

/* ============================================================
   10. 커뮤니티 게시판 — localStorage
   ============================================================ */

const IdeaBoard = (function () {
  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(ideas) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
  }

  function render() {
    const list = document.getElementById('ideaList');
    const ideas = load();

    if (ideas.length === 0) {
      list.innerHTML = '<p class="idea-empty">아직 등록된 아이디어가 없습니다. 첫 번째 아이디어를 남겨보세요!</p>';
      return;
    }

    list.innerHTML = ideas.map(idea => `
      <div class="idea-item" data-id="${idea.id}">
        <div class="idea-header">
          <span class="idea-name">${escapeHtml(idea.name)}</span>
          <span class="idea-date">${idea.date}</span>
        </div>
        <p class="idea-text">${escapeHtml(idea.text)}</p>
        <div class="idea-actions">
          <button class="like-btn ${idea.liked ? 'liked' : ''}" data-id="${idea.id}">
            ♥ ${idea.likes || 0}
          </button>
          <button class="delete-btn" data-id="${idea.id}">삭제</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', () => toggleLike(btn.dataset.id));
    });
    list.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => deleteIdea(btn.dataset.id));
    });
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function addIdea(name, text) {
    const ideas = load();
    ideas.unshift({
      id: Date.now().toString(),
      name,
      text,
      date: new Date().toLocaleDateString('ko-KR'),
      likes: 0,
      liked: false
    });
    save(ideas);
    render();
  }

  function deleteIdea(id) {
    if (!confirm('이 아이디어를 삭제할까요?')) return;
    save(load().filter(i => i.id !== id));
    render();
  }

  function toggleLike(id) {
    const ideas = load();
    const idea = ideas.find(i => i.id === id);
    if (!idea) return;
    idea.liked = !idea.liked;
    idea.likes = (idea.likes || 0) + (idea.liked ? 1 : -1);
    save(ideas);
    render();
  }

  function init() {
    render();
    document.getElementById('ideaForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ideaName').value.trim();
      const text = document.getElementById('ideaText').value.trim();
      if (!name || !text) return;
      addIdea(name, text);
      e.target.reset();
    });
  }

  return { init };
})();

/* ============================================================
   11. 앱 초기화
   ============================================================ */

function initApp() {
  initScrollProgress();
  initNavbar();
  initDarkMode();
  initBackToTop();
  initRevealAnimations();
  initExploreButton();
  renderExampleCards();
  renderFutureCards();

  /* Three.js CDN 로드 확인 — 모바일·GitHub Pages 환경 */
  if (typeof THREE === 'undefined') {
    console.warn('Three.js 로드 실패 — 3D 기능이 비활성화됩니다.');
    const hint = document.querySelector('.three-hint');
    if (hint) hint.textContent = '3D 라이브러리 로드 중… 네트워크 연결을 확인해 주세요.';
  } else {
    initHero3D();
    Revolution3D.init();
  }

  DrawingCanvas.init();
  initConcepts();
  initPrinciples();
  IdeaBoard.init();
}

document.addEventListener('DOMContentLoaded', initApp);
