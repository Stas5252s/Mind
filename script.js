"use strict";

/* ══════════════════════════════════
           THREE.JS BACKGROUND
        ══════════════════════════════════ */
const bgC = document.getElementById("BG");
const R3 = new THREE.WebGLRenderer({
  canvas: bgC,
  antialias: true,
  alpha: false,
});
R3.setPixelRatio(Math.min(window.devicePixelRatio, 2));
R3.setClearColor(0x050508, 1);
R3.setSize(window.innerWidth, window.innerHeight);

const S3 = new THREE.Scene();
S3.fog = new THREE.FogExp2(0x050508, 0.0034);
const CAM = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  2000
);
CAM.position.set(0, 0, 90);

S3.add(new THREE.AmbientLight(0x0c0c1a, 3));
const PL1 = new THREE.PointLight(0xa78bfa, 4, 260);
PL1.position.set(50, 40, 40);
S3.add(PL1);
const PL2 = new THREE.PointLight(0x60a5fa, 3, 200);
PL2.position.set(-50, -30, 35);
S3.add(PL2);
const PL3 = new THREE.PointLight(0xf472b6, 2.5, 180);
PL3.position.set(10, -70, 25);
S3.add(PL3);

const MM = (c, e = 0.04) =>
  new THREE.MeshStandardMaterial({
    color: c,
    metalness: 0.95,
    roughness: 0.05,
    emissive: c,
    emissiveIntensity: e,
  });
const WM = (c, o = 0.12) =>
  new THREE.MeshBasicMaterial({
    color: c,
    wireframe: true,
    transparent: true,
    opacity: o,
  });

const mkMesh = (geo, mat, wMat, pos) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  if (wMat) m.add(new THREE.Mesh(geo, wMat));
  S3.add(m);
  return m;
};

const TK = mkMesh(
  new THREE.TorusKnotGeometry(20, 5, 256, 32, 3, 5),
  MM(0x1a0e40),
  WM(0xa78bfa, 0.1),
  [55, 5, -20]
);
const IC = mkMesh(
  new THREE.IcosahedronGeometry(15, 1),
  MM(0x080820),
  WM(0x60a5fa, 0.12),
  [-60, 15, -35]
);
const OC = mkMesh(
  new THREE.OctahedronGeometry(10, 0),
  MM(0x100824),
  WM(0xf472b6, 0.18),
  [25, -55, -10]
);
const TK2 = mkMesh(
  new THREE.TorusKnotGeometry(9, 2, 150, 20, 2, 7),
  MM(0x080818),
  WM(0xa78bfa, 0.18),
  [-50, -25, -40]
);
const DO = mkMesh(
  new THREE.DodecahedronGeometry(8, 0),
  MM(0x0a1030),
  WM(0xfbbf24, 0.14),
  [-20, 55, -20]
);

// Rings
const RG = new THREE.Group();
[0xa78bfa, 0x60a5fa, 0xf472b6, 0xfbbf24, 0x34d399].forEach((c, i) => {
  const r = new THREE.Mesh(
    new THREE.TorusGeometry(22 + i * 8, 0.25, 16, 80),
    new THREE.MeshBasicMaterial({
      color: c,
      transparent: true,
      opacity: 0.09 - i * 0.01,
    })
  );
  r.rotation.set(Math.PI / 2 + i * 0.4, 0, i * 0.7);
  RG.add(r);
});
RG.position.set(55, 5, -50);
S3.add(RG);

// DNA
const HG = new THREE.Group();
for (let i = 0; i < 70; i++) {
  const t = (i / 70) * Math.PI * 8;
  [
    [Math.cos(t) * 5, i * 1.1 - 38, Math.sin(t) * 5, 0xa78bfa],
    [
      Math.cos(t + Math.PI) * 5,
      i * 1.1 - 38,
      Math.sin(t + Math.PI) * 5,
      0x60a5fa,
    ],
  ].forEach(([x, y, z, c]) => {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 8, 8),
      new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.4,
      })
    );
    s.position.set(x, y, z);
    HG.add(s);
  });
}
HG.position.set(-85, 20, -55);
S3.add(HG);

// Particles
const PC = 9000,
  PG = new THREE.BufferGeometry();
const PP = new Float32Array(PC * 3),
  PCL = new Float32Array(PC * 3);
