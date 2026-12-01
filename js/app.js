import * as THREE from "three";
import { PROFILE, PROJECTS as P, CERTIFICATIONS } from "./data.js";

const $ = (s) => document.getElementById(s);
const PI = Math.PI;
const T2 = PI * 2;
const PW = 1.36;
const PH = 1.83;
const PY = 1.95;

const small = matchMedia("(max-width:819px),(orientation:portrait) and (max-width:1100px)");

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

const CARD_FONTS = {
  display: "'Space Grotesk', sans-serif",
  body: "Inter, sans-serif",
  mono: "'JetBrains Mono', monospace"
};

const [, coverImages] = await Promise.all([
  Promise.all([
    `700 40px ${CARD_FONTS.display}`,
    `500 20px ${CARD_FONTS.body}`,
    `italic 400 20px ${CARD_FONTS.body}`,
    `400 20px ${CARD_FONTS.mono}`
  ].map((f) => document.fonts.load(f))).catch(() => {}),
  Promise.all(P.map((p) => loadImage(p.cover)))
]);

function wrapWords(x, words, maxWidth) {
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (x.measureText(w).width > maxWidth) return null;
    const next = cur ? `${cur} ${w}` : w;
    if (x.measureText(next).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function fitLines(x, text, maxWidth, fontSizes, maxLines = 3) {
  const words = text.toUpperCase().split(" ");
  for (const size of fontSizes) {
    x.font = `700 ${size}px ${CARD_FONTS.display}`;
    const lines = wrapWords(x, words, maxWidth);
    if (lines && lines.length <= maxLines) {
      return { size, lines };
    }
  }
  const fallbackSize = fontSizes[fontSizes.length - 1];
  x.font = `700 ${fallbackSize}px ${CARD_FONTS.display}`;
  const lines = wrapWords(x, words, maxWidth) || [words.join(" ")];
  return { size: fallbackSize, lines: lines.slice(0, maxLines) };
}

function fitStack(x, tags, maxWidth) {
  const out = [];
  for (const tag of tags) {
    const candidate = [...out, tag].join(" · ");
    if (x.measureText(candidate).width <= maxWidth) {
      out.push(tag);
    } else {
      break;
    }
  }
  return out.join(" · ");
}

function drawCover(x, img, dx, dy, dw, dh) {
  const ir = img.width / img.height;
  const dr = dw / dh;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (ir > dr) {
    sw = img.height * dr;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dr;
    sy = (img.height - sh) / 2;
  }
  x.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function cardCanvas(p, i, coverImg) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 688;
  const x = c.getContext("2d");

  x.fillStyle = p.c;
  x.fillRect(0, 0, 512, 688);
  x.strokeStyle = "#3A3550";
  x.lineWidth = 3;
  x.strokeRect(24, 24, 464, 640);

  x.fillStyle = "#3A3550";
  x.font = `400 20px ${CARD_FONTS.mono}`;
  x.fillText(`0${i + 1} / 0${P.length}`, 48, 66);

  const { size, lines } = fitLines(x, p.cardTitle || p.t, 416, [44, 38, 32], 2);
  const lineStep = Math.round(size * 1.06);
  const titleY = lines.length === 1 ? 132 : 118;
  x.font = `700 ${size}px ${CARD_FONTS.display}`;
  lines.forEach((l, k) => x.fillText(l, 48, titleY + k * lineStep));

  if (coverImg) {
    const boxY = lines.length === 1 ? 174 : 200;
    const boxH = lines.length === 1 ? 312 : 296;
    drawCover(x, coverImg, 48, boxY, 416, boxH);
    x.strokeStyle = "#3A3550";
    x.lineWidth = 2;
    x.strokeRect(48, boxY, 416, boxH);
  }

  x.font = `italic 400 24px ${CARD_FONTS.body}`;
  x.fillText(p.role, 48, 550);

  x.font = `400 17px ${CARD_FONTS.mono}`;
  x.globalAlpha = 0.7;
  x.fillText(fitStack(x, p.s, 416), 48, 592);
  x.fillText(`${p.y} · PROJECT`, 48, 628);
  x.globalAlpha = 1;
  return c;
}

const cv = P.map((p, i) => cardCanvas(p, i, coverImages[i]));

// ===== three.js =====
const R = 18;
const RIN = 12.2;
const H = 6.2;
const STEP = T2 / 36;
const D = small.matches ? 0.14 + 0.9 * STEP : 0.14;

const rd = new THREE.WebGLRenderer({ canvas: $("gl"), antialias: true });
rd.setPixelRatio(Math.min(devicePixelRatio, 2));
rd.outputColorSpace = THREE.SRGBColorSpace;

const sc = new THREE.Scene();
sc.background = new THREE.Color("#FFF9EC");
sc.fog = new THREE.Fog("#FFF9EC", 10, 46);

const cam = new THREE.PerspectiveCamera(56, 1, 0.05, 100);

function grad(st, w = 4, h = 256) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, h);
  st.forEach(([o, k]) => g.addColorStop(o, k));
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const B = (o) => new THREE.MeshBasicMaterial(o);

const ow = new THREE.Mesh(
  new THREE.CylinderGeometry(R, R, H, 160, 1, true),
  B({
    map: grad([
      [0, "#F5EBD8"],
      [0.2, "#FBF3E3"],
      [0.6, "#FBF3E3"],
      [0.86, "#F8EDD9"],
      [1, "#EFDFC4"]
    ]),
    side: THREE.BackSide
  })
);
ow.position.y = H / 2;
sc.add(ow);

const ip = new THREE.Mesh(
  new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true),
  B({
    map: grad([
      [0, "#F7EEDD"],
      [0.3, "#FFFAF0"],
      [0.8, "#FDF5E6"],
      [1, "#F1E1C6"]
    ])
  })
);
ip.position.y = H / 2;
sc.add(ip);

