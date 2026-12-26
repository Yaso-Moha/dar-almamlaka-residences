(() => {
  const { destinations } = window.DAR_DATA;
  let lang = 'en';
  let zoomedId = null;
  let activeFloorIdx = 0;

  const STORAGE_KEY = 'dar_almamlaka_reservations_v2';
  let reservations = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const $ = (id) => document.getElementById(id);

  function fmtSar(n) {
    return `${Number(n).toLocaleString('en-US')} SAR`;
  }

  function saveReservations() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    $('staysCount').textContent = reservations.length;
  }

  // ============================================================
  // 1. LENIS CINEMA SMOOTH SCROLL + SCROLL PROGRESS HAIRLINE
  // ============================================================
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({ duration: 0.85, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true, wheelMultiplier: 1.05 });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
    }
  }

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    $('scrollFill').style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // ============================================================
  // 2. MAGNETIC CINEMA CURSOR (100% GPU translate3d, zero reflow)
  // ============================================================
  const cursor = $('cinemaCursor');
  let cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  let tx = cx, ty = cy;
  window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function cursorLoop() {
    cx += (tx - cx) * 0.24;
    cy += (ty - cy) * 0.24;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(cursorLoop);
  })();

  function bindCursorLabels() {
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('expanded');
        cursor.textContent = el.getAttribute('data-cursor');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('expanded');
        cursor.textContent = '';
      });
    });
  }

  // ============================================================
  // 3. ACT I & ACT III: GSAP SCROLLTRIGGER CINEMA CHOREOGRAPHY
  // ============================================================
  const floorPresets = [
    {
      tag: 'LEVEL 26 · KAFD RIYADH',
      title: 'Grand Sky Majlis',
      titleAr: 'المجلس السماوي الرئيسي',
      desc: 'Double-height panoramic travertine & walnut sanctuary overlooking the Riyadh twilight skyline.',
      img: 'assets/penthouse_majlis.jpg',
      destId: 'riyadh'
    },
    {
      tag: 'LEVEL 22 · CULINARY SALON',
      title: 'Chef’s Marble Kitchen',
      titleAr: 'مطبخ الشيف الرخامي',
      desc: 'Fluted dark walnut cabinetry, black-and-gold marble waterfall island, and illuminated dining terrace.',
      img: 'assets/chef_kitchen.jpg',
      destId: 'riyadh'
    },
    {
      tag: 'LEVEL 18 · HERITAGE WING',
      title: 'Najdi Reflection Courtyard',
      titleAr: 'فناء الدرعية النجدي',
      desc: 'Sculpted mud-brick Najdi geometry with illuminated triangular niches and a private twilight reflection pool.',
      img: 'assets/diriyah_heritage.jpg',
      destId: 'diriyah'
    }
  ];

  function selectExplodeFloor(idx) {
    activeFloorIdx = idx;
    const f = floorPresets[idx];
    document.querySelectorAll('.iso-plate').forEach((p, i) => p.classList.toggle('active', i === idx));
    $('loupeImg').src = f.img;
    $('loupeTag').textContent = f.tag;
    $('loupeTitle').textContent = lang === 'ar' ? f.titleAr : f.title;
    $('loupeDesc').textContent = f.desc;
    $('magnifierLens').style.backgroundImage = `url('${f.img}')`;
  }

  function initScrollChoreography() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // ACT I: Dolly Zoom + Split Title + Callout Pins + Aperture Portal into Penthouse
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: '#act1',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0
      }
    });

    tl1
      .to('#scrollCue', { opacity: 0, y: 12, duration: 0.12 }, 0)
      .to('#heroExt', { scale: 1.14, duration: 0.55, ease: 'none' }, 0)
      .to('#wordLeft', { x: -190, opacity: 0, duration: 0.36 }, 0.04)
      .to('#wordRight', { x: 190, opacity: 0, duration: 0.36 }, 0.04)
      .to('#heroEyebrow', { y: -30, opacity: 0, duration: 0.25 }, 0.04)
      .to('#heroSub', { y: 36, opacity: 0, duration: 0.28 }, 0.04)
      .to(['#pin1', '#pin2', '#pin3'], { opacity: 1, y: 0, stagger: 0.05, duration: 0.2 }, 0.16)
      .to(['#pin1', '#pin2', '#pin3'], { opacity: 0, y: -22, duration: 0.16 }, 0.42)
      .to('#heroInt', { opacity: 1, scale: 1.0, duration: 0.44, ease: 'power2.inOut' }, 0.44)
      .to('#portalCaption', { opacity: 1, y: -12, duration: 0.22 }, 0.72);

    // ACT III: 3D Floor Plate Explosion on Scroll
    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: '#act3',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0,
        onUpdate: (self) => {
          const p = self.progress;
          const next = p < 0.36 ? 0 : p < 0.7 ? 1 : 2;
          if (next !== activeFloorIdx) selectExplodeFloor(next);
        }
      }
    });

    tl3
      .fromTo('#plate0', { y: -42 }, { y: -158, duration: 1 }, 0)
      .fromTo('#plate1', { y: 0 }, { y: 0, duration: 1 }, 0)
      .fromTo('#plate2', { y: 42 }, { y: 158, duration: 1 }, 0);
  }

  // Interactive Click on Isometric Plates
  document.querySelectorAll('.iso-plate').forEach((el) => {
    el.addEventListener('click', () => selectExplodeFloor(Number(el.dataset.floor)));
  });

  // ============================================================
  // 4. OPTICAL DETAIL LOUPE ON INTERIOR STAGE (Video 2 inspired!)
  // ============================================================
  const loupeStage = $('loupeStage');
  const lens = $('magnifierLens');
  lens.style.backgroundImage = `url('${floorPresets[0].img}')`;

  loupeStage.addEventListener('mousemove', (e) => {
    const r = loupeStage.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const zoom = 2.15;
    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;
    lens.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
    lens.style.backgroundPosition = `${-(x * zoom - 78)}px ${-(y * zoom - 78)}px`;
  });

  // ============================================================
  // 5. ACT II: ASCENTA-STYLE CAMERA-ZOOM ALCOVE GALLERY
  // ============================================================
  function renderGallery() {
    const rig = $('cameraRig');
    rig.innerHTML = destinations.map((d) => `
      <article class="alcove ${zoomedId === d.id ? 'focused' : ''}" data-id="${d.id}" data-cursor="ZOOM IN">
        <img class="alcove-img" id="alcoveImg-${d.id}" src="${d.heroImage}" alt="${d.name}" />
        <div class="alcove-scrim"></div>
        <div class="alcove-meta">
          <div class="alcove-num">${d.num} · ${(lang === 'ar' ? d.regionAr : d.region).toUpperCase()}</div>
          <h3 class="alcove-title font-editorial">${lang === 'ar' ? d.nameAr : d.name}</h3>
          <div class="alcove-sub">${lang === 'ar' ? d.availabilityAr : d.availability} · ${d.areaSqm} m²</div>
          <span class="alcove-rate">${fmtSar(d.rateSar)} / ${lang === 'ar' ? 'ليلة' : 'night'}</span>
        </div>
      </article>
    `).join('');

    rig.querySelectorAll('.alcove').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        if (zoomedId === id) {
          resetGalleryCamera();
        } else {
          window.zoomToAlcove(id);
        }
      });
    });
    bindCursorLabels();
  }

  window.zoomToAlcove = function (id) {
    const section = $('act2');
    const rig = $('cameraRig');
    const dest = destinations.find((d) => d.id === id);
    if (!dest) return;

    zoomedId = id;
    section.classList.add('zoomed');
    rig.querySelectorAll('.alcove').forEach((el) => {
      const isFocused = el.dataset.id === id;
      el.classList.toggle('focused', isFocused);
      el.setAttribute('data-cursor', isFocused ? 'ZOOM OUT' : 'ZOOM IN');
    });
    if (cursor.classList.contains('expanded')) cursor.textContent = 'ZOOM OUT';

    // Calculate exact camera dolly pan & zoom onto this alcove (positioned left-of-center to frame the plaque!)
    const targetCard = rig.querySelector(`.alcove[data-id="${id}"]`);
    const rigRect = rig.getBoundingClientRect();
    const cardRect = targetCard.getBoundingClientRect();
    const cardCx = cardRect.left - rigRect.left + cardRect.width / 2;
    const rigCx = rigRect.width / 2;
    const isMobile = window.innerWidth < 980;
    const scale = isMobile ? 1.12 : 1.44;
    const desiredScreenX = isMobile ? rigCx : rigRect.width * 0.30;
    const shiftX = (desiredScreenX - rigCx) / scale + (rigCx - cardCx);

    rig.style.transform = `scale(${scale}) translate3d(${shiftX.toFixed(1)}px, 0px, 0px)`;

    // Populate sculpted Obsidian Detail Plaque beside zoomed residence
    const galleryViews = [
      { label: 'Exterior', img: dest.heroImage },
      { label: 'Grand Majlis', img: 'assets/penthouse_majlis.jpg' },
      { label: 'Chef Kitchen', img: 'assets/chef_kitchen.jpg' }
    ];

    $('focusPlaque').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span style="font-size:11px; letter-spacing:0.18em; color:var(--gold); font-weight:700; text-transform:uppercase;">${dest.num} · ${dest.region} · ${dest.coords}</span>
        <button id="backGalleryBtn" class="btn-ghost" style="padding:6px 12px; font-size:11px;">← Gallery</button>
      </div>
      <h3 class="font-editorial" style="font-size:36px; font-weight:500; line-height:1.02;">${lang === 'ar' ? dest.nameAr : dest.name}</h3>
      <p style="font-size:13.5px; color:rgba(246,243,236,0.82); line-height:1.6; margin-top:10px;">${lang === 'ar' ? dest.descriptionAr : dest.description}</p>

      <div class="plaque-thumbs">
        ${galleryViews.map((v, i) => `
          <button class="plaque-thumb ${i === 0 ? 'active' : ''}" data-img="${v.img}" title="${v.label}">
            <img src="${v.img}" alt="${v.label}" />
          </button>
        `).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; font-size:12.5px; color:var(--muted); padding:12px 0; border-top:1px solid var(--border); border-bottom:1px solid var(--border); margin-bottom:16px;">
        <span>${dest.areaSqm} m²</span>
        <span>${dest.guests} Guests</span>
        <span style="color:#34d399; font-weight:600;">${lang === 'ar' ? dest.availabilityAr : dest.availability}</span>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
        <div>
          <div style="font-size:21px; font-weight:700; color:var(--gold-bright);">${fmtSar(dest.rateSar)}</div>
          <div style="font-size:11px; color:var(--muted);">per night + 15% ZATCA VAT</div>
        </div>
        <button id="plaqueBookBtn" class="btn-gold" style="padding:12px 20px;">Reserve Now</button>
      </div>
    `;

    $('backGalleryBtn').onclick = resetGalleryCamera;
    $('plaqueBookBtn').onclick = () => openBookingDrawer(dest.id);
    $('focusPlaque').querySelectorAll('.plaque-thumb').forEach((tb) => {
      tb.addEventListener('click', () => {
        $('focusPlaque').querySelectorAll('.plaque-thumb').forEach((x) => x.classList.remove('active'));
        tb.classList.add('active');
        const imgEl = $(`alcoveImg-${dest.id}`);
        if (imgEl) imgEl.src = tb.dataset.img;
      });
    });
  };

  function resetGalleryCamera() {
    zoomedId = null;
    $('act2').classList.remove('zoomed');
    $('cameraRig').style.transform = 'scale(1) translate3d(0px, 0px, 0px)';
    $('cameraRig').querySelectorAll('.alcove').forEach((el) => {
      el.classList.remove('focused');
      el.setAttribute('data-cursor', 'ZOOM IN');
    });
    cursor.classList.remove('expanded');
    cursor.textContent = '';
  }

  // Subtle 3D mouse parallax on Gallery when not zoomed
  $('act2').addEventListener('mousemove', (e) => {
    if (zoomedId || window.innerWidth < 980) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    $('cameraRig').style.transform = `rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
  });
  $('act2').addEventListener('mouseleave', () => {
    if (!zoomedId) $('cameraRig').style.transform = 'rotateY(0deg) rotateX(0deg)';
  });

  // ============================================================
  // 6. ACT IV: INTERACTIVE 3D ARCHITECTURAL WIREFRAME CANVAS
  // ============================================================
  function init3DWireframe() {
    const canvas = $('archCanvas');
    const ctx = canvas.getContext('2d');
    let rotY = 0.55, rotX = 0.36, targetY = 0.55, targetX = 0.36;

    const boxes = [
      { x: 0, z: 0, w: 0.72, d: 0.72, h: 2.9, accent: true },
      { x: -1.45, z: -0.45, w: 0.9, d: 0.75, h: 1.45, accent: false },
      { x: 1.38, z: -0.35, w: 0.85, d: 0.85, h: 1.9, accent: false },
      { x: -1.25, z: 1.05, w: 1.05, d: 0.65, h: 0.85, accent: false },
      { x: 1.25, z: 1.1, w: 0.95, d: 0.7, h: 1.15, accent: false },
      { x: 0.05, z: -1.45, w: 1.1, d: 0.65, h: 1.25, accent: false }
    ];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      targetY = 0.55 + ((e.clientX - rect.left) / rect.width - 0.5) * 1.25;
      targetX = 0.36 + ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    });

    function project(x, y, z, w, h) {
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);
      const rx = x * cy - z * sy;
      const rz = x * sy + z * cy;
      const ry = y * cx - rz * sx;
      const fz = y * sx + rz * cx + 7.2;
      const scale = Math.min(w, h) * 1.18 / fz;
      return [w / 2 + rx * scale, h * 0.63 - ry * scale];
    }

    function drawBox(b, w, h) {
      const hw = b.w / 2, hd = b.d / 2;
      const pts = [
        [b.x - hw, 0, b.z - hd], [b.x + hw, 0, b.z - hd],
        [b.x + hw, 0, b.z + hd], [b.x - hw, 0, b.z + hd],
        [b.x - hw, b.h, b.z - hd], [b.x + hw, b.h, b.z - hd],
        [b.x + hw, b.h, b.z + hd], [b.x - hw, b.h, b.z + hd]
      ].map(([px, py, pz]) => project(px, py, pz, w, h));

      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      ctx.strokeStyle = b.accent ? '#876322' : 'rgba(9, 12, 18, 0.38)';
      ctx.lineWidth = b.accent ? 1.6 : 0.9;
      ctx.beginPath();
      edges.forEach(([a, c]) => { ctx.moveTo(pts[a][0], pts[a][1]); ctx.lineTo(pts[c][0], pts[c][1]); });
      ctx.stroke();

      const floors = Math.max(3, Math.round(b.h * 4));
      ctx.strokeStyle = b.accent ? 'rgba(135, 99, 34, 0.42)' : 'rgba(9, 12, 18, 0.14)';
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      for (let f = 1; f < floors; f++) {
        const y = (b.h / floors) * f;
        const r = [
          project(b.x - hw, y, b.z - hd, w, h),
          project(b.x + hw, y, b.z - hd, w, h),
          project(b.x + hw, y, b.z + hd, w, h),
          project(b.x - hw, y, b.z + hd, w, h)
        ];
        ctx.moveTo(r[0][0], r[0][1]); ctx.lineTo(r[1][0], r[1][1]);
        ctx.lineTo(r[2][0], r[2][1]); ctx.lineTo(r[3][0], r[3][1]); ctx.closePath();
      }
      ctx.stroke();
    }

    let isVisible = false;
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    obs.observe(canvas);

    (function frame() {
      if (isVisible) {
        const rect = canvas.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        targetY += 0.0018;
        rotY += (targetY - rotY) * 0.06;
        rotX += (targetX - rotX) * 0.06;

        ctx.strokeStyle = 'rgba(9, 12, 18, 0.08)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (let i = -3; i <= 3; i++) {
          const a = project(i, 0, -3, rect.width, rect.height);
          const b = project(i, 0, 3, rect.width, rect.height);
          ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
          const c = project(-3, 0, i, rect.width, rect.height);
          const d = project(3, 0, i, rect.width, rect.height);
          ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]);
        }
        ctx.stroke();
        boxes.forEach((b) => drawBox(b, rect.width, rect.height));
      }
      requestAnimationFrame(frame);
    })();
  }

  // ============================================================
  // 7. STATEFUL SAR + 15% ZATCA VAT BOOKING & MY STAYS ENGINE
  // ============================================================
  function openBookingDrawer(destId) {
    const dest = destinations.find((d) => d.id === destId) || destinations[0];
    const today = new Date();
    const checkin = new Date(today.getTime() + 2 * 86400000).toISOString().slice(0, 10);
    const checkout = new Date(today.getTime() + 5 * 86400000).toISOString().slice(0, 10);

    $('drawerPanel').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-size:11px; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); font-weight:700;">Instant Reservation Engine</div>
          <h3 class="font-editorial" style="font-size:28px; margin-top:2px;">${lang === 'ar' ? dest.nameAr : dest.name}</h3>
        </div>
        <button id="closeDrawerBtn" class="btn-ghost">✕</button>
      </div>
      <img src="${dest.heroImage}" style="width:100%; height:145px; object-fit:cover; border-radius:14px; border:1px solid var(--border);" />
      <form id="bookingForm" style="display:flex; flex-direction:column; gap:14px;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div><label class="field-label">Check-In</label><input id="bkIn" class="field-input" type="date" value="${checkin}" required /></div>
          <div><label class="field-label">Check-Out</label><input id="bkOut" class="field-input" type="date" value="${checkout}" required /></div>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div><label class="field-label">Guest Name</label><input id="bkName" class="field-input" type="text" placeholder="e.g. Sultan Al-Otaibi" required /></div>
          <div><label class="field-label">Purpose</label><select id="bkType" class="field-input"><option value="Private Stay">Private Stay</option><option value="VIP Viewing">VIP Viewing</option></select></div>
        </div>
        <div>
          <label class="field-label">Concierge Add-Ons</label>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <label class="addon-row"><span><input type="checkbox" class="addon-cb" value="1200" /> &nbsp;Private Saudi Chef</span><span style="color:var(--gold); font-weight:600;">+1,200 SAR</span></label>
            <label class="addon-row"><span><input type="checkbox" class="addon-cb" value="850" /> &nbsp;Maybach Airport Transfer</span><span style="color:var(--gold); font-weight:600;">+850 SAR</span></label>
            <label class="addon-row"><span><input type="checkbox" class="addon-cb" value="4500" /> &nbsp;Helicopter Transfer</span><span style="color:var(--gold); font-weight:600;">+4,500 SAR</span></label>
          </div>
        </div>
        <div id="invoicePreview" class="invoice-box"></div>
        <button type="submit" class="btn-gold" style="padding:13px; width:100%;">Confirm Reservation &amp; Issue Receipt</button>
      </form>
    `;

    $('drawerBackdrop').classList.add('open');
    $('closeDrawerBtn').onclick = () => $('drawerBackdrop').classList.remove('open');

    function recalc() {
      const nights = Math.max(1, Math.round((new Date($('bkOut').value) - new Date($('bkIn').value)) / 86400000) || 1);
      let addons = 0;
      document.querySelectorAll('.addon-cb:checked').forEach((cb) => { addons += Number(cb.value); });
      const base = dest.rateSar * nights;
      const vat = Math.round((base + addons) * 0.15);
      const total = base + addons + vat;
      $('invoicePreview').innerHTML = `
        <div class="invoice-row"><span>${fmtSar(dest.rateSar)} × ${nights} nights</span><span>${fmtSar(base)}</span></div>
        <div class="invoice-row"><span>Concierge Add-ons</span><span>${fmtSar(addons)}</span></div>
        <div class="invoice-row"><span>ZATCA VAT (15%)</span><span>${fmtSar(vat)}</span></div>
        <div class="invoice-row invoice-total"><span>Total Payable</span><span>${fmtSar(total)}</span></div>
      `;
      return { nights, total };
    }

    recalc();
    $('bkIn').addEventListener('change', recalc);
    $('bkOut').addEventListener('change', recalc);
    document.querySelectorAll('.addon-cb').forEach((cb) => cb.addEventListener('change', recalc));

    $('bookingForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const { nights, total } = recalc();
      const rec = {
        ref: `DM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        destName: dest.name,
        region: dest.region,
        guest: $('bkName').value.trim(),
        type: $('bkType').value,
        checkin: $('bkIn').value,
        checkout: $('bkOut').value,
        nights,
        total
      };
      reservations.unshift(rec);
      saveReservations();

      $('drawerPanel').innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="color:#34d399; font-size:12px; font-weight:700; letter-spacing:0.14em;">● RESERVATION CONFIRMED</span>
          <button id="closeDrawerBtn2" class="btn-ghost">✕</button>
        </div>
        <h3 class="font-editorial" style="font-size:32px;">Welcome to ${rec.destName}</h3>
        <div class="invoice-box">
          <div class="invoice-row"><span>Reference ID</span><strong style="color:var(--gold);">${rec.ref}</strong></div>
          <div class="invoice-row"><span>Guest</span><span>${rec.guest}</span></div>
          <div class="invoice-row"><span>Dates</span><span>${rec.checkin} → ${rec.checkout} (${rec.nights}n)</span></div>
          <div class="invoice-row invoice-total"><span>Total (incl. 15% VAT)</span><span>${fmtSar(rec.total)}</span></div>
        </div>
        <button id="openStaysBtn2" class="btn-gold" style="padding:12px;">Open My Stays (${reservations.length})</button>
      `;
      $('closeDrawerBtn2').onclick = () => $('drawerBackdrop').classList.remove('open');
      $('openStaysBtn2').onclick = openMyStaysDrawer;
    });
  }

  function openMyStaysDrawer() {
    $('drawerPanel').innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <div style="font-size:11px; letter-spacing:0.15em; text-transform:uppercase; color:var(--gold); font-weight:700;">Guest Portal</div>
          <h3 class="font-editorial" style="font-size:28px;">My Reservations (${reservations.length})</h3>
        </div>
        <button id="closeDrawerBtn3" class="btn-ghost">✕</button>
      </div>
      ${reservations.length === 0
        ? `<p style="color:var(--muted); font-size:14px;">No active reservations yet. Click any alcove in the gallery to book a stay.</p>`
        : reservations.map((r, idx) => `
          <div class="invoice-box" style="background:rgba(255,255,255,0.04); border-color:var(--border);">
            <div class="invoice-row"><strong style="color:var(--gold);">${r.ref}</strong><span style="color:#34d399; font-size:11.5px;">Confirmed</span></div>
            <div style="font-size:16px; font-weight:600;">${r.destName} · ${r.region}</div>
            <div style="font-size:12.5px; color:var(--muted);">${r.guest} · ${r.checkin} → ${r.checkout}</div>
            <div class="invoice-row" style="margin-top:6px; align-items:center;">
              <strong>${fmtSar(r.total)}</strong>
              <button class="btn-ghost cancel-btn" data-idx="${idx}" style="padding:5px 11px; font-size:11px;">Cancel</button>
            </div>
          </div>
        `).join('')
      }
    `;
    $('drawerBackdrop').classList.add('open');
    $('closeDrawerBtn3').onclick = () => $('drawerBackdrop').classList.remove('open');
    $('drawerPanel').querySelectorAll('.cancel-btn').forEach((b) => {
      b.addEventListener('click', () => {
        reservations.splice(Number(b.dataset.idx), 1);
        saveReservations();
        openMyStaysDrawer();
      });
    });
  }

  // Liquid Glass Footer refraction
  $('liquidCard').addEventListener('mousemove', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  });

  $('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const em = $('newsletterEmail').value.trim();
    if (em) {
      $('newsletterMsg').textContent = `✓ ${em} added to Dar Al-Mamlaka private releases.`;
      $('newsletterEmail').value = '';
    }
  });

  $('langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('langToggle').textContent = lang === 'ar' ? 'EN / English' : 'AR / عربي';
    document.querySelectorAll('[data-en]').forEach((el) => {
      el.textContent = el.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en');
    });
    renderGallery();
    selectExplodeFloor(activeFloorIdx);
  });

  $('quickReserveBtn').onclick = () => openBookingDrawer(zoomedId || 'riyadh');
  $('loupeBookBtn').onclick = () => openBookingDrawer(floorPresets[activeFloorIdx].destId);
  $('myStaysBtn').onclick = openMyStaysDrawer;
  $('drawerBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'drawerBackdrop') $('drawerBackdrop').classList.remove('open');
  });

  // Escape key exits gallery camera zoom or drawer
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $('drawerBackdrop').classList.remove('open');
      if (zoomedId) resetGalleryCamera();
    }
  });

  saveReservations();
  renderGallery();
  selectExplodeFloor(0);
  initScrollChoreography();
  init3DWireframe();
  bindCursorLabels();
})();
