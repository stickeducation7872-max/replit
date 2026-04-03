/* ═══════════════════════════════════════════════
   BEING CODER — GLASSMORPHISM EDITION
   script.js
   Animated mesh bg · Custom cursor · Particle canvas
   Typewriter · Courses · Notes · Free · Contact · Modals
═══════════════════════════════════════════════ */

/* ─── DATA ──────────────────────────────────── */
const COURSES = [
  { id:1,  title:"Full Stack Web Development",    desc:"HTML, CSS, JS, React, Node.js & MongoDB. Build 10+ real-world projects from scratch.",  price:1499, mrp:3999, tag:"web",    emoji:"🌐", color:["#1e3a8a","#3b82f6","#93c5fd"] },
  { id:2,  title:"Python for AI & Data Science",  desc:"NumPy, Pandas, Scikit-learn, TensorFlow. From zero to production ML models.",            price:1299, mrp:3499, tag:"ai",     emoji:"🐍", color:["#4c1d95","#7c3aed","#c4b5fd"] },
  { id:3,  title:"UI/UX Design Masterclass",      desc:"Figma, wireframes, prototyping, design systems. Create apps people love to use.",        price:999,  mrp:2999, tag:"design",  emoji:"🎨", color:["#831843","#db2777","#f9a8d4"] },
  { id:4,  title:"Machine Learning A–Z",          desc:"Regression, SVM, clustering, neural nets. Hands-on with real datasets every week.",      price:1799, mrp:4499, tag:"ai",     emoji:"🤖", color:["#064e3b","#059669","#6ee7b7"] },
  { id:5,  title:"React & Next.js Complete",      desc:"Hooks, Context, Redux, SSR, SSG. Ship production-grade React apps confidently.",         price:0,    mrp:2499, tag:"web",    emoji:"⚛️", color:["#0c4a6e","#0ea5e9","#7dd3fc"] },
  { id:6,  title:"Graphic Design Bootcamp",       desc:"Canva + Photoshop. Logos, social kits, brand identities — client-ready results.",        price:499,  mrp:1999, tag:"design",  emoji:"🖌️", color:["#78350f","#d97706","#fcd34d"] },
  { id:7,  title:"JavaScript Zero to Hero",       desc:"Closures, async/await, DOM, APIs, ES2024. No fluff — just deep, real-world JS.",         price:0,    mrp:2199, tag:"web",    emoji:"⚡", color:["#713f12","#ca8a04","#fde68a"] },
  { id:8,  title:"Deep Learning & Transformers",  desc:"CNN, RNN, LSTM, Attention. Fine-tune LLMs with TensorFlow & PyTorch. Production-ready.", price:2199, mrp:5499, tag:"ai",     emoji:"🧠", color:["#3b0764","#9333ea","#d8b4fe"] },
  { id:9,  title:"DevOps & Cloud Engineering",    desc:"Docker, K8s, CI/CD, AWS. Go from dev to infrastructure — deploy like a senior engineer.",price:1599, mrp:4199, tag:"devops",  emoji:"☁️", color:["#1e3a8a","#2563eb","#93c5fd"] },
  { id:10, title:"Ethical Hacking & Security",    desc:"Penetration testing, network security, bug bounty basics. Learn to hack ethically.",     price:1299, mrp:3299, tag:"devops",  emoji:"🔐", color:["#7f1d1d","#dc2626","#fca5a5"] },
];