const fc = document.createElement("canvas");
fc.width = fc.height = 1024;
const fx = fc.getContext("2d");
const fg = fx.createRadialGradient(512, 512, (512 * RIN) / R, 512, 512, 512);
[
  [0, "#EDD6B0"],
  [0.55, "#F3E1C3"],
  [1, "#EFDAB8"]
].forEach(([o, k]) => fg.addColorStop(o, k));
fx.fillStyle = fg;
fx.fillRect(0, 0, 1024, 1024);

const ft = new THREE.CanvasTexture(fc);
ft.colorSpace = THREE.SRGBColorSpace;
const fl = new THREE.Mesh(new THREE.CircleGeometry(R, 160), B({ map: ft }));
fl.rotation.x = -PI / 2;
sc.add(fl);

const ce = new THREE.Mesh(
  new THREE.CircleGeometry(R, 160),
  B({ color: "#FAF1E0", side: THREE.BackSide })
);
ce.rotation.x = -PI / 2;
ce.position.y = H;
sc.add(ce);

const tex = cv.map((c) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = rd.capabilities.getMaxAnisotropy();
  return t;
});

const fm = B({ color: "#D3AA72" });
const picks = [];

function hang(i, a, rad, out) {
  const g = new THREE.Group();
  g.position.set(rad * Math.cos(a), 0, rad * Math.sin(a));
  out ? g.lookAt(0, 0, 0) : g.lookAt(2 * g.position.x, 0, 2 * g.position.z);

  const f = new THREE.Mesh(new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06), fm);
  f.position.set(0, PY, 0.045);
  g.add(f);

  const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), B({ map: tex[i] }));
  m.position.set(0, PY, 0.077);
  m.userData = { i, a, out };
  g.add(m);
  picks.push(m);
  sc.add(g);
}

for (let s = 0; s < 36; s++) hang(s % P.length, s * STEP, 17.98, true);
for (let k = 0; k < 24; k++) hang((k + 4) % P.length, ((k + 0.5) * T2) / 24, 12.22, false);