const PAL = [
  new THREE.Color(0xa78bfa),
  new THREE.Color(0x60a5fa),
  new THREE.Color(0xf472b6),
  new THREE.Color(0xfbbf24),
  new THREE.Color(0x34d399),
];
for (let i = 0; i < PC; i++) {
  const r = 70 + Math.random() * 130,
    th = Math.random() * Math.PI * 2,
    ph = Math.acos(2 * Math.random() - 1);
  PP[i * 3] = r * Math.sin(ph) * Math.cos(th);
  PP[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
  PP[i * 3 + 2] = r * Math.cos(ph) - 40;
  const cl = PAL[i % PAL.length];
  PCL[i * 3] = cl.r;
  PCL[i * 3 + 1] = cl.g;
  PCL[i * 3 + 2] = cl.b;
}
PG.setAttribute("position", new THREE.BufferAttribute(PP, 3));
PG.setAttribute("color", new THREE.BufferAttribute(PCL, 3));
const PT = new THREE.Points(
  PG,
  new THREE.PointsMaterial({
    size: 0.55,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    sizeAttenuation: true,
  })
);
S3.add(PT);

// Mini floaters
const MG = new THREE.Group();
const MGS = [
  new THREE.TetrahedronGeometry(2, 0),
  new THREE.OctahedronGeometry(1.6, 0),
  new THREE.IcosahedronGeometry(1.4, 0),
];
const MC = [0xa78bfa, 0x60a5fa, 0xf472b6, 0xfbbf24, 0x34d399];
for (let i = 0; i < 28; i++) {
  const m = new THREE.Mesh(
    MGS[i % 3],
    new THREE.MeshStandardMaterial({
      color: MC[i % 5],
      metalness: 0.9,
      roughness: 0.1,
      emissive: MC[i % 5],
      emissiveIntensity: 0.12,
    })
  );
  m.position.set(
    (Math.random() - 0.5) * 180,
    (Math.random() - 0.5) * 130,
    (Math.random() - 0.5) * 90 - 20
  );
  m.userData = {
    rx: (Math.random() - 0.5) * 0.009,
    ry: (Math.random() - 0.5) * 0.009,
    fy: Math.random() * Math.PI * 2,
    fs: 0.003 + Math.random() * 0.006,
    fa: 2 + Math.random() * 5,
    by: m.position.y,
  };
  MG.add(m);
}
S3.add(MG);

let mx3 = 0,
  my3 = 0,
  tx3 = 0,
  ty3 = 0;
document.addEventListener("mousemove", (e) => {
  tx3 = (e.clientX / window.innerWidth - 0.5) * 2;
  ty3 = (e.clientY / window.innerHeight - 0.5) * 2;
});
window.addEventListener("resize", () => {
  CAM.aspect = window.innerWidth / window.innerHeight;
  CAM.updateProjectionMatrix();
  R3.setSize(window.innerWidth, window.innerHeight);
});

let T3 = 0;
(function loop3() {
  requestAnimationFrame(loop3);
  T3 += 0.004;
  mx3 += (tx3 - mx3) * 0.04;
  my3 += (ty3 - my3) * 0.04;
  CAM.position.x = mx3 * 10;
  CAM.position.y = -my3 * 7;
  CAM.lookAt(0, 0, -15);
  TK.rotation.x += 0.003;
  TK.rotation.y += 0.005;
  TK.position.y = 5 + Math.sin(T3 * 0.7) * 9;
  IC.rotation.x += 0.004;
  IC.rotation.z += 0.003;
  IC.position.y = 15 + Math.cos(T3 * 0.5) * 11;
  OC.rotation.y += 0.008;
  OC.rotation.z += 0.005;
  TK2.rotation.x += 0.004;
  TK2.rotation.y -= 0.007;
  TK2.position.y = -25 + Math.sin(T3 * 0.4 + 1) * 13;
  DO.rotation.x += 0.005;
  DO.rotation.y += 0.003;
  DO.position.x = -20 + Math.sin(T3 * 0.6) * 8;
  RG.rotation.y += 0.003;
  HG.rotation.y += 0.008;
  PT.rotation.y += 0.0002;
  MG.children.forEach((m) => {
    m.rotation.x += m.userData.rx;
    m.rotation.y += m.userData.ry;
    m.position.y =
      m.userData.by +
      Math.sin(T3 * m.userData.fs * 200 + m.userData.fy) * m.userData.fa;
  });
  PL1.position.set(Math.sin(T3 * 1.1) * 70, Math.cos(T3 * 0.8) * 50, 40);
  PL2.position.set(
    Math.cos(T3 * 0.9) * 65,
    Math.sin(T3 * 0.7) * 40,
    35 + Math.sin(T3 * 1.2) * 20
  );
  PL3.position.set(
    Math.sin(T3 * 0.7 + 1) * 55,
    -70 + Math.cos(T3 * 1.3) * 22,
    25
  );
  R3.render(S3, CAM);
})();

/* ══════════════════════════════════
           CRYSTAL CANVAS
        ══════════════════════════════════ */
const ccEl = document.getElementById("cc");
const CR = new THREE.WebGLRenderer({
  canvas: ccEl,
  antialias: true,
  alpha: true,
});
CR.setClearColor(0, 0);
CR.setPixelRatio(Math.min(window.devicePixelRatio, 2));
CR.setSize(ccEl.clientWidth || 600, ccEl.clientHeight || 600);
const CS = new THREE.Scene(),
  CCAM = new THREE.PerspectiveCamera(50, 1, 0.1, 500);
CCAM.position.z = 32;
CS.add(new THREE.AmbientLight(0x0d0d22, 3));
const CPL1 = new THREE.PointLight(0xa78bfa, 5, 120);
CPL1.position.set(20, 20, 20);
CS.add(CPL1);
const CPL2 = new THREE.PointLight(0x60a5fa, 3, 120);
CPL2.position.set(-20, -15, 15);
CS.add(CPL2);
const CG = new THREE.Group();
[
  [new THREE.IcosahedronGeometry(8, 1), 0x1a0a40, 0xa78bfa, 0, 0],
  [new THREE.OctahedronGeometry(10, 0), 0x0a1030, 0x60a5fa, 0.5, 0.3],
  [new THREE.DodecahedronGeometry(6, 0), 0x150830, 0xf472b6, 1, 0],
  [new THREE.TetrahedronGeometry(12, 0), 0x0a1520, 0xfbbf24, 0.7, 0.7],
].forEach(([g, c, wc, rx, ry]) => {
  const m = new THREE.Mesh(
    g,
    new THREE.MeshStandardMaterial({
      color: c,
      metalness: 0.95,
      roughness: 0.05,
      transparent: true,
      opacity: 0.65,
    })
  );
  m.rotation.set(rx, ry, 0);
  CG.add(m);
  const w = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({
      color: wc,
      wireframe: true,
      opacity: 0.17,
      transparent: true,
    })
  );
  w.rotation.set(rx, ry, 0);
  CG.add(w);
});
const OG = new THREE.Group();
for (let i = 0; i < 8; i++) {
  const s = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 12, 12),
    new THREE.MeshStandardMaterial({
      color: MC[i % 5],
      emissive: MC[i % 5],
      emissiveIntensity: 0.5,
    })
  );
  s.position.set(
    Math.cos((i / 8) * Math.PI * 2) * 14,
    Math.sin((i / 8) * Math.PI * 2) * 4,
    Math.sin((i / 8) * Math.PI * 2) * 14
  );
  OG.add(s);
}
CG.add(OG);
CS.add(CG);
const CPG = new THREE.BufferGeometry(),
  CPPOS = new Float32Array(2000 * 3);