const FREE = [
  { emoji:"🏗️", title:"HTML & CSS Fundamentals",     desc:"12 lessons · 4 hrs · Beginner"    },
  { emoji:"🐙", title:"Git & GitHub for Beginners",  desc:"8 lessons · 2.5 hrs · Beginner"  },
  { emoji:"🐧", title:"Linux Command Line Basics",   desc:"10 lessons · 3 hrs · Beginner"   },
  { emoji:"🐍", title:"Python Crash Course",         desc:"15 lessons · 5 hrs · Beginner"   },
  { emoji:"🗄️", title:"SQL for Beginners",           desc:"10 lessons · 3.5 hrs · Beginner" },
  { emoji:"🤖", title:"Prompt Engineering 101",      desc:"6 lessons · 2 hrs · All Levels"  },
  { emoji:"🎤", title:"Public Speaking & Soft Skills",desc:"8 lessons · 2.5 hrs · All Levels"},
  { emoji:"🎨", title:"Figma Crash Course",          desc:"12 lessons · 4 hrs · Beginner"   },
];

const NOTES = [
  { title:"Engineering Mathematics I",      cat:"btech", sem:"Sem 1", size:"4.2 MB", icon:"fa-solid fa-square-root-variable" },
  { title:"Engineering Mathematics II",     cat:"btech", sem:"Sem 2", size:"3.8 MB", icon:"fa-solid fa-square-root-variable" },
  { title:"Basic Electronics & Circuits",   cat:"ece",   sem:"Sem 2", size:"6.1 MB", icon:"fa-solid fa-plug" },
  { title:"Digital Electronics",           cat:"ece",   sem:"Sem 3", size:"5.4 MB", icon:"fa-solid fa-microchip" },
  { title:"Signals & Systems",             cat:"ece",   sem:"Sem 4", size:"7.2 MB", icon:"fa-solid fa-wave-square" },
  { title:"Communication Systems",         cat:"ece",   sem:"Sem 5", size:"5.9 MB", icon:"fa-solid fa-tower-broadcast" },
  { title:"Data Structures & Algorithms",  cat:"cse",   sem:"Sem 3", size:"8.3 MB", icon:"fa-solid fa-sitemap" },
  { title:"Operating Systems",            cat:"cse",   sem:"Sem 4", size:"6.7 MB", icon:"fa-solid fa-terminal" },
  { title:"Database Management Systems",  cat:"cse",   sem:"Sem 4", size:"5.1 MB", icon:"fa-solid fa-database" },
  { title:"Computer Networks",            cat:"cse",   sem:"Sem 5", size:"6.4 MB", icon:"fa-solid fa-network-wired" },
  { title:"Engineering Mechanics",        cat:"mech",  sem:"Sem 1", size:"4.8 MB", icon:"fa-solid fa-gear" },
  { title:"Thermodynamics",              cat:"mech",  sem:"Sem 3", size:"5.5 MB", icon:"fa-solid fa-fire" },
  { title:"Fluid Mechanics",             cat:"civil",  sem:"Sem 3", size:"5.0 MB", icon:"fa-solid fa-droplet" },
  { title:"Structural Analysis",         cat:"civil",  sem:"Sem 4", size:"7.0 MB", icon:"fa-solid fa-building" },
  { title:"Soil Mechanics",             cat:"civil",  sem:"Sem 5", size:"6.3 MB", icon:"fa-solid fa-mountain" },
];

const CONTACTS = [
  { cls:"tg", icon:"fa-brands fa-telegram",  name:"Telegram",  sub:"@beingcoder07",         tag:"Fastest support",   href:"https://t.me/beingcoder07" },
  { cls:"wa", icon:"fa-brands fa-whatsapp",  name:"WhatsApp",  sub:"+91 98765 43210",        tag:"General queries",   href:"https://wa.me/919876543210" },
  { cls:"ig", icon:"fa-brands fa-instagram", name:"Instagram", sub:"@beingcoder_",           tag:"Updates & reels",   href:"https://instagram.com/beingcoder" },
  { cls:"em", icon:"fa-solid fa-envelope",   name:"Email",     sub:"hello@beingcoder.in",    tag:"Formal requests",   href:"mailto:hello@beingcoder.in" },
];

/* ─── State ─────────────────────────────────── */
let activeFilter   = "all";
let activeNotesTab = "all";

/* ─── Helpers ───────────────────────────────── */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ═══════════════════════════════════════════════
   ANIMATED MESH CANVAS BACKGROUND