// ===== camera pose =====
const WALK = () =>
  small.matches
    ? { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
    : { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };

const S = { th: D, ...WALK() };
let tgt = D;
let g = null;
let foc = null;
let last = 0;
let panel = null;

function place() {
  const { th, r, yaw, y, pitch } = S;
  const px = r * Math.cos(th);
  const pz = r * Math.sin(th);
  const tx = Math.sin(th);
  const tz = -Math.cos(th);
  const nx = Math.cos(th);
  const nz = Math.sin(th);
  cam.position.set(px, y, pz);
  cam.lookAt(
    px + Math.cos(yaw) * tx + Math.sin(yaw) * nx,
    y + pitch,
    pz + Math.cos(yaw) * tz + Math.sin(yaw) * nz
  );
}

function glide(T) {
  g = { f: { ...S }, T, t: 0 };
}

function syncJumpBar(activeIdx = null) {
  const btns = document.querySelectorAll("#jumpBar button");
  btns.forEach((b) => b.classList.toggle("a", Number(b.dataset.idx) === activeIdx));
}

function jumpToProject(idx) {
  const candidates = picks.filter((m) => m.userData.out && m.userData.i === idx);
  if (!candidates.length) return;
  let best = candidates[0];
  let bestDist = Infinity;
  for (const m of candidates) {
    const a = m.userData.a + T2 * Math.round((S.th - m.userData.a) / T2);
    const d = Math.abs(a - S.th);
    if (d < bestDist) {
      bestDist = d;
      best = m;
    }
  }
  focusOn(best);
}

$("jumpBar").innerHTML = P.map(
  (p, i) => `<button type="button" data-idx="${i}" title="Jump to 0${i + 1} ${p.cardTitle}">0${i + 1}</button>`
).join("");
$("jumpBar").onclick = (e) => {
  const b = e.target.closest("button[data-idx]");
  if (b) jumpToProject(+b.dataset.idx);
};

function setHints(focused) {
  const sm = small.matches;
  if (focused) {
    $("h1").textContent = sm ? "Tap the painting to open it" : "Click the painting to open it";
    $("h2").textContent = sm ? "Tap outside to step back" : "Esc or click away to step back";
  } else {
    $("h1").textContent = sm ? "Swipe or drag to walk round" : "Scroll or drag to walk round";
    $("h2").textContent = sm ? "Tap a project to look closer" : "Click a project to look closer";
  }
}

function focusOn(m) {
  foc = m.userData;
  const a = foc.a + T2 * Math.round((S.th - foc.a) / T2);
  const sm = small.matches;
  const o = foc.out;
  glide(
    o
      ? { th: a, r: R - (sm ? 5.6 : 4.26), yaw: PI / 2, y: PY - (sm ? 0.72 : 0.52), pitch: 0 }
      : { th: a, r: RIN + (sm ? 5.6 : 4.26), yaw: -PI / 2, y: PY - (sm ? 0.72 : 0.52), pitch: 0 }
  );
  syncJumpBar(foc.i);
  setHints(true);
}

function back() {
  if (!foc) return;
  foc = null;
  syncJumpBar(null);
  tgt = S.th + D;
  glide({ th: tgt, ...WALK() });
  setHints(false);
}

setHints(false);

function resize() {
  const w = innerWidth;
  const h = window.visualViewport ? Math.round(window.visualViewport.height) : innerHeight;
  rd.setSize(w, h);
  cam.aspect = w / h;
  cam.fov = w >= h ? 56 : 70;
  cam.updateProjectionMatrix();
  setHints(!!foc);
}

addEventListener("resize", resize);
if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
resize();

// ===== input =====
const el = $("gl");
const ray = new THREE.Raycaster();
const pt = new THREE.Vector2();
let dn = null;

const pick = (e) => {
  const rect = el.getBoundingClientRect();
  pt.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  ray.setFromCamera(pt, cam);
  const h = ray.intersectObjects(picks)[0];
  return h && h.object;
};

addEventListener(
  "wheel",
  (e) => {
    if (panel || viewerOpen) return;
    if (foc) {
      back();
      return;
    }
    tgt += -e.deltaY * (e.deltaMode ? 33 : 1) * 0.0016;
  },
  { passive: true }
);

el.addEventListener("pointerdown", (e) => {
  dn = { x: e.clientX, y: e.clientY, t: tgt, m: 0 };
  el.classList.add("dn");
});

addEventListener("pointermove", (e) => {
  if (dn) {
    const dx = e.clientX - dn.x;
    const dy = e.clientY - dn.y;
    if (Math.hypot(dx, dy) > 6) {
      dn.m = 1;
      if (foc) back();
      else tgt = dn.t + (Math.abs(dx) > Math.abs(dy) ? dx : dy) * (small.matches ? 0.0042 : 0.0022);
    }
  } else if (e.target === el) {
    el.classList.toggle("hv", !!pick(e));
  }
});

addEventListener("pointerup", (e) => {
  el.classList.remove("dn");
  if (!dn || dn.m || panel || viewerOpen) {
    dn = null;
    return;
  }
  dn = null;
  const m = pick(e);
  if (!m) return back();
  if (foc && m.userData.i === foc.i && Math.abs(m.userData.a - foc.a) < 0.01) {
    openProj(foc.i);
  } else {
    focusOn(m);
  }
});

const snap = (d) => {
  if (foc) back();
  tgt = (Math.round((tgt - D) / STEP) - d) * STEP + D;
};

$("nx").onclick = () => snap(1);
$("pv").onclick = () => snap(-1);

// ===== plate viewer =====
let viewerItems = [];
let viewerIndex = 0;
let viewerOpen = false;

function renderViewer() {
  const item = viewerItems[viewerIndex];
  if (!item) return;
  $("viewerImg").src = item.src;
  $("viewerImg").alt = item.alt || "";
  $("viewerCap").textContent = item.alt || "";
  $("viewerCount").textContent = `${viewerIndex + 1} / ${viewerItems.length}`;
  const multi = viewerItems.length > 1;
  $("vPrev").style.visibility = multi ? "visible" : "hidden";
  $("vNext").style.visibility = multi ? "visible" : "hidden";
}

function openViewer(items, startIndex = 0) {
  viewerItems = items;
  viewerIndex = startIndex;
  viewerOpen = true;
  renderViewer();
  $("viewer").classList.add("on");
}

function closeViewer() {
  viewerOpen = false;
  $("viewer").classList.remove("on");
}

function stepViewer(dir) {
  if (!viewerItems.length) return;
  viewerIndex = (viewerIndex + dir + viewerItems.length) % viewerItems.length;
  renderViewer();
}

$("vClose").onclick = closeViewer;
$("vPrev").onclick = () => stepViewer(-1);
$("vNext").onclick = () => stepViewer(1);
$("viewer").addEventListener("click", (e) => {
  if (e.target === $("viewer")) closeViewer();
});

let viewerTouchX = null;
$("viewer").addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length === 1) viewerTouchX = e.touches[0].clientX;
  },
  { passive: true }
);
$("viewer").addEventListener(
  "touchend",
  (e) => {
    if (viewerTouchX === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - viewerTouchX;
    viewerTouchX = null;
    if (Math.abs(dx) > 45 && viewerItems.length > 1) stepViewer(dx < 0 ? 1 : -1);
  },
  { passive: true }
);

// ===== panels =====
const nav = document.querySelector(".nav");
const gui = $("gui");
const navButtons = {
  null: $("n1"),
  list: $("n2"),
  exp: $("n3"),
  about: $("n5"),
  con: $("n4")
};

const hashMap = {
  list: "#work",
  exp: "#experience",
  about: "#about",
  con: "#contact"
};

function show(id, pushHash = true) {
  document.querySelectorAll(".pg").forEach((p) => p.classList.remove("on"));
  panel = id;
  if (id) {
    $(id).classList.add("on");
    $(id).scrollTop = 0;
    nav.classList.add("on");
    gui.classList.add("off");
    el.style.opacity = 0;
    if (pushHash && hashMap[id]) history.replaceState(null, "", hashMap[id]);
  } else {
    nav.classList.remove("on");
    gui.classList.remove("off");
    el.style.opacity = 1;
    if (pushHash && location.hash) history.replaceState(null, "", location.pathname);
  }
  $("tg").className = id === "list" ? "" : "a";
  $("tl").className = id === "list" ? "a" : "";

  Object.values(navButtons).forEach((b) => b && b.classList.remove("on"));
  const activeKey = id === "page" ? "list" : String(id);
  if (navButtons[activeKey]) navButtons[activeKey].classList.add("on");
}

function closeAll() {
  show(null);
}

const cvUrls = cv.map((c) => c.toDataURL());
let activeFilter = "all";
let searchQuery = "";

function renderGrid() {
  const q = searchQuery.trim().toLowerCase();
  const items = P.map((p, i) => ({ p, i })).filter(({ p }) => {
    const matchCat = activeFilter === "all" || (p.cats && p.cats.includes(activeFilter));
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [p.t, p.cardTitle, p.role, p.y, ...p.s, ...(p.pipeline || []), ...p.d].join(" ").toLowerCase();
    return haystack.includes(q);
  });

  if (!items.length) {
    $("grid").innerHTML = `
      <div class="empty-state">
        <p>No projects match “${searchQuery.replace(/[<>&"]/g, "")}”.</p>
        <button class="btn-ghost" id="resetFiltersBtn" type="button">Reset Filters</button>
      </div>`;
    $("resetFiltersBtn").onclick = () => {
      activeFilter = "all";
      searchQuery = "";
      $("projSearch").value = "";
      $("filterBar").querySelectorAll("button").forEach((b) => b.classList.toggle("a", b.dataset.cat === "all"));
      renderGrid();
    };
    return;
  }

  $("grid").innerHTML = items
    .map(
      ({ p, i }) => `
      <div class="card" data-i="${i}">
        <div class="im" style="background-image:url(${cvUrls[i]})"></div>
        <b>${p.t}</b>
        <i>${p.role}</i>
        <small>${p.y} · ${p.images.length} Plates</small>
      </div>`
    )
    .join("");
}

renderGrid();

$("filterBar").onclick = (e) => {
  const btn = e.target.closest("button[data-cat]");
  if (!btn) return;
  $("filterBar").querySelectorAll("button").forEach((b) => b.classList.remove("a"));
  btn.classList.add("a");
  activeFilter = btn.dataset.cat;
  renderGrid();
};

$("projSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderGrid();
});

