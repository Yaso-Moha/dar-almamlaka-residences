import * as THREE from 'three';

// =========================================================================
// VERIFIED 360° ROOMS (ZERO FAKE/MISMATCHED PINS!)
// Extra rooms (02 Pool, 03 Garage, 04 Atrium) auto-activate the second
// you drop their 360° panorama JPG into 03_panoramas_360/!
// =========================================================================
const ALL_ROOMS = [
  {
    id: 'majlis', num: '01', floor: 'ground',
    x: 29.5, y: 57.5, arrivalX: 50, arrivalY: 63,
    image: '03_panoramas_360/01_majlis.jpg',
    en: { name: 'Grand Majlis', sub: 'Double-height · Curved sofas, pool & KAFD sunset · 94 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'المجلس الرئيسي', sub: 'سقف مزدوج · كنب منحني وإطلالة المسبح وكافد · 94 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'pool', num: '02', floor: 'ground',
    x: 50, y: 85, arrivalX: 50, arrivalY: 79,
    image: '03_panoramas_360/02_pool.jpg',
    en: { name: 'Infinity Pool', sub: 'Heated travertine lap pool & twilight reflection · 24 m', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'المسبح اللانهائي', sub: 'مسبح ترافرتين مدفأ بإضاءة مائية · 24 متر', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'garage', num: '03', floor: 'ground',
    x: 27.5, y: 29.5,
    image: '03_panoramas_360/03_garage.jpg',
    en: { name: 'Two-Car Gallery', sub: 'Red Italian supercar & matte-black G-Class · 58 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'معرض السيارات الخاص', sub: 'سيارة رياضية حمراء وـ G-Class سوداء · 58 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'atrium', num: '04', floor: 'ground',
    x: 56, y: 58,
    image: '03_panoramas_360/04_atrium.jpg',
    en: { name: 'Grand Atrium & Piano', sub: 'Glossy black grand piano & curved marble stair · 72 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'البهو والبيانو الكبير', sub: 'بيانو أسود لامع ودرج رخامي مضاء · 72 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'master', num: '08', floor: 'first',
    x: 25.5, y: 61.5, arrivalX: 31, arrivalY: 42,
    image: '03_panoramas_360/08_master.jpg',
    en: { name: 'Master Suite', sub: 'Backlit travertine, walk-in dressing & pool terrace · 86 m²', floorLabel: 'FIRST FLOOR' },
    ar: { name: 'الجناح الملكي الرئيسي', sub: 'جدار ترافرتين مضاء وغرفة ملابس وتراس · 86 م²', floorLabel: 'الدور الأول' }
  },
  // Extra rooms — auto-activate instantly when you drop the Flow JPG into 03_panoramas_360/!
  {
    id: 'kitchen', num: '05', floor: 'ground',
    x: 71, y: 32.5,
    image: '03_panoramas_360/05_kitchen.jpg',
    en: { name: 'Show Kitchen', sub: 'Marble waterfall island & dark walnut cabinetry · 46 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'المطبخ المفتوح', sub: 'جزيرة رخام طبيعي وخزائن جوز فاخرة · 46 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'dining', num: '06', floor: 'ground',
    x: 71, y: 47.5,
    image: '03_panoramas_360/06_dining.jpg',
    en: { name: 'Formal Dining', sub: '10-seat courtyard dining salon & gold chandelier · 44 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'صالة الطعام الرسمية', sub: 'طاولة ضيافة لـ 10 أشخاص وثريا فاخرة · 44 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'pergola', num: '07', floor: 'ground',
    x: 86, y: 80.5,
    image: '03_panoramas_360/07_pergola.jpg',
    en: { name: 'Shaded Pergola', sub: 'Cedar lounge, firepit & pool terrace · 38 m²', floorLabel: 'GROUND FLOOR' },
    ar: { name: 'الجلسة الخارجية المظللة', sub: 'برجولا خشبية وموقد نار مطل على المسبح · 38 م²', floorLabel: 'الدور الأرضي' }
  },
  {
    id: 'dressing', num: '09', floor: 'first',
    x: 24, y: 29.5,
    image: '03_panoramas_360/09_dressing.jpg',
    en: { name: 'Walk-In Dressing', sub: 'Custom walnut wardrobes & marble island · 32 m²', floorLabel: 'FIRST FLOOR' },
    ar: { name: 'غرفة الملابس الفاخرة', sub: 'خزائن جوز وجزيرة مجوهرات رخامية · 32 م²', floorLabel: 'الدور الأول' }
  },
  {
    id: 'spa', num: '10', floor: 'first',
    x: 36, y: 26.5,
    image: '03_panoramas_360/10_spa.jpg',
    en: { name: 'Travertine Spa Bath', sub: 'Freestanding soaking tub & rainfall shower · 36 m²', floorLabel: 'FIRST FLOOR' },
    ar: { name: 'حمام السبا الرخامي', sub: 'حوض استحمام مستقل وغرفة بخار · 36 م²', floorLabel: 'الدور الأول' }
  },
  {
    id: 'study', num: '11', floor: 'first',
    x: 50, y: 31,
    image: '03_panoramas_360/11_study.jpg',
    en: { name: 'Executive Study', sub: 'Private library overlooking the double-height atrium · 34 m²', floorLabel: 'FIRST FLOOR' },
    ar: { name: 'المكتب التنفيذي', sub: 'مكتبة خاصة مطلة على البهو · 34 م²', floorLabel: 'الدور الأول' }
  },
  {
    id: 'cinema', num: '13', floor: 'first',
    x: 76, y: 47,
    image: '03_panoramas_360/13_cinema.jpg',
    en: { name: 'Private Cinema', sub: 'Acoustic Dolby lounge & dark walnut paneling · 40 m²', floorLabel: 'FIRST FLOOR' },
    ar: { name: 'السينما الخاصة', sub: 'صالة عرض عازلة للصوت · 40 م²', floorLabel: 'الدور الأول' }
  }
];

let availableRooms = [];
let currentLang = 'en';
let currentFloor = 'arrival';
let isTransitioning = false;
let lightingVal = 100;
let activeRoomIdx = 0;

// DOM
const imgArrival = document.getElementById('imgArrival');
const layerGround = document.getElementById('layerGround');
const layerFirst = document.getElementById('layerFirst');
const groundNightImg = document.getElementById('groundNightImg');
const firstNightImg = document.getElementById('firstNightImg');
const arrivalVignette = document.getElementById('arrivalVignette');
const arrivalBottomBar = document.getElementById('arrivalBottomBar');
const lightingBar = document.getElementById('lightingBar');
const lightingSlider = document.getElementById('lightingSlider');
const lightingTimeBadge = document.getElementById('lightingTimeBadge');
const roomDropdownWrap = document.getElementById('roomDropdownWrap');
const dropdownMenu = document.getElementById('dropdownMenu');
const pinsOverlay = document.getElementById('pinsOverlay');
const hudFloorLabel = document.getElementById('hudFloorLabel');
const floorButtons = document.querySelectorAll('.floor-btn');

const vids = {
  a2g: document.getElementById('vidA2G'),
  g2a: document.getElementById('vidG2A'),
  g2f: document.getElementById('vidG2F'),
  f2g: document.getElementById('vidF2G')
};

const I18N = {
  en: {
    brandTitle: 'DAR AL-MAMLAKA', villaTag: 'VILLA 01', locationTag: 'AL-DIRIYAH, RIYADH',
    navArrival: 'ARRIVAL', navGround: 'GROUND', navFirst: 'FIRST',
    viewArrival: 'ARRIVAL', viewGround: 'GROUND FLOOR', viewFirst: 'FIRST FLOOR',
    bookViewing: 'BOOK A VIEWING', chooseRoom: 'Choose a room', roomsLabel: 'Rooms',
    eyebrow: 'RIYADH SIGNATURE RESIDENCE · VEO 3.1 CINEMA EDITION',
    exploreVilla: 'Explore Villa 01', exploreSub: 'Al-Diriyah · 1,240 m² · SAR 28.5M',
    dragHint: 'DRAG TO LOOK AROUND · SCROLL TO ZOOM',
    dragHintTouch: 'SWIPE TO LOOK · PINCH TO ZOOM',
    privateOffice: 'PRIVATE CLIENT OFFICE · RIYADH', reserveViewing: 'Reserve Private Viewing',
    unitLabel: 'Residence', baseLabel: 'Base Valuation', taxLabel: 'ZATCA RETT / Tax (5%)', totalLabel: 'Total Allocation',
    fullName: 'Full Name', contact: 'WhatsApp or Email', confirmBtn: 'CONFIRM APPOINTMENT',
    bookingSuccess: 'Appointment registered. Our Riyadh advisor will contact you shortly.'
  },
  ar: {
    brandTitle: 'دار المملكة', villaTag: 'فيلا 01', locationTag: 'الدرعية، الرياض',
    navArrival: 'الواجهة', navGround: 'الأرضي', navFirst: 'الأول',
    viewArrival: 'الواجهة الرئيسية', viewGround: 'الدور الأرضي', viewFirst: 'الدور الأول',
    bookViewing: 'احجز معاينة', chooseRoom: 'اختر الغرفة', roomsLabel: 'الغرف',
    eyebrow: 'إقامة فاخرة في الرياض · نسخة السينما VEO 3.1',
    exploreVilla: 'استكشف فيلا 01', exploreSub: 'الدرعية · 1,240 م² · 28.5 مليون ريال',
    dragHint: 'اسحب للاستكشاف · عجلة الماوس للتقريب',
    dragHintTouch: 'اسحب للاستكشاف · قرّب بإصبعين',
    privateOffice: 'مكتب كبار الشخصيات · الرياض', reserveViewing: 'حجز معاينة خاصة',
    unitLabel: 'الوحدة', baseLabel: 'القيمة الأساسية', taxLabel: 'ضريبة التصرفات (5%)', totalLabel: 'الإجمالي',
    fullName: 'الاسم الكامل', contact: 'واتساب أو البريد', confirmBtn: 'تأكيد الموعد',
    bookingSuccess: 'تم تسجيل طلبك بنجاح. سيتواصل معك مستشارنا في الرياض قريباً.'
  }
};

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const transitionLoader = document.getElementById('transitionLoader');

// =========================================================================
// REAL VEO 3.1 FORWARD + REVERSE DRONE TRANSITION PLAYER
// =========================================================================
function playVideoOnce(vid) {
  return new Promise((resolve) => {
    vid.currentTime = 0;
    const onWait = () => transitionLoader?.classList.remove('hidden');
    const onPlay = () => transitionLoader?.classList.add('hidden');
    const done = () => {
      vid.removeEventListener('ended', done);
      vid.removeEventListener('waiting', onWait);
      vid.removeEventListener('playing', onPlay);
      transitionLoader?.classList.add('hidden');
      vid.classList.remove('playing');
      resolve();
    };
    vid.addEventListener('waiting', onWait);
    vid.addEventListener('playing', onPlay);
    vid.addEventListener('ended', done);
    vid.classList.add('playing');
    if (vid.readyState < 3) onWait();
    vid.play().catch(done);
  });
}

function setActiveStaticFloor(floor) {
  imgArrival.classList.toggle('active', floor === 'arrival');
  layerGround.classList.toggle('active', floor === 'ground');
  layerFirst.classList.toggle('active', floor === 'first');
  arrivalVignette.classList.toggle('hidden-soft', floor !== 'arrival');
  arrivalBottomBar.classList.toggle('hidden', floor !== 'arrival');
  lightingBar.classList.toggle('hidden', floor === 'arrival');
  roomDropdownWrap.classList.toggle('hidden', floor === 'arrival');
  floorButtons.forEach((b) => b.classList.toggle('active', b.dataset.floor === floor));
  currentFloor = floor;
  updateHudLabel();
  renderPins();
}

async function goToFloor(target) {
  if (target === currentFloor || isTransitioning) return;
  isTransitioning = true;
  pinsOverlay.classList.add('hidden-during-flight');
  arrivalBottomBar.classList.add('hidden');
  dropdownMenu.classList.add('hidden');

  // Lock cutaways to night during morph so lighting matches Veo video frames pixel-for-pixel!
  if (target !== 'arrival' || currentFloor !== 'arrival') {
    applyLighting(100);
    lightingSlider.value = 100;
  }

  // Chain real Veo 3.1 videos seamlessly for every possible jump!
  if (currentFloor === 'arrival' && target === 'ground') {
    await playVideoOnce(vids.a2g);
  } else if (currentFloor === 'ground' && target === 'arrival') {
    await playVideoOnce(vids.g2a);
  } else if (currentFloor === 'ground' && target === 'first') {
    await playVideoOnce(vids.g2f);
  } else if (currentFloor === 'first' && target === 'ground') {
    await playVideoOnce(vids.f2g);
  } else if (currentFloor === 'arrival' && target === 'first') {
    await playVideoOnce(vids.a2g);
    await playVideoOnce(vids.g2f);
  } else if (currentFloor === 'first' && target === 'arrival') {
    await playVideoOnce(vids.f2g);
    await playVideoOnce(vids.g2a);
  }

  setActiveStaticFloor(target);
  pinsOverlay.classList.remove('hidden-during-flight');
  isTransitioning = false;
}

floorButtons.forEach((b) => b.addEventListener('click', () => goToFloor(b.dataset.floor)));

// =========================================================================
// PIXEL-ALIGNED DAY <-> DEEP NIGHT LIGHTING SLIDER
// =========================================================================
function applyLighting(val) {
  lightingVal = Number(val);
  const ratio = lightingVal / 100;
  groundNightImg.style.opacity = ratio.toFixed(3);
  firstNightImg.style.opacity = ratio.toFixed(3);
  const totalMins = Math.round(750 + ratio * (1245 - 750)); // 12:30 PM -> 8:45 PM
  const hrs24 = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  lightingTimeBadge.textContent = `${hrs24 > 12 ? hrs24 - 12 : hrs24}:${String(mins).padStart(2, '0')} PM`;
}
lightingSlider.addEventListener('input', (e) => applyLighting(e.target.value));
document.getElementById('btnDay').addEventListener('click', () => { lightingSlider.value = 0; applyLighting(0); });
document.getElementById('btnNight').addEventListener('click', () => { lightingSlider.value = 100; applyLighting(100); });
applyLighting(100);

// =========================================================================
// AUTO-DETECT ONLY REAL, EXISTING 360° PANORAMAS (ZERO BROKEN PINS!)
// =========================================================================
async function detectAvailableRooms() {
  const checked = await Promise.all(
    ALL_ROOMS.map(async (r) => {
      try {
        const res = await fetch(r.image, { method: 'HEAD' });
        return res.ok ? r : null;
      } catch {
        return null;
      }
    })
  );
  availableRooms = checked.filter(Boolean);
  renderPins();
  renderQuickCardsAndMenu();
}

function renderPins() {
  pinsOverlay.innerHTML = '';
  availableRooms.forEach((r, idx) => {
    let x, y;
    if (currentFloor === 'arrival' && r.arrivalX !== undefined) {
      x = r.arrivalX; y = r.arrivalY;
    } else if (currentFloor === r.floor) {
      x = r.x; y = r.y;
    } else return;

    const btn = document.createElement('button');
    btn.className = 'room-pin';
    btn.dataset.roomId = r.id;
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
    btn.innerHTML = `${r.num}<div class="pin-tooltip">${r[currentLang].name}<span>INTERACTIVE · HD</span></div>`;
    btn.addEventListener('click', () => openRoom360(idx));
    pinsOverlay.appendChild(btn);
  });
}

function renderQuickCardsAndMenu() {
  const quickCards = document.getElementById('quickCards');
  quickCards.innerHTML = '';
  dropdownMenu.innerHTML = '';
  availableRooms.forEach((r, idx) => {
    if (r.arrivalX !== undefined) {
      const card = document.createElement('button');
      card.className = 'quick-card';
      card.innerHTML = `<img src="${r.image}" alt="${r[currentLang].name}" /><div><div class="quick-card-title">${r[currentLang].name}</div><div class="quick-card-sub">INTERACTIVE · HD</div></div>`;
      card.addEventListener('click', () => openRoom360(idx));
      quickCards.appendChild(card);
    }
    const item = document.createElement('button');
    item.className = 'dropdown-item';
    item.innerHTML = `<span>${r.num} · ${r[currentLang].name}</span><span class="dropdown-badge">HD</span>`;
    item.addEventListener('click', async () => {
      dropdownMenu.classList.add('hidden');
      if (currentFloor !== r.floor) await goToFloor(r.floor);
      openRoom360(idx);
    });
    dropdownMenu.appendChild(item);
  });
}
document.getElementById('dropdownToggle').addEventListener('click', () => dropdownMenu.classList.toggle('hidden'));

// =========================================================================
// TRUE THREE.JS 2:1 EQUIRECTANGULAR 360° SPHERE VIEWER + LIVE COMPASS
// =========================================================================
const cinemaFrame = document.getElementById('cinemaFrame');
const roomModal = document.getElementById('roomModal');
const panoCanvas = document.getElementById('panoCanvas');
const viewerWrap = document.getElementById('viewerCanvasWrap');
const compassDeg = document.getElementById('compassDeg');
const compassCone = document.getElementById('compassCone');
const dragHint = document.getElementById('dragHint');

let renderer, scene, camera, sphere, loader;
let isOpen = false, isDrag = false, px = 0, py = 0;
let lon = 180, lat = 0, tLon = 180, tLat = 0, tFov = 70, raf = null;
let autoDir = 1, hasDragged = false;
const activePointers = new Map();
let lastPinchDist = null;
const LON_MIN = 112, LON_MAX = 248; // Clean front arc — hides wrap seam completely!
const LAT_MIN = -14, LAT_MAX = 14;  // Keeps ceiling & floor lines architecturally straight!

function initThree() {
  if (renderer) return;
  renderer = new THREE.WebGLRenderer({ canvas: panoCanvas, antialias: !isTouchDevice, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouchDevice ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(70, 16 / 9, 1, 1100);
  const geo = new THREE.SphereGeometry(500, isTouchDevice ? 48 : 64, isTouchDevice ? 32 : 40);
  geo.scale(-1, 1, 1);
  sphere = new THREE.Mesh(geo, new THREE.MeshBasicMaterial());
  scene.add(sphere);
  loader = new THREE.TextureLoader();

  viewerWrap.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    viewerWrap.setPointerCapture?.(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 1) {
      isDrag = true; hasDragged = true; px = e.clientX; py = e.clientY; dragHint.classList.add('faded');
    } else if (activePointers.size === 2) {
      isDrag = false;
      const pts = [...activePointers.values()];
      lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!isOpen || !activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2) {
      const pts = [...activePointers.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      if (lastPinchDist !== null) {
        tFov = THREE.MathUtils.clamp(tFov - (dist - lastPinchDist) * 0.14, 46, 74);
      }
      lastPinchDist = dist;
      return;
    }
    if (!isDrag) return;
    const sens = isTouchDevice ? 0.24 : 0.16;
    tLon = THREE.MathUtils.clamp(tLon - (e.clientX - px) * sens, LON_MIN, LON_MAX);
    tLat = THREE.MathUtils.clamp(tLat + (e.clientY - py) * (sens * 0.62), LAT_MIN, LAT_MAX);
    px = e.clientX; py = e.clientY;
  });
  const endPointer = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) lastPinchDist = null;
    if (activePointers.size === 0) isDrag = false;
    else if (activePointers.size === 1) {
      const [pt] = activePointers.values();
      px = pt.x; py = pt.y; isDrag = true;
    }
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);
  viewerWrap.addEventListener('wheel', (e) => {
    if (!isOpen) return;
    e.preventDefault();
    tFov = THREE.MathUtils.clamp(tFov + e.deltaY * 0.03, 46, 74);
  }, { passive: false });
}

function resizeThree() {
  if (!renderer || !isOpen) return;
  const r = viewerWrap.getBoundingClientRect();
  if (!r.width || !r.height) return;
  camera.aspect = r.width / r.height;
  camera.updateProjectionMatrix();
  renderer.setSize(r.width, r.height, false);
}

function loop360() {
  if (!isOpen) return;
  raf = requestAnimationFrame(loop360);
  if (!isDrag && !hasDragged) {
    tLon += 0.025 * autoDir;
    if (tLon >= 204) autoDir = -1;
    if (tLon <= 156) autoDir = 1;
  }
  lon += (tLon - lon) * 0.1;
  lat += (tLat - lat) * 0.1;
  camera.fov += (tFov - camera.fov) * 0.12;
  camera.updateProjectionMatrix();
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);
  camera.lookAt(500 * Math.sin(phi) * Math.cos(theta), 500 * Math.cos(phi), 500 * Math.sin(phi) * Math.sin(theta));
  renderer.render(scene, camera);
  const deg = Math.round(lon - 180);
  compassDeg.textContent = `${deg > 0 ? '+' : ''}${deg}°`;
  compassCone.setAttribute('transform', `rotate(${deg} 32 32)`);
}

async function openRoom360(idx) {
  if (!availableRooms.length) return;
  activeRoomIdx = (idx + availableRooms.length) % availableRooms.length;
  const r = availableRooms[activeRoomIdx];
  const label = r[currentLang];

  // Clean, instant modal reveal (ZERO blurry low-res CSS zoom!)
  cinemaFrame.classList.add('diving');
  document.getElementById('modalRoomKicker').textContent = `${I18N[currentLang].villaTag} · ${label.floorLabel} · ${r.num}`;
  document.getElementById('modalRoomTitle').textContent = label.name;
  document.getElementById('modalRoomSub').textContent = label.sub;
  dragHint.classList.remove('faded');
  roomModal.classList.remove('hidden');
  isOpen = true;
  hasDragged = false;
  autoDir = 1;
  initThree();
  resizeThree();
  tLon = lon = 180; tLat = lat = 0; tFov = 70;
  loader.load(r.image, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    if (sphere.material.map) sphere.material.map.dispose();
    sphere.material.map = tex;
    sphere.material.needsUpdate = true;
  });
  if (raf) cancelAnimationFrame(raf);
  loop360();
}

function closeRoom() {
  isOpen = false;
  roomModal.classList.add('hidden');
  cinemaFrame.classList.remove('diving');
  if (raf) { cancelAnimationFrame(raf); raf = null; }
}
document.getElementById('closeRoomModal').addEventListener('click', closeRoom);
document.getElementById('roomModalBackdrop').addEventListener('click', closeRoom);
document.getElementById('prevRoomBtn').addEventListener('click', () => openRoom360(activeRoomIdx - 1));
document.getElementById('nextRoomBtn').addEventListener('click', () => openRoom360(activeRoomIdx + 1));

// LANGUAGE & BOOKING
const langToggle = document.getElementById('langToggle');
function updateHudLabel() {
  const t = I18N[currentLang];
  hudFloorLabel.textContent = currentFloor === 'arrival' ? t.viewArrival : currentFloor === 'ground' ? t.viewGround : t.viewFirst;
}
function applyLang(l) {
  currentLang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = l === 'en' ? 'AR' : 'EN';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'dragHint' && isTouchDevice) { el.textContent = I18N[l].dragHintTouch; return; }
    if (I18N[l][key]) el.textContent = I18N[l][key];
  });
  updateHudLabel();
  renderPins();
  renderQuickCardsAndMenu();
}
langToggle.addEventListener('click', () => applyLang(currentLang === 'en' ? 'ar' : 'en'));

const bookingDrawer = document.getElementById('bookingDrawer');
const openBook = () => { closeRoom(); bookingDrawer.classList.remove('hidden'); };
document.getElementById('openBookingBtn').addEventListener('click', openBook);
document.getElementById('modalBookBtn').addEventListener('click', openBook);
document.getElementById('closeDrawerBtn').addEventListener('click', () => bookingDrawer.classList.add('hidden'));
document.getElementById('drawerBackdrop').addEventListener('click', () => bookingDrawer.classList.add('hidden'));
document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault(); document.getElementById('bookingSuccess').classList.remove('hidden'); e.target.reset();
});
window.addEventListener('resize', resizeThree);
window.addEventListener('orientationchange', () => setTimeout(resizeThree, 150));
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeRoom(); bookingDrawer.classList.add('hidden'); } });

applyLang('en');
detectAvailableRooms();

// Warm secondary full-quality transition videos on desktop only (mobile loads lazily to save cellular data & RAM!)
if (!isTouchDevice) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      [vids.g2a, vids.g2f, vids.f2g].forEach((v) => {
        if (!v.classList.contains('playing') && v.readyState < 4) {
          v.preload = 'auto';
          v.load();
        }
      });
    }, 600);
  });
}