═══════════════════════════════════════════════ */
function initMesh() {
  const canvas = $("meshCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H;

  const resize = () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  // Mesh nodes
  class Node {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - .5) * .4;
      this.vy = (Math.random() - .5) * .4;
      this.r  = Math.random() * 2 + .5;
      this.a  = Math.random() * .5 + .1;
      const hues = ["79,142,247", "34,211,238", "167,139,250", "52,211,153"];
      this.c = hues[Math.floor(Math.random() * hues.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.c},${this.a})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `rgba(${this.c},.6)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  const nodes = Array.from({ length: 80 }, () => new Node());

  const CONN_DIST = 130;
  function drawConnections() {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx   = nodes[i].x - nodes[j].x;
        const dy   = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < CONN_DIST) {
          const alpha = (1 - dist / CONN_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(79,142,247,${alpha})`;
          ctx.lineWidth = .7;
          ctx.stroke();
        }
      }
    }
  }

  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    nodes.forEach(n => { n.update(); n.draw(); });
    requestAnimationFrame(loop);
  };
  loop();
}

/* ═══════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════ */
function initCursor() {
  const glow = $("cursorGlow");
  const dot  = $("cursorDot");
  if (!glow || !dot) return;

  let mx = 0, my = 0;
  let gx = 0, gy = 0;

  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top  = my + "px";
  });

  // Glow follows with spring lag
  (function animateCursor() {
    gx += (mx - gx) * 0.1;
    gy += (my - gy) * 0.1;
    glow.style.left = gx + "px";
    glow.style.top  = gy + "px";
    requestAnimationFrame(animateCursor);
  })();

  // Hover expand
  const interactives = "a, button, input, .ccard, .free-item, .note-card, .ccontact";
  document.addEventListener("mouseover", e => {
    if (e.target.closest(interactives)) {
      dot.style.width  = "18px";
      dot.style.height = "18px";
      dot.style.opacity = ".6";
    }
  });
  document.addEventListener("mouseout", e => {
    if (e.target.closest(interactives)) {
      dot.style.width  = "10px";
      dot.style.height = "10px";
      dot.style.opacity = "1";
    }
  });

  // Hide on leave
  document.addEventListener("mouseleave", () => { glow.style.opacity="0"; dot.style.opacity="0"; });
  document.addEventListener("mouseenter", () => { glow.style.opacity="1"; dot.style.opacity="1"; });
}

/* ═══════════════════════════════════════════════
   TYPEWRITER
═══════════════════════════════════════════════ */
const PHRASES = [
  "Build Real Projects.",
  "Land ₹8L+ Jobs.",
  "Master AI & ML.",
  "Ship to Production.",
  "Become a Developer.",
  "Create Startups.",
];
let pIdx = 0, cIdx = 0, deleting = false;

function typeWriter() {
  const el = document.querySelector(".hero-h1 .gradient-text");
  if (!el) return;
  const phrase = PHRASES[pIdx];
  if (!deleting) {
    el.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) { deleting = true; setTimeout(typeWriter, 2200); return; }
    setTimeout(typeWriter, 72);
  } else {
    el.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % PHRASES.length; setTimeout(typeWriter, 350); return; }
    setTimeout(typeWriter, 40);
  }
}