$("grid").onclick = (e) => {
  const c = e.target.closest(".card");
  if (c) openProj(+c.dataset.i);
};

$("certsGrid").innerHTML = CERTIFICATIONS.map(
  (cert, idx) => `
  <div class="plate-card" data-cert="${idx}">
    <div class="plate-im"><img src="${cert.src}" alt="${cert.title}" decoding="async"/></div>
    <b>${cert.title}</b>
    <i>${cert.issuer} · ${cert.date}</i>
  </div>`
).join("");

$("certsGrid").onclick = (e) => {
  const card = e.target.closest(".plate-card");
  if (!card) return;
  const items = CERTIFICATIONS.map((c) => ({ src: c.src, alt: `${c.title} — ${c.issuer} (${c.date})` }));
  openViewer(items, +card.dataset.cert);
};

function openProj(i) {
  const p = P[i];
  const prevIdx = (i - 1 + P.length) % P.length;
  const nextIdx = (i + 1) % P.length;
  const paras = p.d.map((para) => `<p>${para}</p>`).join("");
  const pipelineHtml =
    p.pipeline && p.pipeline.length
      ? `
      <div class="pipeline-box">
        <small>Architecture &amp; Pipeline Flow</small>
        <div class="pipeline-flow">
          ${p.pipeline.map((step) => `<span class="pipe-step">${step}</span>`).join(`<span class="pipe-arrow">→</span>`)}
        </div>
      </div>`
      : "";
  const extLinks = [
    p.repo ? `<a class="btn-ghost" href="${p.repo}" target="_blank" rel="noopener">VIEW SOURCE →</a>` : "",
    p.live ? `<a class="btn-ghost" href="${p.live}" target="_blank" rel="noopener">LIVE DEMO →</a>` : ""
  ]
    .filter(Boolean)
    .join("");
  const shotsHtml =
    p.images && p.images.length
      ? `
      <div class="shots-wrap" id="projShots">
        <h3>Project Screenshots — ${p.images.length} Plates</h3>
        <div class="shots-grid" id="shotsGrid">
          ${p.images
            .map(
              (img, idx) => `
            <div class="plate-card" data-shot="${idx}">
              <div class="plate-im"><img src="${img.src}" alt="${img.alt}" decoding="async"/></div>
              <b>${String(idx + 1).padStart(2, "0")} / ${String(p.images.length).padStart(2, "0")}</b>
              <i>${img.alt}</i>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      : "";

  $("det").innerHTML = `
    <div class="det-sticky"></div>
    <div>
      <div class="mono" style="font-size:11px;letter-spacing:.12em;color:var(--ink60)">0${i + 1} / 0${P.length} · ${p.y}</div>
      <h2 style="margin:10px 0 6px">${p.t}</h2>
      <div class="det-role">${p.role}</div>
      ${paras}
      ${pipelineHtml}
      <div>${p.s.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      <div class="btn-row">
        ${p.images && p.images.length ? `<button class="btn" id="viewShotsBtn" type="button">VIEW SCREENSHOTS (${p.images.length}) →</button>` : ""}
        ${extLinks}
      </div>
    </div>`;

  const c = cv[i];
  const n = document.createElement("canvas");
  n.width = c.width;
  n.height = c.height;
  n.getContext("2d").drawImage(c, 0, 0);
  $("det").firstElementChild.appendChild(n);

  $("projShotsContainer").innerHTML = shotsHtml;
  $("projNav").innerHTML = `
    <button id="projPrev">← 0${prevIdx + 1} ${P[prevIdx].cardTitle}</button>
    <button id="projList">ALL PROJECTS</button>
    <button id="projNext">0${nextIdx + 1} ${P[nextIdx].cardTitle} →</button>
  `;
  $("projPrev").onclick = () => openProj(prevIdx);
  $("projList").onclick = () => show("list");
  $("projNext").onclick = () => openProj(nextIdx);

  if (p.images && p.images.length) {
    $("viewShotsBtn").onclick = () => openViewer(p.images, 0);
    $("shotsGrid").onclick = (e) => {
      const card = e.target.closest(".plate-card");
      if (card) openViewer(p.images, +card.dataset.shot);
    };
  }

  history.replaceState(null, "", `#project-${i + 1}`);
  show("page", false);
}