for (let i = 0; i < 2000; i++) {
  const a = Math.random() * Math.PI * 2,
    ro = 16 + (Math.random() - 0.5) * 4;
  CPPOS[i * 3] = Math.cos(a) * ro;
  CPPOS[i * 3 + 1] = (Math.random() - 0.5) * 3;
  CPPOS[i * 3 + 2] = Math.sin(a) * ro;
}
CPG.setAttribute("position", new THREE.BufferAttribute(CPPOS, 3));
CS.add(
  new THREE.Points(
    CPG,
    new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.25,
      transparent: true,
      opacity: 0.5,
    })
  )
);
let CT = 0;
(function cloop() {
  requestAnimationFrame(cloop);
  CT += 0.005;
  CG.rotation.y += 0.007;
  CG.rotation.x = Math.sin(CT * 0.5) * 0.3;
  OG.rotation.y += 0.025;
  CPL1.position.set(Math.sin(CT * 1.5) * 28, Math.cos(CT * 1.2) * 22, 20);
  const w = ccEl.clientWidth || 600,
    h = ccEl.clientHeight || 600;
  if (Math.abs(ccEl.width - w) > 2 || Math.abs(ccEl.height - h) > 2) {
    CR.setSize(w, h, false);
    CCAM.aspect = w / h;
    CCAM.updateProjectionMatrix();
  }
  CR.render(CS, CCAM);
})();

/* ══════════════════════════════════
           CURSOR
        ══════════════════════════════════ */
const CUR = document.getElementById("CUR"),
  CUR2 = document.getElementById("CUR2");