/* ═══════════════════════════════════════════════
   RENDER COURSES
═══════════════════════════════════════════════ */
function renderCourses(list) {
  const grid = $("coursesGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:rgba(248,250,255,.3);padding:3rem;font-size:.9rem">No courses match your search. Try a different keyword.</p>`;
    return;
  }
  grid.innerHTML = list.map((c, i) => {
    const free = c.price === 0;
    const off  = Math.round((1 - c.price / c.mrp) * 100);
    const [c1, c2, c3] = c.color;
    return `
    <div class="ccard reveal-up" style="--d:${i * 0.06}s">
      <div class="ccard-thumb">
        <div class="ccard-thumb-bg" style="background:linear-gradient(135deg,${c1}88,${c2}55,${c3}33)"></div>
        <div class="ccard-thumb-emoji">${c.emoji}</div>
      </div>
      <div class="ccard-body">
        <div class="ccard-meta">
          <span class="ctag">${c.tag}</span>
          ${!free ? `<span class="coff-badge">${off}% OFF</span>` : ""}
        </div>
        <h3 class="ccard-title">${c.title}</h3>
        <p class="ccard-desc">${c.desc}</p>
        <div class="ccard-info">
          <span><i class="fa-solid fa-clock" style="color:${c2}"></i> ${c.price === 0 ? "4–60" : Math.round(c.price / 30)} hrs</span>
          <span><i class="fa-solid fa-users" style="color:${c3}"></i> ${(Math.random() * 4 + 1).toFixed(1)}K enrolled</span>
        </div>
      </div>
      <div class="ccard-foot">
        <div>
          ${free
            ? `<span class="price-free">FREE</span>`
            : `<span class="price-paid">₹${c.price.toLocaleString("en-IN")}</span>
               <span class="price-strike">₹${c.mrp.toLocaleString("en-IN")}</span>`}
        </div>
        ${free
          ? `<a href="#free-courses" class="btn-watch"><i class="fa-solid fa-play"></i> Watch</a>`
          : `<button class="btn-enroll" onclick="openEnroll(${c.id})">
               <i class="fa-solid fa-bolt"></i> Enroll Now
             </button>`}
      </div>
    </div>`;
  }).join("");

  $$(".ccard.reveal-up").forEach(el => revealObserver.observe(el));
}

function filterCourses() {
  const q = ($("courseSearch").value || "").toLowerCase();
  const filtered = COURSES.filter(c => {
    const matchF =
      activeFilter === "all"  ||
      (activeFilter === "free" && c.price === 0) ||
      (activeFilter === "paid" && c.price > 0)   ||
      c.tag === activeFilter;
    const matchS = c.title.toLowerCase().includes(q) ||
                   c.desc.toLowerCase().includes(q)  ||
                   c.tag.toLowerCase().includes(q);
    return matchF && matchS;
  });
  renderCourses(filtered);
}

function setFilter(f, el) {
  activeFilter = f;
  $$(".chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  filterCourses();
}

/* ═══════════════════════════════════════════════
   RENDER FREE COURSES
═══════════════════════════════════════════════ */
function renderFree() {
  $("freeGrid").innerHTML = FREE.map((c, i) => `
    <div class="free-item reveal-up" style="--d:${i * 0.05}s">
      <div class="free-icon-glass">${c.emoji}</div>
      <div class="free-info">
        <h4>${c.title}</h4>
        <p>${c.desc}</p>
      </div>
      <div class="free-actions">
        <a href="#" class="btn-watch btn-sm"><i class="fa-solid fa-play"></i> Watch</a>
        <a href="#" class="btn-dl" download title="Download"><i class="fa-solid fa-download"></i></a>
      </div>
    </div>
  `).join("");
  $$(".free-item.reveal-up").forEach(el => revealObserver.observe(el));
}

/* ═══════════════════════════════════════════════
   RENDER NOTES
═══════════════════════════════════════════════ */
function renderNotes(cat = "all") {
  const list = cat === "all" ? NOTES : NOTES.filter(n => n.cat === cat);
  $("notesGrid").innerHTML = list.map((n, i) => `
    <div class="note-card reveal-up" style="--d:${i * 0.05}s">
      <div class="note-head">
        <div class="note-icon-glass"><i class="${n.icon}"></i></div>
        <div>
          <div class="note-title">${n.title}</div>
          <div class="note-sem">${n.sem}</div>
        </div>
      </div>
      <div class="note-foot">
        <span class="note-badge">${n.cat.toUpperCase()}</span>
        <span class="note-size"><i class="fa-solid fa-file-pdf"></i> ${n.size}</span>
      </div>
      <a href="#" class="btn-pdf" download>
        <i class="fa-solid fa-download"></i> Download PDF
      </a>
    </div>
  `).join("");
  $$(".note-card.reveal-up").forEach(el => revealObserver.observe(el));
}

function setNotesTab(cat, el) {
  activeNotesTab = cat;
  $$(".ntab").forEach(t => t.classList.remove("active"));
  el.classList.add("active");
  renderNotes(cat);
}

/* ═══════════════════════════════════════════════
   RENDER CONTACTS
═══════════════════════════════════════════════ */
function renderContacts() {
  $("contactGrid").innerHTML = CONTACTS.map(c => `
    <a href="${c.href}" target="_blank" class="ccontact ${c.cls}">
      <div class="cicon-glass"><i class="${c.icon}"></i></div>
      <div class="cinfo">
        <h3>${c.name}</h3>
        <p>${c.sub}</p>
        <span class="ctag-lbl">${c.tag}</span>
      </div>
      <i class="fa-solid fa-arrow-right carrow"></i>
    </a>
  `).join("");
}

/* ═══════════════════════════════════════════════
   MODALS
═══════════════════════════════════════════════ */
function openModal(id) {
  $(id).classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  $(id).classList.remove("open");
  document.body.style.overflow = "";
}
function bgClose(e, id) {
  if (e.target === $(id)) closeModal(id);
}

function openEnroll(courseId) {
  const course = COURSES.find(c => c.id === courseId);
  if (course) {
    const el = $("enrollCourseName");
    if (el) el.textContent = `"${course.title}"`;
  }
  openModal("enrollModal");
}

function switchAuth(tab) {
  const login  = $("loginPane");
  const signup = $("signupPane");
  const lTab   = $("loginTab");
  const sTab   = $("signupTab");
  if (tab === "login") {
    login.style.display  = "block";
    signup.style.display = "none";
    lTab.classList.add("active");
    sTab.classList.remove("active");
  } else {
    login.style.display  = "none";
    signup.style.display = "block";
    sTab.classList.add("active");
    lTab.classList.remove("active");
  }
}

/* ═══════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════ */
function closeNav() {
  $("hamburger").classList.remove("open");
  $("navLinks").classList.remove("open");
}

$("hamburger")?.addEventListener("click", () => {
  $("hamburger").classList.toggle("open");
  $("navLinks").classList.toggle("open");
});

window.addEventListener("scroll", () => {
  $("navbar").classList.toggle("scrolled", scrollY > 40);
  updateActiveLink();
});

function updateActiveLink() {
  const sections = ["home","courses","free-courses","notes","enroll","contact"];
  const sy = scrollY + 80;
  for (const id of sections) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (sy >= el.offsetTop && sy < el.offsetTop + el.offsetHeight) {
      $$(".nav-link").forEach(l => l.classList.remove("active"));
      const lk = document.querySelector(`.nav-link[href="#${id}"]`);
      if (lk) lk.classList.add("active");
    }
  }
}

/* ═══════════════════════════════════════════════
   SCROLL REVEAL OBSERVER
═══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

/* ═══════════════════════════════════════════════
   PARALLAX — Hero glass card mouse follow
═══════════════════════════════════════════════ */
function initParallax() {
  const card = document.querySelector(".hero-glass-card");
  if (!card) return;
  document.addEventListener("mousemove", e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const rx = (e.clientY - cy) / cy * -6;
    const ry = (e.clientX - cx) / cx *  6;
    card.style.transform = `translate(-50%, -50%) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  document.addEventListener("mouseleave", () => {
    card.style.transform = "translate(-50%, -50%)";
  });
}

/* ═══════════════════════════════════════════════
   DISABLE RIGHT CLICK + VIDEO PROTECTION NOTE
═══════════════════════════════════════════════ */
document.addEventListener("contextmenu", e => {
  // Prevent right-click on media content
  if (e.target.tagName === "VIDEO" || e.target.tagName === "IMG") {
    e.preventDefault();
  }
});
// Note: Full DRM protection requires server-side implementation

/* ═══════════════════════════════════════════════
   KEYBOARD
═══════════════════════════════════════════════ */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    ["enrollModal","authModal"].forEach(closeModal);
    closeNav();
  }
});