// Render Contact list from PROFILE (includes optional GitHub when configured)
const conRows = [
  {
    label: "Email",
    html: `<div class="con-val"><a href="mailto:${PROFILE.email}">${PROFILE.email}</a><button class="btn-ghost" id="copyEmailBtn" type="button">Copy</button></div>`
  },
  {
    label: "Phone",
    html: `<a href="tel:${PROFILE.phone}">${PROFILE.phone}</a>`
  },
  {
    label: "LinkedIn",
    html: `<a href="${PROFILE.linkedin}" target="_blank" rel="noopener">${PROFILE.linkedinLabel}</a>`
  }
];
if (PROFILE.github) {
  conRows.push({
    label: "GitHub",
    html: `<a href="${PROFILE.github}" target="_blank" rel="noopener">${PROFILE.githubLabel || PROFILE.github.replace(/^https?:\/\//, "")}</a>`
  });
}
conRows.push({
  label: "Resume",
  html: `<div class="con-val"><a href="assets/resume/Sharmila_L_Resume_DevOps.pdf" target="_blank" rel="noopener">Sharmila_L_Resume_DevOps.pdf</a></div>`
});
$("conList").innerHTML = conRows
  .map((r) => `<div class="con-row"><small>${r.label}</small>${r.html}</div>`)
  .join("");