let curX = 0,
  curY = 0,
  rX = 0,
  rY = 0;
document.addEventListener("mousemove", (e) => {
  curX = e.clientX;
  curY = e.clientY;
  CUR.style.left = curX + "px";
  CUR.style.top = curY + "px";
});
document.addEventListener("mousedown", () => document.body.classList.add("dn"));
document.addEventListener("mouseup", () =>
  document.body.classList.remove("dn")
);
(function cl() {
  rX += (curX - rX) * 0.1;
  rY += (curY - rY) * 0.1;
  CUR2.style.left = rX + "px";
  CUR2.style.top = rY + "px";
  requestAnimationFrame(cl);
})();
document
  .querySelectorAll("a,button,.card,.sc,.pri,.vc,.ccell")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("hov"));
    el.addEventListener("mouseleave", () =>
      document.body.classList.remove("hov")
    );
  });

/* ══════════════════════════════════
           NAV SCROLL STATE
        ══════════════════════════════════ */
const navEl = document.getElementById("nav");
function onScroll() {
  const sy = window.scrollY;
  navEl.classList.toggle("on", sy > 50);
  // Page progress bar
  const pct = sy / (document.body.scrollHeight - window.innerHeight);
  document.getElementById("spb").style.width = pct * 100 + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ══════════════════════════════════
           HORIZONTAL SCROLL — THE CORRECT FIX
           
           The trick: read getBoundingClientRect().top of the outer wrapper.
           When user scrolls INTO the section, rect.top goes negative.
           progress = -rect.top / (outerHeight - viewportHeight)
        ══════════════════════════════════ */
const pinOuter = document.getElementById("pin-outer");
const slideTrack = document.getElementById("slide-track");
const hsBar = document.getElementById("hs-prog");
const hsCounter = document.getElementById("hs-counter");
const hsDots = document.querySelectorAll(".hd");
const N_SLIDES = 6;

function updateHScroll() {
  const rect = pinOuter.getBoundingClientRect();
  const outerH = pinOuter.offsetHeight; // 600vh
  const winH = window.innerHeight;
  const scrollable = outerH - winH; // distance to scroll through
  const scrolled = -rect.top; // how much we've gone in
  const progress = Math.max(0, Math.min(1, scrolled / scrollable));

  // Translate track
  const tx = progress * (N_SLIDES - 1) * window.innerWidth;
  slideTrack.style.transform = `translateX(-${tx}px)`;

  // Progress bar
  hsBar.style.width = progress * 100 + "%";

  // Dots + counter
  const idx = Math.min(Math.round(progress * (N_SLIDES - 1)), N_SLIDES - 1);
  hsDots.forEach((d, i) => d.classList.toggle("on", i === idx));
  hsCounter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(
    N_SLIDES
  ).padStart(2, "0")}`;
}

window.addEventListener("scroll", updateHScroll, { passive: true });
updateHScroll();

// Dot click → scroll to that slide
hsDots.forEach((d, i) => {
  d.addEventListener("click", () => {
    const target =
      pinOuter.offsetTop +
      (i / (N_SLIDES - 1)) * (pinOuter.offsetHeight - window.innerHeight);
    window.scrollTo({ top: target, behavior: "smooth" });
  });
});

/* ══════════════════════════════════
           SCROLL REVEAL — data-r
        ══════════════════════════════════ */
const revObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const d = parseFloat(el.dataset.rd || 0) * 1000;
      setTimeout(() => el.classList.add("vis"), d);
      revObs.unobserve(el);
    });
  },
  { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll("[data-r]").forEach((el) => revObs.observe(el));

/* ══════════════════════════════════
           STAGGER CHILDREN
        ══════════════════════════════════ */
const staggerObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("triggered");
        staggerObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 }
);
document
  .querySelectorAll(".stagger-children")
  .forEach((el) => staggerObs.observe(el));

/* ══════════════════════════════════
           COUNTERS
        ══════════════════════════════════ */
const cntObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target,
        tgt = parseFloat(el.dataset.cnt),
        sfx = el.dataset.sfx || "",
        dc = parseInt(el.dataset.dc || 0);
      const nEl = el.querySelector(".sn"),
        dur = 1800,
        st = performance.now();
      const tick = (now) => {
        const p = Math.min((now - st) / dur, 1),
          ease = 1 - Math.pow(1 - p, 4);
        nEl.textContent = (tgt * ease).toFixed(dc) + sfx;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cntObs.unobserve(el);
    });
  },
  { threshold: 0.4 }
);
document.querySelectorAll("[data-cnt]").forEach((el) => cntObs.observe(el));

/* ══════════════════════════════════
           PARALLAX — multiple layers
        ══════════════════════════════════ */
const heroGhost = document.getElementById("hero-ghost");
const maniBg = document.getElementById("mani-bg");

function updateParallax() {
  const sy = window.scrollY;
  // Hero ghost letter: slow drift
  if (heroGhost) heroGhost.style.transform = `translateY(${sy * 0.28}px)`;
  // Manifesto background text: opposite direction
  if (maniBg) {
    const rect = maniBg.parentElement.getBoundingClientRect();
    const localProgress = -rect.top / (rect.height + window.innerHeight);
    maniBg.style.transform = `translate(-50%,-50%) translateY(${
      localProgress * 80
    }px)`;
  }
}
window.addEventListener("scroll", updateParallax, { passive: true });

/* ══════════════════════════════════
           MANIFESTO WORD-BY-WORD REVEAL
        ══════════════════════════════════ */
(function setupManiWords() {
  const el = document.getElementById("mani-q");
  if (!el) return;

  // Collect all text, preserving em nodes
  const nodes = Array.from(el.childNodes);
  el.innerHTML = "";

  nodes.forEach((node) => {
    if (node.nodeType === 3) {
      // text node
      node.textContent.split(/(\s+)/).forEach((tok) => {
        if (/^\s+$/.test(tok) || tok === "") {
          el.appendChild(document.createTextNode(tok));
          return;
        }
        const outer = document.createElement("span");
        outer.className = "wr";
        const inner = document.createElement("span");
        inner.className = "wri";
        inner.textContent = tok;
        outer.appendChild(inner);
        el.appendChild(outer);
        el.appendChild(document.createTextNode(" "));
      });
    } else if (node.nodeName === "EM") {
      node.textContent.split(/(\s+)/).forEach((tok) => {
        if (/^\s+$/.test(tok) || tok === "") {
          el.appendChild(document.createTextNode(tok));
          return;
        }
        const em = document.createElement("em");
        const outer = document.createElement("span");
        outer.className = "wr";
        const inner = document.createElement("span");
        inner.className = "wri";
        inner.textContent = tok;
        outer.appendChild(inner);
        em.appendChild(outer);
        el.appendChild(em);
        el.appendChild(document.createTextNode(" "));
      });
    }
  });

  const mObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        el.querySelectorAll(".wri").forEach((w, i) =>
          setTimeout(() => w.classList.add("up"), i * 38)
        );
        mObs.unobserve(e.target);
      });
    },
    { threshold: 0.15 }
  );
  mObs.observe(el);
})();

/* ══════════════════════════════════
           SCROLL-DRIVEN SKEW on sections
        ══════════════════════════════════ */
const skewEls = [
  document.querySelector(".split"),
  document.querySelector(".cgrid"),
].filter(Boolean);
let lastSY = 0;
window.addEventListener(
  "scroll",
  () => {
    const sy = window.scrollY;
    const velocity = sy - lastSY;
    lastSY = sy;
    const skew = Math.max(-2, Math.min(2, velocity * 0.04));
    skewEls.forEach((el) => {
      el.style.transform = `skewY(${skew}deg)`;
    });
    // Reset after brief pause
    clearTimeout(skewEls._t);
    skewEls._t = setTimeout(
      () => skewEls.forEach((el) => (el.style.transform = "skewY(0deg)")),
      120
    );
  },
  { passive: true }
);

/* ══════════════════════════════════
           CARD RADIAL GLOW
        ══════════════════════════════════ */
function cfx(el, e) {
  const rc = el.getBoundingClientRect();
  el.style.setProperty("--mx", ((e.clientX - rc.left) / rc.width) * 100 + "%");
  el.style.setProperty("--my", ((e.clientY - rc.top) / rc.height) * 100 + "%");
}

/* ══════════════════════════════════
           LOGO SCRAMBLE
        ══════════════════════════════════ */
const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#%&";
document.getElementById("logo").addEventListener("mouseenter", function () {
  const orig = this.textContent;
  let i = 0;
  const iv = setInterval(() => {
    this.textContent = orig
      .split("")
      .map((c, j) =>
        c === " "
          ? " "
          : j < i
          ? orig[j]
          : CHARS[Math.floor(Math.random() * CHARS.length)]
      )
      .join("");
    if (i >= orig.length) {
      clearInterval(iv);
      this.textContent = orig;
    }
    i += 1.3;
  }, 36);
});