/* ═══════════════════════════════════════════════
   SMOOTH SCROLL POLYFILL
═══════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior:"smooth" }); }
  });
});

/* ═══════════════════════════════════════════════
   HERO NOTIFICATION ROTATOR
═══════════════════════════════════════════════ */
const NOTIFICATIONS = [
  { name:"Priya M.", course:"Full Stack Web Dev" },
  { name:"Rahul K.", course:"Python for AI" },
  { name:"Sneha T.", course:"UI/UX Masterclass" },
  { name:"Arjun V.", course:"Machine Learning A-Z" },
  { name:"Riya P.",  course:"React & Next.js" },
];
let notifIdx = 0;
function rotateNotif() {
  const notif = document.querySelector(".hero-notif");
  if (!notif) return;
  notifIdx = (notifIdx + 1) % NOTIFICATIONS.length;
  const n = NOTIFICATIONS[notifIdx];
  const title = notif.querySelector(".notif-title");
  const sub   = notif.querySelector(".notif-sub");
  if (title) title.textContent = `${n.name} just enrolled`;
  if (sub)   sub.textContent   = n.course;
  notif.style.animation = "none";
  notif.offsetHeight; // reflow
  notif.style.animation = "";
}

/* ═══════════════════════════════════════════════
   COUNTER ANIMATION (stats)
═══════════════════════════════════════════════ */
function animateCounters() {
  $$(".hstat-num").forEach(el => {
    const raw    = el.textContent.replace(/[^0-9.]/g, "");
    const target = parseFloat(raw);
    if (!target) return;
    const suffix = el.innerHTML.match(/<span>(.*?)<\/span>/)?.[1] || "";
    let start = 0;
    const step = target / 60;
    const tick = () => {
      start = Math.min(start + step, target);
      const display = target >= 100 ? Math.round(start) : start.toFixed(target < 10 ? 1 : 0);
      el.innerHTML = `${display}<span>${suffix}</span>`;
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ═══════════════════════════════════════════════
   GLOWING SECTION DIVIDERS (subtle light lines)
═══════════════════════════════════════════════ */
function injectDividers() {
  document.querySelectorAll(".section").forEach(sec => {
    const div = document.createElement("div");
    div.style.cssText = `
      position:absolute; top:0; left:10%; right:10%; height:1px;
      background:linear-gradient(90deg, transparent, rgba(79,142,247,.15), transparent);
      pointer-events:none;
    `;
    sec.style.position = "relative";
    sec.prepend(div);
  });
}

/* ═══════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  // Core
  initMesh();
  initCursor();
  initParallax();

  // Data render
  renderCourses(COURSES);
  renderFree();
  renderNotes();
  renderContacts();

  // Animations
  typeWriter();
  injectDividers();

  // Observe all static reveal elements
  $$(".reveal-up, .reveal-right").forEach(el => revealObserver.observe(el));

  // Counter trigger when hero is in view
  const heroObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { animateCounters(); heroObs.disconnect(); }
  }, { threshold: .3 });
  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) heroObs.observe(heroStats);

  // Notification rotator
  setInterval(rotateNotif, 4000);

  // Add btn-sm style inline (avoid adding class to CSS for watch btn)
  document.querySelectorAll(".btn-watch.btn-sm").forEach(b => {
    b.style.padding = ".38rem .8rem";
    b.style.fontSize = ".75rem";
  });

  console.log("%c🚀 Being Coder — Premium Glassmorphism Edition", "color:#4f8ef7;font-size:14px;font-weight:800;");
});