// Copy email & contact composer
const copyBtn = $("copyEmailBtn");
if (copyBtn) {
  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = "Copied ✓";
    } catch {
      copyBtn.textContent = PROFILE.email;
    }
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 2000);
  };
}

const copyMsgBtn = $("copyMsgBtn");
if (copyMsgBtn) {
  copyMsgBtn.onclick = async () => {
    const name = $("cName").value.trim() || "Hiring Team";
    const email = $("cEmail").value.trim();
    const subj = $("cSubject").value.trim() || "DevOps / Cloud Engineer Inquiry";
    const msg = $("cMessage").value.trim() || "(Message text)";
    const fromLine = email ? `${name} (${email})` : name;
    const text = `To: ${PROFILE.email}\nSubject: ${subj}\n\nHi Sharmila,\n\n${msg}\n\nBest,\n${fromLine}`;
    try {
      await navigator.clipboard.writeText(text);
      copyMsgBtn.textContent = "Copied ✓";
      $("formNote").textContent = `Message copied to clipboard — ready to paste into any email to ${PROFILE.email}.`;
    } catch {
      $("formNote").textContent = `Please email ${PROFILE.email} directly.`;
    }
    setTimeout(() => {
      copyMsgBtn.textContent = "Copy Message";
    }, 2200);
  };
}

const contactForm = $("contactForm");
if (contactForm) {
  if (PROFILE.formEndpoint) {
    $("sendMsgBtn").textContent = "SEND MESSAGE →";
    $("formNote").textContent = `Sends directly to ${PROFILE.email}.`;
  }

  contactForm.onsubmit = async (e) => {
    e.preventDefault();
    const name = $("cName").value.trim();
    const email = $("cEmail").value.trim();
    const subj = $("cSubject").value.trim();
    const msg = $("cMessage").value.trim();
    const fromLine = email ? `${name} (${email})` : name;

    if (PROFILE.formEndpoint) {
      $("sendMsgBtn").textContent = "SENDING...";
      try {
        const isWeb3 = !/^https?:\/\//.test(PROFILE.formEndpoint);
        const url = isWeb3 ? "https://api.web3forms.com/submit" : PROFILE.formEndpoint;
        const payload = isWeb3
          ? { access_key: PROFILE.formEndpoint, name, email, subject: subj, message: msg, botcheck: "" }
          : { name, email, subject: subj, message: msg };
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success !== false) {
          $("formNote").textContent = "Message delivered! Thank you for reaching out.";
          contactForm.reset();
        } else {
          throw new Error(data.message || "Submit failed");
        }
      } catch {
        $("formNote").textContent = `Direct submit unavailable — opening email draft for ${PROFILE.email}.`;
        window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(`Hi Sharmila,\n\n${msg}\n\nBest,\n${fromLine}`)}`;
      } finally {
        $("sendMsgBtn").textContent = "SEND MESSAGE →";
      }
      return;
    }

    const body = `Hi Sharmila,\n\n${msg}\n\nBest,\n${fromLine}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    $("formNote").textContent = `Draft opened in your email app. You can also click "Copy Message" or email ${PROFILE.email}.`;
  };
}

$("cl").onclick = () => show(foc ? null : "list");
$("lg").onclick = $("n1").onclick = $("tg").onclick = closeAll;
$("n2").onclick = $("tl").onclick = $("go").onclick = () => show("list");
$("n3").onclick = () => show("exp");
$("n5").onclick = () => show("about");
$("n4").onclick = () => show("con");

function applyHash() {
  const h = location.hash;
  if (h === "#work") show("list", false);
  else if (h === "#experience") show("exp", false);
  else if (h === "#about") show("about", false);
  else if (h === "#contact") show("con", false);
  else if (/^#project-[1-6]$/.test(h)) openProj(parseInt(h.split("-")[1], 10) - 1);
}

addEventListener("hashchange", applyHash);
applyHash();

addEventListener("keydown", (e) => {
  const typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if (viewerOpen) {
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowRight") stepViewer(1);
    if (e.key === "ArrowLeft") stepViewer(-1);
    return;
  }
  if (e.key === "/" && !typing) {
    e.preventDefault();
    if (panel !== "list") show("list");
    setTimeout(() => $("projSearch").focus(), 50);
    return;
  }
  if (e.key === "Escape") {
    if (document.activeElement === $("projSearch") && $("projSearch").value) {
      $("projSearch").value = "";
      searchQuery = "";
      renderGrid();
      return;
    }
    if (panel === "page") show(foc ? null : "list");
    else if (panel) closeAll();
    else back();
  }
  if (!panel && !typing) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") snap(1);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") snap(-1);
  }
});

// initialize active nav state
if (!panel) navButtons["null"].classList.add("on");

// ===== loop =====
S.th = D + 0.16;
S.r -= 0.35;
const t0 = performance.now();

function frame(n) {
  const dt = Math.min(0.05, (n - (last || n)) / 1000);
  last = n;
  const k = Math.min(1, (n - t0) / 1400);
  const ie = 1 - Math.pow(2, -10 * k);

  if (g) {
    g.t = Math.min(1, g.t + dt / 0.95);
    const t = g.t;
    const e3 = 1 - Math.pow(1 - t, 3);
    S.th = g.f.th + (g.T.th - g.f.th) * (1 - Math.pow(1 - t, 4));
    S.yaw = g.f.yaw + (g.T.yaw - g.f.yaw) * (1 - Math.pow(1 - t, 2));
    for (const q of ["r", "y", "pitch"]) S[q] = g.f[q] + (g.T[q] - g.f[q]) * e3;
    if (t === 1) {
      g = null;
      if (!foc) tgt = S.th;
    }
  } else if (!foc) {
    S.th += (tgt - S.th) * (1 - Math.exp(-dt / 0.36));
    if (k < 1) {
      const w = WALK();
      S.r = w.r - 0.35 * (1 - ie);
    }
  }

  place();
  rd.render(sc, cam);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
